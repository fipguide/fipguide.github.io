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

function setConsent(granted) {
  if (optedIn === granted) return;
  optedIn = granted;
  consentChanges.dispatchEvent(new Event("change"));
}

function saveConsent(granted) {
  try {
    if (granted) storage?.setItem(consentKey, "granted");
    else storage?.removeItem(consentKey);
  } catch {
    storage = null;
  }
  setConsent(granted);
}

window.addEventListener("storage", (event) => {
  if (
    event.storageArea === storage &&
    (event.key === consentKey || event.key === null)
  ) {
    setConsent(event.newValue === "granted");
  }
});

for (const root of document.querySelectorAll("[data-border-points-map]")) {
  if (root.hasAttribute("data-map-initialized")) continue;
  root.setAttribute("data-map-initialized", "");

  const consent = root.querySelector("[data-map-consent]");
  const expander = root.closest("details");
  const toggle = root.querySelector("[data-map-toggle]");
  const panel = root.querySelector("[data-map-panel]");
  const canvas = root.querySelector("[data-map-canvas]");
  const error = root.querySelector("[data-map-error]");
  const privacyTemplate = root.querySelector("[data-map-privacy-control]");
  const attribution = root.querySelector("[data-map-attribution]");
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
  let activeMap;
  let outlineRequest;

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

    const notice = privacyTemplate.content.firstElementChild.cloneNode(true);
    DomEvent.disableClickPropagation(notice);
    notice.querySelector("button").addEventListener("click", () => {
      saveConsent(false);
      toggle.focus();
    });
    const privacyControl = control({ position: "bottomleft" });
    privacyControl.onAdd = () => notice;
    privacyControl.addTo(activeMap);

    control
      .zoom({
        zoomInTitle: root.dataset.zoomInLabel,
        zoomOutTitle: root.dataset.zoomOutLabel,
      })
      .addTo(activeMap);

    const showTileError = () => {
      error.hidden = false;
    };
    tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
    })
      .on("tileerror", showTileError)
      .addTo(activeMap);
    tileLayer("https://tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png", {
      minZoom: 2,
      maxZoom: 19,
      referrerPolicy: "strict-origin-when-cross-origin",
    })
      .on("tileerror", showTileError)
      .addTo(activeMap);

    const markers = featureGroup().addTo(activeMap);
    for (const point of locations.values()) {
      const [longitude, latitude] = point.coordinates;
      const label = document.createElement("div");
      for (const [name, rows] of point.entries) {
        const entry = document.createElement("div");
        entry.className = "o-border-points-map__popup-entry";
        const title = document.createElement("strong");
        title.textContent = name;
        entry.append(title);
        for (const row of rows) {
          entry.append(parties[row].content.cloneNode(true));
        }
        label.append(entry);
      }
      marker([latitude, longitude], {
        title: [...point.entries.keys()].join(" / "),
        icon: divIcon({
          className: `o-border-points-map__marker o-border-points-map__marker--${point.type}`,
          iconSize: [14, 14],
        }),
      })
        .bindPopup(label)
        .addTo(markers);
    }

    const bounds = markers.getBounds();
    if (root.dataset.outline) {
      outlineRequest = new AbortController();
      const { signal } = outlineRequest;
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
        error.hidden = false;
      }
    }

    activeMap.fitBounds(bounds, { padding: [24, 24], maxZoom: 12 });
  }

  function hideMap() {
    outlineRequest?.abort();
    activeMap.remove();
    activeMap = null;
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }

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
