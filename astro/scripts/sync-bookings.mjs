import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("../../", import.meta.url));
const operatorRoot = `${repoRoot}/content/astro-showcase/operator`;
const bookingRoot = `${repoRoot}/content/astro-showcase/booking`;
const sections = {
  fip_50: "fip50",
  fip_75: "fip75",
  fip_global_fare: "fipGlobalFare",
  reservations: "reservations",
};

function extractFrontmatter(source) {
  return source.match(/^---\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)/)?.[1] ?? "";
}

function includeSections(source, id, operatorAttributes) {
  const frontmatter = extractFrontmatter(source);
  return source
    .replace(/^---\r?\n[\s\S]*?\r?\n---\s*(?:\r?\n|$)/, "")
    .replace(/^import BookingSection from .*;\s*$/gm, "")
    .replace(
      /<BookingSection section="([^"]+)">([\s\S]*?)<\/BookingSection>/g,
      (_match, section, content) => {
        const prop = sections[section];
        if (!prop) return "";
        const override = operatorAttributes.match(
          new RegExp(`(?:^|\\s)${prop}="([^"]*)"`),
        )?.[1];
        const enabled =
          override === undefined
            ? new RegExp(`^${prop}:\\s*true\\s*$`, "m").test(frontmatter)
            : override === "true";
        return enabled ? content : "";
      },
    )
    .replace(/\[\^([^\]]+)\]/g, `[^${id}-$1]`)
    .replace(
      /^(#{1,3})\s+/gm,
      (_match, hashes) => `${"#".repeat(Math.min(6, hashes.length + 3))} `,
    )
    .trim();
}

async function syncOperator(operator, locale) {
  const sourcePath = `${operatorRoot}/${operator}/${locale}.mdx`;
  const source = await readFile(sourcePath, "utf8");
  const bookingTag =
    /<Booking\b([^>]*?)\/>|<Booking\b([^>]*)>([\s\S]*?)<\/Booking>/g;
  const replacements = await Promise.all(
    [...source.matchAll(bookingTag)].map(async (match) => {
      const selfClosing = match[1] !== undefined;
      const attributes = selfClosing ? match[1] : match[2];
      const children = selfClosing ? "" : match[3].trimEnd();
      const id = attributes.match(/(?:^|\s)id="([^"]+)"/)?.[1];
      if (!id) throw new Error(`Booking component has no id in ${sourcePath}`);

      const bookingPath = `${bookingRoot}/${id}/${locale}.mdx`;
      const bookingSource = await readFile(bookingPath, "utf8");
      const content = includeSections(bookingSource, id, attributes);
      const inner = [children, content].filter(Boolean).join("\n\n");
      return {
        start: match.index,
        end: match.index + match[0].length,
        result: `<Booking${attributes}>${inner ? `\n${inner}\n` : ""}</Booking>`,
      };
    }),
  );

  let output = source;
  for (const replacement of replacements.sort((a, b) => b.start - a.start)) {
    output =
      output.slice(0, replacement.start) +
      replacement.result +
      output.slice(replacement.end);
  }

  const destination = `${operatorRoot}/${operator}/${locale}.rendered.mdx`;
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, output);
}

const operators = await readdir(operatorRoot, { withFileTypes: true });
const operatorPages = [];

for (const operator of operators.filter((entry) => entry.isDirectory())) {
  const files = await readdir(`${operatorRoot}/${operator.name}`);
  for (const file of files) {
    const locale = file.match(/^([a-z]{2})\.mdx$/)?.[1];
    if (locale) operatorPages.push(syncOperator(operator.name, locale));
  }
}

await Promise.all(operatorPages);
