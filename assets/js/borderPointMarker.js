import { divIcon, marker } from "leaflet";

export function borderPointMarker(position, type, entries, parties) {
  const popup = document.createElement("div");
  for (const [name, rows] of entries) {
    const entry = document.createElement("div");
    entry.className = "o-border-points-map__popup-entry";
    const title = document.createElement("strong");
    title.textContent = name;
    entry.append(title);
    for (const row of rows) {
      entry.append(parties[row].content.cloneNode(true));
    }
    popup.append(entry);
  }

  const title = [...entries.keys()].join(" / ");
  const pin = marker(position, {
    title,
    icon: divIcon({
      className: `o-border-points-map__marker o-border-points-map__marker--${type}`,
      iconSize: [14, 14],
    }),
  }).bindPopup(popup);
  return pin.on("add", () => {
    pin.getElement().setAttribute("aria-label", title);
  });
}
