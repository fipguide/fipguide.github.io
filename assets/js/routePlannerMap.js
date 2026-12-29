import { featureGroup, polyline } from "leaflet";
import { bindLeafletMap } from "./leafletMap.js";
import { borderPointMarker } from "./borderPointMarker.js";

export function bindItineraryMap(details, route) {
  if (
    !route.some(({ geometry, stops }) => geometry.length >= 2 || stops.length)
  )
    return;

  const template = document.getElementById("route-planner-map-template");
  const parties = template.content.querySelectorAll("[data-map-parties]");
  const root = template.content.firstElementChild.cloneNode(true);
  details.querySelector(".o-route-planner__itinerary-content").append(root);

  return bindLeafletMap(root, (activeMap) => {
    const features = featureGroup().addTo(activeMap);
    for (const { leg, geometry, stops } of route) {
      const path = geometry.length >= 2 ? geometry : stops;
      if (!path.length) continue;
      const walking = leg.mode === "WALK" || leg.mode === "FOOT";
      polyline(path, {
        color: "#5b3091",
        weight: walking ? 3 : 4,
        dashArray: walking || geometry.length < 2 ? "5 6" : null,
        interactive: false,
      }).addTo(features);
    }

    const locations = new Map();
    for (const point of route.flatMap(({ borderPoints }) => borderPoints)) {
      const [longitude, latitude] = point.coordinates;
      const key = `${point.type}:${point.coordinates}`;
      if (!locations.has(key)) {
        locations.set(key, {
          position: [latitude, longitude],
          type: point.type,
          entries: new Map(),
        });
      }
      const entries = locations.get(key).entries;
      if (!entries.has(point.name)) entries.set(point.name, new Set());
      entries.get(point.name).add(point.row);
    }
    for (const { position, type, entries } of locations.values()) {
      borderPointMarker(position, type, entries, parties).addTo(features);
    }

    activeMap.fitBounds(features.getBounds(), {
      padding: [24, 24],
      maxZoom: 12,
    });
  });
}
