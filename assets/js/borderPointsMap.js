import { featureGroup, geoJSON, GeoJSON } from "leaflet";
import { bindLeafletMap } from "./leafletMap.js";
import { borderPointMarker } from "./borderPointMarker.js";

for (const root of document.querySelectorAll("[data-border-points-map]")) {
  if (root.hasAttribute("data-map-initialized")) continue;
  root.setAttribute("data-map-initialized", "");

  const parties = root.querySelectorAll("[data-map-parties]");
  const locations = new Map();
  for (const point of JSON.parse(root.dataset.points)) {
    const key = `${point.type}:${point.coordinates}`;
    if (!locations.has(key)) {
      locations.set(key, { ...point, entries: new Map() });
    }
    const entries = locations.get(key).entries;
    if (!entries.has(point.name)) entries.set(point.name, new Set());
    entries.get(point.name).add(point.row);
  }

  bindLeafletMap(root, async (activeMap, { signal, showError }) => {
    const markers = featureGroup().addTo(activeMap);
    for (const point of locations.values()) {
      const [longitude, latitude] = point.coordinates;
      borderPointMarker(
        [latitude, longitude],
        point.type,
        point.entries,
        parties,
      ).addTo(markers);
    }

    const bounds = markers.getBounds();
    if (root.dataset.outline) {
      try {
        const response = await fetch(root.dataset.outline, { signal });
        if (!response.ok) throw new Error("Country outline unavailable");
        const outline = await response.json();
        if (signal.aborted) return;
        geoJSON(outline, {
          interactive: false,
          style: { color: "#5b3091", weight: 3, fill: false },
        }).addTo(activeMap);
        bounds.extend(GeoJSON.coordsToLatLngs(outline.coordinates[0]));
      } catch {
        if (signal.aborted) return;
        showError();
      }
    }

    activeMap.fitBounds(bounds, { padding: [24, 24], maxZoom: 12 });
  });
}
