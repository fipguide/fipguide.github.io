import {
  control,
  divIcon,
  featureGroup,
  latLng,
  map,
  marker,
  polyline,
  tileLayer,
} from "leaflet";

function decodeGeometry(geometry) {
  if (!geometry?.points || !Number.isInteger(geometry.precision)) return [];

  const scale = 10 ** geometry.precision;
  const coordinates = [];
  let value = 0;
  let shift = 0;
  let latitude = 0;
  let longitude = 0;
  let readingLatitude = true;

  for (const character of geometry.points) {
    const chunk = character.charCodeAt(0) - 63;
    if (chunk < 0 || chunk > 63 || shift > 30) return [];
    value += (chunk & 31) * 2 ** shift;
    if (chunk & 32) {
      shift += 5;
      continue;
    }

    const delta = value % 2 ? -(value + 1) / 2 : value / 2;
    if (readingLatitude) {
      latitude += delta;
    } else {
      longitude += delta;
      coordinates.push(latLng(latitude / scale, longitude / scale));
    }
    readingLatitude = !readingLatitude;
    value = 0;
    shift = 0;
  }
  return readingLatitude && shift === 0 ? coordinates : [];
}

function isNearPath(point, path) {
  const longitudeScale = Math.cos((point.lat * Math.PI) / 180);
  const radius = 200 / 111195;
  for (let index = 1; index < path.length; index += 1) {
    const start = path[index - 1];
    const end = path[index];
    const x = (start.lng - point.lng) * longitudeScale;
    const y = start.lat - point.lat;
    const dx = (end.lng - start.lng) * longitudeScale;
    const dy = end.lat - start.lat;
    const lengthSquared = dx * dx + dy * dy;
    const position = lengthSquared
      ? Math.max(0, Math.min(1, -(x * dx + y * dy) / lengthSquared))
      : 0;
    if (Math.hypot(x + position * dx, y + position * dy) <= radius) return true;
  }
  return false;
}

function matchesLeg(point, leg) {
  const {
    mode,
    isRail,
    geometry,
    stops,
    countryPair,
    operator,
    namedBorderPoint,
  } = leg;
  if (point.type === "ferry") {
    return (
      mode === "FERRY" &&
      stops.some((stop) => stop.distanceTo(point.position) <= 500)
    );
  }
  if (!isRail) return false;

  if (point.type === "station") {
    const matchesBorder = point.countryPair
      ? point.countryPair === countryPair
      : point.operators.includes(operator);
    if (!countryPair || !matchesBorder) return false;
    if (stops.some((stop) => stop.distanceTo(point.position) <= 500))
      return true;
  }
  if (isNearPath(point.position, geometry)) return true;

  return (
    point.type === "border" &&
    geometry.length < 2 &&
    point.countryPair === countryPair &&
    point.name === namedBorderPoint
  );
}

export function bindItineraryMap(details, legs) {
  const config = window.routePlannerConfig;
  const route = legs.map(
    ({ leg, isRail, countryPair, operator, namedBorderPoint }) => ({
      mode: leg.mode,
      isRail,
      countryPair,
      operator,
      namedBorderPoint,
      geometry: decodeGeometry(leg.legGeometry),
      stops: [leg.from, ...(leg.intermediateStops ?? []), leg.to]
        .filter(
          (stop) => Number.isFinite(stop?.lat) && Number.isFinite(stop?.lon),
        )
        .map((stop) => latLng(stop.lat, stop.lon)),
    }),
  );
  if (
    !route.some(({ geometry, stops }) => geometry.length >= 2 || stops.length)
  )
    return;

  const template = document.getElementById("route-planner-map-template");
  const panel = template.content.firstElementChild.cloneNode(true);
  details.querySelector(".o-route-planner__itinerary-content").append(panel);
  const canvas = panel.querySelector("[data-map-canvas]");
  const background = panel.querySelector("[data-map-tiles]");
  const error = panel.querySelector("[data-map-error]");
  let activeMap;

  function showMap() {
    if (!details.open) return;
    if (activeMap) {
      activeMap.invalidateSize({ pan: false });
      return;
    }

    activeMap = map(canvas, {
      scrollWheelZoom: false,
      zoomControl: false,
      maxZoom: 19,
    });
    activeMap.attributionControl.setPrefix(false);
    control
      .zoom({
        zoomInTitle: config.labels.zoomIn,
        zoomOutTitle: config.labels.zoomOut,
      })
      .addTo(activeMap);

    const tiles = tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>',
      maxZoom: 19,
    }).on("tileerror", () => {
      error.hidden = false;
    });
    background.addEventListener("click", () => {
      const enabled = !activeMap.hasLayer(tiles);
      if (enabled) tiles.addTo(activeMap);
      else tiles.remove();
      error.hidden = true;
      background.setAttribute("aria-pressed", String(enabled));
    });

    const features = featureGroup().addTo(activeMap);
    for (const { mode, geometry, stops } of route) {
      const path = geometry.length >= 2 ? geometry : stops;
      if (!path.length) continue;
      const walking = mode === "WALK" || mode === "FOOT";
      polyline(path, {
        color: "#5b3091",
        weight: walking ? 3 : 4,
        dashArray: walking || geometry.length < 2 ? "5 6" : null,
        interactive: false,
      }).addTo(features);
    }

    const locations = new Map();
    for (const point of config.borderLocations) {
      const [longitude, latitude] = point.coordinates;
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;
      const position = latLng(latitude, longitude);
      if (!route.some((leg) => matchesLeg({ ...point, position }, leg)))
        continue;

      const key = `${point.type}:${point.coordinates}`;
      if (!locations.has(key)) {
        locations.set(key, { position, type: point.type, names: new Set() });
      }
      locations.get(key).names.add(point.name);
    }
    for (const { position, type, names } of locations.values()) {
      const label = document.createElement("span");
      label.textContent = [...names].join(" / ");
      const pin = marker(position, {
        title: label.textContent,
        icon: divIcon({
          className: `o-border-points-map__marker o-border-points-map__marker--${type}`,
          iconSize: [14, 14],
        }),
      }).bindPopup(label);
      pin
        .on("add", () => {
          pin.getElement().setAttribute("aria-label", label.textContent);
        })
        .addTo(features);
    }

    activeMap.fitBounds(features.getBounds(), {
      padding: [24, 24],
      maxZoom: 12,
    });
  }

  details.addEventListener("toggle", showMap);
  showMap();
  return () => {
    details.removeEventListener("toggle", showMap);
    activeMap?.remove();
  };
}
