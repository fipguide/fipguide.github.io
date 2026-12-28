import { control, DomEvent, map, tileLayer } from "leaflet";

const consentKey = "fipguide-border-map-consent";
const consentEvent = "fipguide-map-consent-change";
let storage;
let optedIn = false;
let panelCount = 0;

try {
  storage = window.localStorage;
  optedIn = storage.getItem(consentKey) === "granted";
} catch {
  storage = null;
}

function setConsent(granted) {
  if (optedIn !== granted) {
    window.dispatchEvent(new CustomEvent(consentEvent, { detail: granted }));
  }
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

window.addEventListener(consentEvent, (event) => {
  optedIn = event.detail;
});

window.addEventListener("storage", (event) => {
  if (
    event.storageArea === storage &&
    (event.key === consentKey || event.key === null)
  ) {
    setConsent(event.newValue === "granted");
  }
});

export function bindLeafletMap(root, draw) {
  const consent = root.querySelector("[data-map-consent]");
  const expander = root.closest("details");
  const toggle = root.querySelector("[data-map-toggle]");
  const panel = root.querySelector("[data-map-panel]");
  const canvas = root.querySelector("[data-map-canvas]");
  const error = root.querySelector("[data-map-error]");
  const privacyTemplate = root.querySelector("[data-map-privacy-control]");
  const attribution = root.querySelector("[data-map-attribution]");
  let activeMap;
  let mapLifetime;

  if (!panel.id) {
    panel.id = `fipguide-leaflet-map-${++panelCount}`;
    const notice = consent.querySelector("[data-map-notice]");
    notice.id = `${panel.id}-notice`;
    toggle.setAttribute("aria-controls", panel.id);
    toggle.setAttribute("aria-describedby", notice.id);
  }
  canvas.tabIndex = 0;

  async function showMap() {
    panel.hidden = false;
    error.hidden = true;
    toggle.setAttribute("aria-expanded", "true");
    mapLifetime = new AbortController();
    const { signal } = mapLifetime;
    const showError = () => {
      if (!signal.aborted) error.hidden = false;
    };

    activeMap = map(canvas, { scrollWheelZoom: false, zoomControl: false });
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

    tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
    })
      .on("tileerror", showError)
      .addTo(activeMap);
    tileLayer("https://tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png", {
      minZoom: 2,
      maxZoom: 19,
      referrerPolicy: "strict-origin-when-cross-origin",
    })
      .on("tileerror", showError)
      .addTo(activeMap);

    try {
      await draw(activeMap, { signal, showError });
    } catch {
      showError();
    }
  }

  function hideMap() {
    mapLifetime?.abort();
    activeMap?.remove();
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

  function enableMap() {
    saveConsent(true);
    canvas.focus({ preventScroll: true });
  }

  toggle.addEventListener("click", enableMap);
  expander?.addEventListener("toggle", updateMap);
  window.addEventListener(consentEvent, updateMap);
  updateMap();

  return () => {
    toggle.removeEventListener("click", enableMap);
    expander?.removeEventListener("toggle", updateMap);
    window.removeEventListener(consentEvent, updateMap);
    hideMap();
  };
}
