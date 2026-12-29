/**
 * Builds simplified country outlines for the border points map.
 *
 * Reads `params.openstreetmap_relation` from each country page in
 * content/country/, downloads the matching boundary from
 * polygons.openstreetmap.fr, simplifies it into a MultiLineString and writes it
 * to assets/border-points/generated/{country}-{relation}.geojson.
 *
 * Downloads are cached for 7 days (override the location with the
 * BORDER_POINTS_CACHE_DIR environment variable). A stale cache entry is used as
 * a fallback if a download fails.
 */

import {
  mkdir,
  readdir,
  readFile,
  rename,
  stat,
  writeFile,
} from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import simplify from "simplify-js";
import { parse } from "yaml";

const outputDirectory = fileURLToPath(
  new URL("../assets/border-points/generated/", import.meta.url),
);
const cacheDirectory =
  process.env.BORDER_POINTS_CACHE_DIR ??
  fileURLToPath(new URL("../resources/border-points/", import.meta.url));
const cacheMaxAge = 7 * 24 * 60 * 60 * 1000;
const simplificationTolerance = 0.00065;
const batchSize = 3;

const countries = await readCountryRelations();
await Promise.all([
  mkdir(cacheDirectory, { recursive: true }),
  mkdir(outputDirectory, { recursive: true }),
]);

for (let offset = 0; offset < countries.length; offset += batchSize) {
  const batch = countries.slice(offset, offset + batchSize);
  await Promise.all(
    batch.map(async ([country, relation]) => {
      const outline = await loadOutline(country, relation);
      await writeAtomically(
        join(outputDirectory, `${country}-${relation}.geojson`),
        outline,
      );
    }),
  );
}

/**
 * Collects the OpenStreetMap relation of every country page that defines
 * `params.openstreetmap_relation` in its front matter.
 * @returns {Promise<Array<[string, number]>>} Unique [country, relation] pairs.
 * @throws {Error} If a page has no front matter or an invalid relation.
 */
async function readCountryRelations() {
  const contentDirectory = fileURLToPath(
    new URL("../content/country/", import.meta.url),
  );
  const relations = new Map();
  for (const country of await readdir(contentDirectory, {
    withFileTypes: true,
  })) {
    if (!country.isDirectory()) continue;

    const directory = join(contentDirectory, country.name);
    for (const file of await readdir(directory)) {
      if (!/^index(?:\.[a-z-]+)?\.md$/.test(file)) continue;

      const path = join(directory, file);
      const text = await readFile(path, "utf8");
      const frontMatter = text.match(
        /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/,
      );
      if (!frontMatter) throw new Error(`Missing YAML front matter in ${path}`);

      const relation = parse(frontMatter[1])?.params?.openstreetmap_relation;
      if (relation == null) continue;
      if (!Number.isSafeInteger(relation) || relation < 1) {
        throw new Error(
          `Invalid params.openstreetmap_relation in ${path}: expected a positive integer`,
        );
      }
      relations.set(`${country.name}-${relation}`, [country.name, relation]);
    }
  }
  return [...relations.values()];
}

/**
 * Returns the outline of a country, from the cache if it is younger than 7
 * days, otherwise freshly downloaded and cached. If the download fails, a stale
 * cache entry is used.
 * @param {string} country
 * @param {number} relation
 * @returns {Promise<string | Buffer>} The GeoJSON outline.
 * @throws {Error} If the download fails and there is no cached outline.
 */
async function loadOutline(country, relation) {
  const cachePath = join(cacheDirectory, `${country}-${relation}.geojson`);
  const cached = await stat(cachePath).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
  if (cached && Date.now() - cached.mtimeMs < cacheMaxAge) {
    return readFile(cachePath);
  }

  let outline;
  try {
    outline = JSON.stringify(makeOutline(await fetchPolygon(relation)));
  } catch (error) {
    const message = `Unable to fetch the OpenStreetMap outline for ${country}: ${error.message}`;
    if (!cached) throw new Error(message, { cause: error });
    console.warn(`${message}. Using the cached outline.`);
    return readFile(cachePath);
  }

  await writeAtomically(cachePath, outline);
  return outline;
}

/**
 * Downloads the boundary polygon of a relation as GeoJSON. Retries once after a
 * timeout or network error.
 * @param {number} relation
 * @returns {Promise<object>} The GeoJSON geometry.
 * @throws {Error} If the request fails with an HTTP error or twice in a row.
 */
async function fetchPolygon(relation) {
  const url = `https://polygons.openstreetmap.fr/relation/${relation}.geojson`;
  const fetchRaw = async () => {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "FIP Guide boundary build (https://fipguide.org/)",
      },
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  };
  try {
    return await fetchRaw();
  } catch (error) {
    if (error.name !== "TimeoutError" && !(error instanceof TypeError)) {
      throw error;
    }
    return fetchRaw();
  }
}

/**
 * Converts a Polygon or MultiPolygon into a MultiLineString of simplified
 * rings, with the rings of the polygon with the largest area first.
 * @param {{ type: string, coordinates: Array }} geometry
 * @returns {{ type: "MultiLineString", coordinates: Array }}
 * @throws {Error} If the geometry is not a non-empty Polygon or MultiPolygon.
 */
function makeOutline({ type, coordinates }) {
  const polygons = type === "Polygon" ? [coordinates] : coordinates;
  if (!["Polygon", "MultiPolygon"].includes(type) || !polygons?.length) {
    throw new Error("Expected a non-empty GeoJSON polygon or multipolygon");
  }

  const rings = polygons
    .map((polygon) => ({ polygon, area: ringArea(polygon[0]) }))
    .sort((a, b) => b.area - a.area)
    .flatMap(({ polygon }) => polygon);

  const lines = rings.map((ring) => {
    const points = ring.map(([x, y]) => ({ x, y }));
    const simplified = simplify(points, simplificationTolerance, true);
    return simplified.length < 4 ? ring : simplified.map(({ x, y }) => [x, y]);
  });

  return { type: "MultiLineString", coordinates: lines };
}

/**
 * Calculates the area of a ring with the shoelace formula.
 * @param {Array<[number, number]>} ring
 * @returns {number} The area in squared coordinate units.
 */
function ringArea(ring) {
  let area = 0;
  for (let index = 1; index < ring.length; index += 1) {
    const [previousX, previousY] = ring[index - 1];
    const [x, y] = ring[index];
    area += previousX * y - x * previousY;
  }
  return Math.abs(area / 2);
}

/**
 * Writes a file via a temporary file and a rename, so readers never see a
 * partially written file.
 * @param {string} path
 * @param {string | Buffer} contents
 */
async function writeAtomically(path, contents) {
  const temporary = `${path}.${process.pid}.tmp`;
  await writeFile(temporary, contents);
  await rename(temporary, path);
}
