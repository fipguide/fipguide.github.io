/**
 * Renders the border points of a country as an interactive Leaflet map.
 *
 * Every element with `data-border-points-map` gets a map with one marker per
 * border point location, the country outline and OpenStreetMap and
 * OpenRailwayMap tiles. The map only loads after the visitor has consented to
 * the external tile requests. The consent is stored in localStorage and shared
 * between all maps and browser tabs. Inside a <details> element, the map is
 * created when the element is opened.
 *
 * Terminology:
 * - Point: a border point with a name, a type (station, border crossing or
 *   ferry) and coordinates, belonging to one table row. A point can have a
 *   direction, i.e. a destination it is used for.
 * - Location: all points with the same type and coordinates. Each location gets
 *   one marker.
 * - Entry: a point name with its optional direction within a location, shown as
 *   one section of the popup.
 * - Direction: the destination a point is used for, shown after the name with
 *   an arrow icon and a tooltip.
 * - Row: a row of the border points table, i.e. one border between the current
 *   country and a neighboring one.
 * - Parties: the two sides of a border, each a country with its operators.
 * - Party template: the parties of a row, with an arrow between them (down: own
 *   country to the other country, up: the other way, swap: no direction). The
 *   server renders one `data-map-parties` template per row and arrow, and
 *   points reference it by index in `partyTemplate`.
 */

import {
  control,
  divIcon,
  DomEvent,
  featureGroup,
  geoJSON,
  GeoJSON,
  map,
  marker,
  tileLayer,
} from "leaflet";

const consentKey = "fipguide-border-map-consent";
const consentChanges = new EventTarget();
let storage;
let optedIn = false;

try {
  storage = window.localStorage;
  optedIn = storage.getItem(consentKey) === "granted";
} catch {
  storage = null;
}

/**
 * Updates the in-memory consent state and notifies all maps on the page if it
 * changed.
 * @param {boolean} granted
 */
function setConsent(granted) {
  if (optedIn === granted) return;
  optedIn = granted;
  consentChanges.dispatchEvent(new Event("change"));
}

/**
 * Persists the consent in localStorage (if available) and applies it.
 * @param {boolean} granted
 */
function saveConsent(granted) {
  try {
    if (granted) storage?.setItem(consentKey, "granted");
    else storage?.removeItem(consentKey);
  } catch {
    storage = null;
  }
  setConsent(granted);
}

/**
 * Keeps the consent in sync when it is changed in another browser tab.
 */
window.addEventListener("storage", (event) => {
  if (
    event.storageArea === storage &&
    (event.key === consentKey || event.key === null)
  ) {
    setConsent(event.newValue === "granted");
  }
});

/**
 * Groups the border points by type and coordinates, so that points sharing a
 * location result in a single marker. Each location maps its entries (name and
 * direction) to the indexes of their party templates.
 * @param {Array<object>} points
 * @returns {Map<string, object>}
 */
function groupByLocation(points) {
  const locations = new Map();
  for (const point of points) {
    const key = `${point.type}:${point.coordinates}`;
    if (!locations.has(key)) {
      locations.set(key, { ...point, entries: new Map() });
    }
    const entries = locations.get(key).entries;
    const entryKey = `${point.name}\u0000${point.direction}`;
    if (!entries.has(entryKey)) {
      entries.set(entryKey, {
        name: point.name,
        direction: point.direction,
        hint: point.hint,
        templateIndexes: new Set(),
      });
    }
    entries.get(entryKey).templateIndexes.add(point.partyTemplate);
  }
  return locations;
}

/**
 * Builds the title of a popup entry. An entry with a direction shows the
 * destination after an arrow icon and explains the direction in a tooltip.
 * @param {{ name: string, direction: string, hint: string }} entry
 * @param {HTMLTemplateElement} directionIcon
 * @returns {HTMLElement}
 */
function createEntryTitle(entry, directionIcon) {
  const title = document.createElement("strong");
  if (!entry.direction) {
    title.textContent = entry.name;
    return title;
  }

  title.className = "a-tooltip";
  title.setAttribute("data-tooltip", "");
  title.title = entry.hint;
  title.tabIndex = 0;
  title.append(
    `${entry.name} `,
    directionIcon.content.cloneNode(true),
    ` ${entry.direction}`,
  );
  return title;
}

/**
 * Builds the popup content of a location: one entry per point name and
 * direction, each with the parties cloned from the server-rendered party
 * templates.
 * @param {object} location
 * @param {NodeListOf<HTMLTemplateElement>} partyTemplates
 * @param {HTMLTemplateElement} directionIcon
 * @returns {HTMLElement}
 */
function createPopupContent(location, partyTemplates, directionIcon) {
  const content = document.createElement("div");
  for (const entry of location.entries.values()) {
    const section = document.createElement("div");
    section.className = "o-border-points-map__popup-entry";
    section.append(createEntryTitle(entry, directionIcon));
    for (const index of entry.templateIndexes) {
      section.append(partyTemplates[index].content.cloneNode(true));
    }
    content.append(section);
  }
  return content;
}

/**
 * Adds one marker with a popup per location.
 * @param {import("leaflet").Map} leafletMap
 * @param {Map<string, object>} locations
 * @param {NodeListOf<HTMLTemplateElement>} partyTemplates
 * @param {HTMLTemplateElement} directionIcon
 * @returns {import("leaflet").FeatureGroup} The group containing all markers.
 */
function addMarkers(leafletMap, locations, partyTemplates, directionIcon) {
  const markers = featureGroup().addTo(leafletMap);
  for (const location of locations.values()) {
    const [longitude, latitude] = location.coordinates;
    marker([latitude, longitude], {
      title: [...location.entries.values()]
        .map(({ name, direction }) =>
          direction ? `${name} → ${direction}` : name,
        )
        .join(" / "),
      icon: divIcon({
        className: `o-border-points-map__marker o-border-points-map__marker--${location.type}`,
        iconSize: [14, 14],
      }),
    })
      .bindPopup(createPopupContent(location, partyTemplates, directionIcon))
      .addTo(markers);
  }
  return markers;
}

/**
 * Adds the OpenStreetMap base layer and the OpenRailwayMap overlay.
 * @param {import("leaflet").Map} leafletMap
 * @param {() => void} onError Called whenever a tile fails to load.
 */
function addTileLayers(leafletMap, onError) {
  tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
  })
    .on("tileerror", onError)
    .addTo(leafletMap);
  tileLayer("https://tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png", {
    minZoom: 2,
    maxZoom: 19,
    referrerPolicy: "strict-origin-when-cross-origin",
  })
    .on("tileerror", onError)
    .addTo(leafletMap);
}

/**
 * Adds a map control with the privacy notice.
 * @param {import("leaflet").Map} leafletMap
 * @param {HTMLTemplateElement} template
 * @param {() => void} onRevoke Called when the notice's button is clicked.
 */
function addPrivacyControl(leafletMap, template, onRevoke) {
  const notice = template.content.firstElementChild.cloneNode(true);
  DomEvent.disableClickPropagation(notice);
  notice.querySelector("button").addEventListener("click", onRevoke);
  const privacyControl = control({ position: "bottomleft" });
  privacyControl.onAdd = () => notice;
  privacyControl.addTo(leafletMap);
}

/**
 * Adds the zoom buttons with translated titles.
 * @param {import("leaflet").Map} leafletMap
 * @param {string} zoomInTitle
 * @param {string} zoomOutTitle
 */
function addZoomControl(leafletMap, zoomInTitle, zoomOutTitle) {
  control.zoom({ zoomInTitle, zoomOutTitle }).addTo(leafletMap);
}

/**
 * Fetches the country outline, draws it on the map and extends the bounds to
 * include it. Does nothing if the request was aborted in the meantime.
 * @param {import("leaflet").Map} leafletMap
 * @param {import("leaflet").LatLngBounds} bounds
 * @param {string} url
 * @param {AbortSignal} signal
 * @throws {Error} If the outline cannot be loaded.
 */
async function addOutline(leafletMap, bounds, url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("Country outline unavailable");
  const outline = await response.json();
  if (signal.aborted) return;
  geoJSON(outline, {
    interactive: false,
    style: { color: "#5b3091", weight: 3, fill: false },
  }).addTo(leafletMap);
  bounds.extend(GeoJSON.coordsToLatLngs(outline.coordinates[0]));
}

/**
 * Sets up one border points map element: shows the consent prompt, and creates
 * or removes the Leaflet map depending on the consent and the state of a
 * surrounding <details> element.
 * @param {HTMLElement} root
 */
function initBorderPointsMap(root) {
  const consent = root.querySelector("[data-map-consent]");
  const expander = root.closest("details");
  const toggle = root.querySelector("[data-map-toggle]");
  const panel = root.querySelector("[data-map-panel]");
  const canvas = root.querySelector("[data-map-canvas]");
  const error = root.querySelector("[data-map-error]");
  const privacyTemplate = root.querySelector("[data-map-privacy-control]");
  const attribution = root.querySelector("[data-map-attribution]");
  const partyTemplates = root.querySelectorAll("[data-map-parties]");
  const directionIcon = root.querySelector("[data-map-direction-icon]");
  const locations = groupByLocation(JSON.parse(root.dataset.points));
  let activeMap;
  let outlineRequest;

  /**
   * Creates the Leaflet map with all controls, layers and markers, then zooms
   * to fit the markers and the country outline.
   */
  async function showMap() {
    panel.hidden = false;
    error.hidden = true;
    toggle.setAttribute("aria-expanded", "true");

    activeMap = map(canvas, {
      scrollWheelZoom: false,
      zoomControl: false,
    });
    activeMap.attributionControl
      .setPrefix(false)
      .addAttribution(attribution.innerHTML.trim());

    addPrivacyControl(activeMap, privacyTemplate, () => {
      saveConsent(false);
      toggle.focus();
    });
    addZoomControl(
      activeMap,
      root.dataset.zoomInLabel,
      root.dataset.zoomOutLabel,
    );
    addTileLayers(activeMap, () => {
      error.hidden = false;
    });

    const bounds = addMarkers(
      activeMap,
      locations,
      partyTemplates,
      directionIcon,
    ).getBounds();

    if (root.dataset.outline) {
      outlineRequest = new AbortController();
      const { signal } = outlineRequest;
      try {
        await addOutline(activeMap, bounds, root.dataset.outline, signal);
      } catch {
        if (!signal.aborted) error.hidden = false;
      }
      if (signal.aborted) return;
    }

    activeMap.fitBounds(bounds, { padding: [24, 24], maxZoom: 12 });
  }

  /**
   * Cancels a pending outline request and removes the Leaflet map.
   */
  function hideMap() {
    outlineRequest?.abort();
    activeMap.remove();
    activeMap = null;
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }

  /**
   * Brings the map in line with the consent and the expanded state: removes it
   * without consent, creates it on first display and otherwise resizes it.
   */
  function updateMap() {
    consent.hidden = optedIn;
    if (!optedIn) {
      if (activeMap) hideMap();
      return;
    }

    if (expander && !expander.open) return;
    if (activeMap) activeMap.invalidateSize({ pan: false });
    else showMap();
  }

  toggle.addEventListener("click", () => {
    saveConsent(true);
    canvas.focus({ preventScroll: true });
  });
  expander?.addEventListener("toggle", updateMap);
  consentChanges.addEventListener("change", updateMap);
  updateMap();
}

for (const root of document.querySelectorAll("[data-border-points-map]")) {
  if (root.hasAttribute("data-map-initialized")) continue;
  root.setAttribute("data-map-initialized", "");
  initBorderPointsMap(root);
}
