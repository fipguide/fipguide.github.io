import {
  client,
  geocode,
  plan,
  reverseGeocode,
} from "@motis-project/motis-client";
import { bindDialog, bindDialogTrigger } from "./dialog.js";
import { showSnackbar } from "./anchorlinks.js";
import {
  getLegGeometry,
  matchLegBorderPoints,
} from "./routePlannerGeometry.js";

const countryCache = new Map();

function getCachedCountry(place) {
  return countryCache.get(`${place?.lat},${place?.lon}`);
}

async function getCountryForPlace(place) {
  if (!place?.lat || !place?.lon) return null;
  const key = `${place.lat},${place.lon}`;
  if (countryCache.has(key)) return countryCache.get(key);
  try {
    const res = await reverseGeocode({ query: { place: key, numResults: 1 } });
    const country = res.data?.[0]?.country || null;
    countryCache.set(key, country);
    return country;
  } catch {
    return null;
  }
}

client.setConfig({
  baseUrl: "https://api.transitous.org",
  querySerializer: (params) => {
    const parts = [];
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === null) continue;
      if (Array.isArray(value)) {
        parts.push(`${key}=${value.map(encodeURIComponent).join(",")}`);
      } else {
        parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
      }
    }
    return parts.join("&");
  },
});

const DEBOUNCE_MS = 300;
const MIN_QUERY_LEN = 2;

const railModes = [
  "RAIL",
  "HIGHSPEED_RAIL",
  "LONG_DISTANCE",
  "NIGHT_RAIL",
  "REGIONAL_FAST_RAIL",
  "REGIONAL_RAIL",
  "SUBURBAN",
];

const EUROPEAN_COUNTRY_CODES = new Set([
  "AD",
  "AL",
  "AT",
  "AX",
  "BA",
  "BE",
  "BG",
  "BY",
  "CH",
  "CY",
  "CZ",
  "DE",
  "DK",
  "EE",
  "ES",
  "FI",
  "FO",
  "FR",
  "GB",
  "GG",
  "GI",
  "GR",
  "HR",
  "HU",
  "IE",
  "IM",
  "IS",
  "IT",
  "JE",
  "LI",
  "LT",
  "LU",
  "LV",
  "MC",
  "MD",
  "ME",
  "MK",
  "MT",
  "NL",
  "NO",
  "PL",
  "PT",
  "RO",
  "RS",
  "RU",
  "SE",
  "SI",
  "SJ",
  "SK",
  "SM",
  "UA",
  "VA",
  "XK",
]);

function isBusOnlyStop(match) {
  const modes = match.modes;
  if (!Array.isArray(modes) || modes.length === 0) return false;
  return modes.every((mode) => mode === "BUS" || mode === "COACH");
}

let fromPlace = null;
let toPlace = null;

let transitousMapping = null;

async function loadData() {
  const lang = window.routePlannerConfig.lang;
  const mappingRes = await fetch(`/${lang}/transitous-mapping.json`);
  transitousMapping = await mappingRes.json();
}

function evalQuery(query, leg) {
  try {
    const {
      agencyId,
      agencyName,
      routeShortName,
      displayName,
      mode,
      routeId,
      tripShortName,
    } = leg;
    const fromStopId = leg.from?.stopId || leg.from?.id || "";
    const toStopId = leg.to?.stopId || leg.to?.id || "";
    const fromName = leg.from?.name || "";
    const toName = leg.to?.name || "";
    const fromCountry = getCachedCountry(leg.from) || "";
    const toCountry = getCachedCountry(leg.to) || "";
    const startTime = leg.scheduledStartTime || null;
    return Function(
      "agencyId",
      "agencyName",
      "routeShortName",
      "displayName",
      "mode",
      "routeId",
      "tripShortName",
      "fromStopId",
      "toStopId",
      "fromName",
      "toName",
      "fromCountry",
      "toCountry",
      "startTime",
      `"use strict"; return (${query});`,
    )(
      agencyId,
      agencyName,
      routeShortName,
      displayName,
      mode,
      routeId,
      tripShortName,
      fromStopId,
      toStopId,
      fromName,
      toName,
      fromCountry,
      toCountry,
      startTime,
    );
  } catch {
    return false;
  }
}

function matchLeg(leg) {
  if (!transitousMapping) return null;
  const allEntries = [];
  for (const op of transitousMapping) {
    for (const entry of op.mapping) {
      allEntries.push({ ...entry, operatorSlug: op.operator });
    }
  }
  allEntries.sort((a, b) => (b.priority || 0) - (a.priority || 0));
  for (const entry of allEntries) {
    if (evalQuery(entry.query, leg)) {
      return {
        operatorSlug: entry.operatorSlug,
        categoryId: entry.category || null,
        fipAccepted: entry.fipAccepted ?? null,
        reservationRequired: entry.reservationRequired ?? null,
        matchedQuery: entry.query,
        country: entry.country || null,
        message: entry.message || null,
        borderPoint: entry.borderPoint || null,
        disableBorderWarning: entry.disableBorderWarning ?? false,
      };
    }
  }
  return null;
}

function getReservationRequirement(leg, mappedValue) {
  if (mappedValue !== null && mappedValue !== undefined) return mappedValue;
  if (leg.reservation === "COMPULSORY") return true;
  if (leg.reservation === "NONE") return false;
  return null;
}

function getFipStatus(leg) {
  const cfg = window.routePlannerConfig;
  const debug = {
    from: leg.from?.name || null,
    fromId: leg.from?.stopId || leg.from?.id || null,
    fromCountry: getCachedCountry(leg.from) ?? null,
    to: leg.to?.name || null,
    toId: leg.to?.stopId || leg.to?.id || null,
    toCountry: getCachedCountry(leg.to) ?? null,
    startTime: leg.scheduledStartTime
      ? new Date(leg.scheduledStartTime).toLocaleString()
      : null,
    endTime: leg.scheduledEndTime
      ? new Date(leg.scheduledEndTime).toLocaleString()
      : null,
    agencyId: leg.agencyId || null,
    agencyName: leg.agencyName || null,
    routeShortName: leg.routeShortName || null,
    displayName: leg.displayName || null,
    mode: leg.mode || null,
    routeId: leg.routeId || null,
    tripShortName: leg.tripShortName || null,
    matchedQuery: null,
  };

  const match = matchLeg(leg);
  if (!match) {
    return {
      status: "unknown",
      label: cfg.labels.fipUnknown,
      categoryUrl: null,
      operatorSlug: null,
      reservationRequired: getReservationRequirement(leg, null),
      debug,
    };
  }

  debug.matchedQuery = match.matchedQuery;
  const {
    operatorSlug,
    categoryId,
    fipAccepted: matchedFipAccepted,
    reservationRequired,
    country,
    message,
    borderPoint,
    disableBorderWarning,
  } = match;
  const effectiveReservationRequired = getReservationRequirement(
    leg,
    reservationRequired,
  );
  const isNoFip = operatorSlug === "no-fip";
  const operatorUrl = isNoFip ? null : `/${cfg.lang}/operator/${operatorSlug}/`;
  const categoryUrl = isNoFip
    ? country
      ? `/${cfg.lang}/country/${country}/#operators-without-fip-title`
      : null
    : categoryId
      ? `/${cfg.lang}/operator/${operatorSlug}/#${categoryId}`
      : operatorUrl;

  if (matchedFipAccepted === false || matchedFipAccepted === "false") {
    return {
      status: "not-accepted",
      label: cfg.labels.fipNotAccepted,
      categoryUrl,
      operatorSlug,
      reservationRequired: effectiveReservationRequired,
      message,
      borderPoint,
      disableBorderWarning,
      debug,
    };
  }
  if (matchedFipAccepted === "partially") {
    return {
      status: "partial",
      label: cfg.labels.fipPartial,
      categoryUrl,
      operatorSlug,
      reservationRequired: effectiveReservationRequired,
      message,
      borderPoint,
      disableBorderWarning,
      debug,
    };
  }
  if (matchedFipAccepted === true || matchedFipAccepted === "true") {
    return {
      status: "accepted",
      label: cfg.labels.fipAccepted,
      categoryUrl,
      operatorSlug,
      reservationRequired: effectiveReservationRequired,
      message,
      borderPoint,
      disableBorderWarning,
      debug,
    };
  }
  return {
    status: "unknown",
    label: cfg.labels.fipUnknown,
    categoryUrl,
    operatorSlug,
    reservationRequired: effectiveReservationRequired,
    message,
    borderPoint,
    disableBorderWarning,
    debug,
  };
}

function formatTime(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}min`;
  return `${m}min`;
}

let fipDebugCounter = 0;

function renderBorderInformation(
  fromCode,
  toCode,
  borderPoints,
  warningDisabled,
) {
  if (warningDisabled) return "";

  const cfg = window.routePlannerConfig;
  const names = [...new Set(borderPoints.map(({ name }) => name))];
  const label =
    names.length > 1 ? cfg.labels.borderPoints : cfg.labels.borderPoint;
  const borderPointHtml = names.length
    ? ` <span class="o-route-planner__border-point"><strong>${label}</strong> ${names.join(", ")}</span>`
    : "";
  if (!fromCode || !toCode || fromCode === toCode) {
    return borderPointHtml;
  }

  const countries = [...new Set([fromCode, toCode])]
    .map((code) => {
      const entry = cfg.countryCodeMap[code];
      if (!entry) return null;
      return `<a href="/${cfg.lang}/country/${entry.slug}/#arrival-and-border-points">${entry.name}</a>`;
    })
    .filter(Boolean);

  if (countries.length === 0) return borderPointHtml;
  return `<div class="o-route-planner__international-warning">${cfg.labels.internationalJourney} ${countries.join(", ")}${borderPointHtml}</div>`;
}

function renderFipBadge(fipStatus) {
  const cfg = window.routePlannerConfig;
  const dialogId = `fip-debug-${++fipDebugCounter}`;

  const rows = Object.entries(fipStatus.debug)
    .map(
      ([k, v]) =>
        `<tr><td class="o-route-planner__fip-debug-key">${k}</td><td class="o-route-planner__fip-debug-val">${v !== null ? v : "—"}</td></tr>`,
    )
    .join("");
  const dialogHtml = `
    <dialog id="${dialogId}" class="o-dialog__wrapper" aria-labelledby="${dialogId}-title">
      <div class="o-dialog o-container">
        <header class="o-dialog__header">
          <h1 id="${dialogId}-title" class="o-dialog__title">${cfg.labels.debugTitle}</h1>
          <button type="button" class="a-button a-button__internal" title="${cfg.labels.close}" aria-label="${cfg.labels.close}">
            <span class="a-icon" aria-hidden="true" style="--icon-url: url('/icons/material-symbols-rounded/close.svg');"></span>
          </button>
        </header>
        <div class="o-dialog__body">
          <p class="o-route-planner__fip-debug-hint">${cfg.labels.debugHint}</p>
          <table><tbody>${rows}</tbody></table>
          <div class="o-route-planner__fip-debug-actions">
            <button type="button" class="a-button a-button__internal" data-debug-action="copy">
              <span class="a-icon" aria-hidden="true" style="--icon-url: url('/icons/material-symbols-rounded/content_copy.svg');"></span>
              ${cfg.labels.copyToClipboard}
            </button>
            <button type="button" class="a-button a-button__internal" data-debug-action="github">
              <span class="a-icon" aria-hidden="true" style="--icon-url: url('/icons/material-symbols-rounded/bug_report.svg');"></span>
              ${cfg.labels.openGitHubIssue}
            </button>
          </div>
        </div>
      </div>
    </dialog>`;

  let reservationBadge = "";
  if (
    fipStatus.reservationRequired === true ||
    fipStatus.reservationRequired === "true"
  ) {
    reservationBadge = ` <span class="o-route-planner__fip-badge o-route-planner__fip-badge--reservation-required">${cfg.labels.reservationRequired}</span>`;
  } else if (fipStatus.reservationRequired === "partially") {
    reservationBadge = ` <span class="o-route-planner__fip-badge o-route-planner__fip-badge--reservation-partial">${cfg.labels.reservationPartiallyRequired}</span>`;
  }
  let badgeHtml = `<span class="o-route-planner__fip-badge o-route-planner__fip-badge--${fipStatus.status}">${fipStatus.label}</span>${reservationBadge}`;
  badgeHtml += ` <button type="button" class="a-button o-route-planner__fip-info" data-dialog-trigger="${dialogId}" aria-haspopup="dialog" aria-label="${cfg.labels.debugTitle}"><span class="a-icon" aria-hidden="true" style="--icon-url: url('/icons/material-symbols-rounded/bug_report.svg');"></span>${cfg.labels.reportError}</button>${dialogHtml}`;
  if (fipStatus.categoryUrl) {
    badgeHtml += ` <a href="${fipStatus.categoryUrl}" class="a-button o-route-planner__fip-link">${cfg.labels.viewInFipGuide}</a>`;
  }
  return badgeHtml;
}

function buildDebugText(dialog) {
  const rows = dialog.querySelectorAll(".o-route-planner__fip-debug-key");
  return Array.from(rows)
    .map((keyCell) => {
      const key = keyCell.textContent;
      const valCell = keyCell.nextElementSibling;
      return `${key}: ${valCell ? valCell.textContent : "—"}`;
    })
    .join("\n");
}

function buildGitHubIssueUrl(dialog) {
  const cfg = window.routePlannerConfig;
  const body = buildDebugText(dialog);
  return `${cfg.gitHubUrl}/issues/new?title=Route+planner+issue&labels=content,route-planner&body=${encodeURIComponent("```yaml\n" + body + "\n```")}`;
}

function bindDebugActions(dialog) {
  const copyButton = dialog.querySelector('[data-debug-action="copy"]');
  const githubButton = dialog.querySelector('[data-debug-action="github"]');

  if (copyButton) {
    copyButton.addEventListener("click", () => {
      const text = buildDebugText(dialog);
      navigator.clipboard.writeText(text).then(() => {
        showSnackbar();
      });
    });
  }

  if (githubButton) {
    githubButton.addEventListener("click", () => {
      window.open(buildGitHubIssueUrl(dialog), "_blank", "noopener,noreferrer");
    });
  }
}

function renderLeg({ leg, fipStatus, borderPoints }) {
  const cfg = window.routePlannerConfig;

  if (leg.mode === "WALK" || leg.mode === "FOOT") {
    const mins = Math.round(leg.duration / 60);
    return `
      <div class="o-route-planner__leg o-route-planner__leg--walk">
        <div class="o-route-planner__leg-icon">
          <span class="a-icon" aria-hidden="true" style="--icon-url: url('/icons/material-symbols-rounded/directions_walk.svg');"></span>
        </div>
        <span class="o-route-planner__leg-walk">${cfg.labels.walk} ${mins}min</span>
      </div>`;
  }

  const agencyName = leg.agencyName || "";
  const legLabel = leg.displayName || leg.routeShortName || "";
  const depTime = formatTime(leg.scheduledStartTime);
  const arrTime = formatTime(leg.scheduledEndTime);
  const headsign = leg.headsign ? ` → ${leg.headsign}` : "";
  const routeColor = leg.routeColor
    ? `#${leg.routeColor}`
    : "var(--link-default)";
  const textColor = leg.routeTextColor ? `#${leg.routeTextColor}` : "#fff";
  const fromPlatform = leg.from?.platformCode
    ? ` <span class="o-route-planner__platform">${cfg.labels.platform} ${leg.from.platformCode}</span>`
    : "";
  const toPlatform = leg.to?.platformCode
    ? ` <span class="o-route-planner__platform">${cfg.labels.platform} ${leg.to.platformCode}</span>`
    : "";

  const borderInformation = renderBorderInformation(
    fipStatus.debug.fromCountry,
    fipStatus.debug.toCountry,
    borderPoints,
    fipStatus.disableBorderWarning,
  );

  return `
    <div class="o-route-planner__leg o-route-planner__leg--transit">
      <div class="o-route-planner__leg-line" style="--leg-color: ${routeColor}; --leg-text-color: ${textColor};">
        <span class="o-route-planner__leg-badge">${legLabel}</span>
      </div>
      <div class="o-route-planner__leg-info">
        <div class="o-route-planner__leg-route">
          <strong>${legLabel}</strong>${headsign}
          ${agencyName ? `<span class="o-route-planner__agency">(${agencyName})</span>` : ""}
        </div>
        <div class="o-route-planner__leg-times">
          <span>${depTime} ${leg.from?.name || ""}${fromPlatform}</span>
          <span class="o-route-planner__leg-duration">${formatDuration(leg.duration)}</span>
          <span>${arrTime} ${leg.to?.name || ""}${toPlatform}</span>
        </div>
        ${borderInformation}
        ${fipStatus.message ? `<div class="o-route-planner__international-warning">${fipStatus.message}</div>` : ""}
        <div class="o-route-planner__leg-fip">
          ${renderFipBadge(fipStatus)}
        </div>
      </div>
    </div>`;
}

function renderItinerary(itinerary, legs, index) {
  const scheduledStart = itinerary.legs?.[0]?.scheduledStartTime;
  const scheduledEnd =
    itinerary.legs?.[itinerary.legs.length - 1]?.scheduledEndTime;
  const depTime = formatTime(scheduledStart);
  const arrTime = formatTime(scheduledEnd);
  const duration =
    scheduledStart && scheduledEnd
      ? formatDuration(
          (new Date(scheduledEnd).getTime() -
            new Date(scheduledStart).getTime()) /
            1000,
        )
      : formatDuration(itinerary.duration);

  const transitLegs =
    itinerary.legs?.filter((l) => l.mode !== "WALK" && l.mode !== "FOOT") || [];
  const transfers = Math.max(0, transitLegs.length - 1);

  const legsHtml = legs
    .map((leg) => renderLeg(leg))
    .join('<div class="o-route-planner__leg-connector"></div>');

  const template = document.getElementById("route-planner-itinerary-template");
  const details = template.content.firstElementChild.cloneNode(true);
  details.classList.add("o-route-planner__itinerary");
  details.open = index === 0;
  details.querySelector(".o-expander__title-text").innerHTML = `
    <span class="o-route-planner__itinerary-summary">
      <span class="o-route-planner__itinerary-times">${depTime} – ${arrTime}</span>
      <span class="o-route-planner__itinerary-duration">${duration}</span>
    </span>`;
  if (transfers > 0) {
    const tagTemplate = document.getElementById(
      "route-planner-transfer-tag-template",
    );
    const tag = tagTemplate.content.firstElementChild.cloneNode(true);
    const tagText = tag.querySelector(".a-tag__text");
    const label =
      transfers === 1
        ? tagTemplate.dataset.singular
        : tagText.textContent.trim();
    tagText.textContent = `${transfers} ${label}`;
    details.querySelector(".o-route-planner__itinerary-summary").append(tag);
  }
  const content = details.querySelector(".o-expander__content");
  content.classList.add("o-route-planner__itinerary-content");
  content.innerHTML = `<div class="o-route-planner__itinerary-legs">${legsHtml}</div>`;
  return details;
}

let latestSearch = 0;
let removeMaps = [];

async function search() {
  if (!fromPlace || !toPlace) return;

  const searchId = ++latestSearch;
  const cfg = window.routePlannerConfig;
  const resultsEl = document.getElementById("route-planner-results");
  const loadingEl = document.getElementById("route-planner-loading");
  const errorEl = document.getElementById("route-planner-error");
  const itinerariesEl = document.getElementById("route-planner-itineraries");

  resultsEl.hidden = false;
  loadingEl.hidden = false;
  errorEl.hidden = true;
  removeMaps.forEach((remove) => remove());
  removeMaps = [];
  itinerariesEl.innerHTML = "";

  const timeInput = document.getElementById("route-planner-time");
  const timeValue = timeInput.value
    ? new Date(timeInput.value).toISOString()
    : new Date().toISOString();

  try {
    const response = await plan({
      query: {
        fromPlace: fromPlace.id,
        toPlace: toPlace.id,
        time: timeValue,
        withFares: true,
        numLegAlternatives: 3,
        fastestDirectFactor: 1.5,
        joinInterlinedLegs: false,
        maxMatchingDistance: 250,
        numItineraries: 5,
        detailedLegs: true,
        transitModes: [
          "TRAM",
          "FERRY",
          "AIRPLANE",
          "BUS",
          ...railModes,
          "FUNICULAR",
          "AERIAL_LIFT",
        ],
      },
    });

    if (searchId !== latestSearch) return;
    if (response.error) {
      errorEl.textContent = cfg.labels.errorGeneric;
      errorEl.hidden = false;
      return;
    }

    const itineraries = response.data?.itineraries || [];
    if (itineraries.length === 0) {
      itinerariesEl.innerHTML = `<p class="o-route-planner__no-results">${cfg.labels.noResults}</p>`;
      return;
    }

    const allPlaces = itineraries.flatMap(
      (it) =>
        it.legs?.flatMap((leg) => [leg.from, leg.to].filter(Boolean)) || [],
    );
    await Promise.all(allPlaces.map((p) => getCountryForPlace(p)));
    if (searchId !== latestSearch) return;

    const itineraryLegs = itineraries.map((itinerary) =>
      (itinerary.legs || []).map((leg) => {
        const fipStatus = getFipStatus(leg);
        const { fromCountry: fromCode, toCountry: toCode } = fipStatus.debug;
        const legGeometry = getLegGeometry(leg);
        const borderPoints = fipStatus.disableBorderWarning
          ? []
          : matchLegBorderPoints(
              {
                ...legGeometry,
                mode: leg.mode,
                isRail: railModes.includes(leg.mode),
                countryPair:
                  fromCode && toCode && fromCode !== toCode
                    ? [fromCode, toCode].sort().join("-")
                    : "",
                operator: fipStatus.operatorSlug,
                namedBorderPoint: fipStatus.borderPoint,
              },
              cfg.borderLocations,
            );
        return {
          ...legGeometry,
          leg,
          fipStatus,
          borderPoints,
        };
      }),
    );
    itinerariesEl.replaceChildren(
      ...itineraries.map((it, i) => renderItinerary(it, itineraryLegs[i], i)),
    );
    itinerariesEl.querySelectorAll("dialog").forEach((dialog) => {
      bindDialog(dialog);
      bindDebugActions(dialog);
    });
    itinerariesEl
      .querySelectorAll("[data-dialog-trigger]")
      .forEach((trigger) => bindDialogTrigger(trigger));

    const mapTemplate = document.getElementById("route-planner-map-template");
    const mapModule = await import(mapTemplate.dataset.module).catch(
      () => null,
    );
    if (!mapModule || searchId !== latestSearch) return;
    itinerariesEl
      .querySelectorAll(".o-route-planner__itinerary")
      .forEach((details, index) => {
        const remove = mapModule.bindItineraryMap(
          details,
          itineraryLegs[index],
        );
        if (remove) removeMaps.push(remove);
      });
  } catch (err) {
    if (searchId !== latestSearch) return;
    errorEl.textContent = cfg.labels.errorGeneric;
    errorEl.hidden = false;
  } finally {
    if (searchId === latestSearch) loadingEl.hidden = true;
  }
}

function setupAutocomplete(input, suggestionsId, onSelect) {
  const suggestions = document.getElementById(suggestionsId);
  let debounce = null;
  let activeIndex = -1;
  let currentMatches = [];

  function hideSuggestions() {
    suggestions.hidden = true;
    input.setAttribute("aria-expanded", "false");
    activeIndex = -1;
  }

  function showSuggestions(matches) {
    currentMatches = matches;
    if (matches.length === 0) {
      hideSuggestions();
      return;
    }
    suggestions.innerHTML = matches
      .map((m, i) => {
        const area = m.areas?.[0]?.name
          ? `<span class="o-route-planner__suggestion-area">${m.areas[0].name}</span>`
          : "";
        return `<li role="option" data-index="${i}" class="o-route-planner__suggestion-item">${m.name}${area}</li>`;
      })
      .join("");
    suggestions.hidden = false;
    input.setAttribute("aria-expanded", "true");
    activeIndex = -1;
  }

  input.addEventListener("input", () => {
    clearTimeout(debounce);
    const q = input.value.trim();
    if (q.length < MIN_QUERY_LEN) {
      hideSuggestions();
      onSelect(null);
      return;
    }
    debounce = setTimeout(async () => {
      try {
        const res = await geocode({ query: { text: q, numResults: 20 } });
        showSuggestions(
          (res.data || []).filter(
            (r) =>
              r.type === "STOP" &&
              EUROPEAN_COUNTRY_CODES.has(r.country) &&
              !isBusOnlyStop(r),
          ),
        );
      } catch {
        hideSuggestions();
      }
    }, DEBOUNCE_MS);
  });

  suggestions.addEventListener("mousedown", (e) => {
    const li = e.target.closest("[data-index]");
    if (!li) return;
    e.preventDefault();
    const match = currentMatches[parseInt(li.dataset.index, 10)];
    input.value = match.name;
    onSelect(match);
    hideSuggestions();
  });

  input.addEventListener("keydown", (e) => {
    if (suggestions.hidden) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIndex = Math.min(activeIndex + 1, currentMatches.length - 1);
      updateActive();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIndex = Math.max(activeIndex - 1, 0);
      updateActive();
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      const match = currentMatches[activeIndex];
      input.value = match.name;
      onSelect(match);
      hideSuggestions();
    } else if (e.key === "Escape") {
      hideSuggestions();
    }
  });

  function updateActive() {
    const items = suggestions.querySelectorAll("[data-index]");
    items.forEach((item, i) => {
      item.classList.toggle(
        "o-route-planner__suggestion-item--active",
        i === activeIndex,
      );
    });
  }

  document.addEventListener("click", (e) => {
    if (!input.contains(e.target) && !suggestions.contains(e.target)) {
      hideSuggestions();
    }
  });
}

function setDefaultTime() {
  const input = document.getElementById("route-planner-time");
  const now = new Date();
  now.setSeconds(0, 0);
  const localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  input.value = localTime.toISOString().slice(0, 16);
}

function initRoutePlanner() {
  const fromInput = document.getElementById("route-planner-from");
  const toInput = document.getElementById("route-planner-to");

  setDefaultTime();
  loadData();

  setupAutocomplete(fromInput, "route-planner-from-suggestions", (match) => {
    fromPlace = match;
  });

  setupAutocomplete(toInput, "route-planner-to-suggestions", (match) => {
    toPlace = match;
  });

  document
    .getElementById("route-planner-search")
    .addEventListener("click", search);

  document
    .getElementById("route-planner-swap")
    .addEventListener("click", () => {
      [fromInput.value, toInput.value] = [toInput.value, fromInput.value];
      [fromPlace, toPlace] = [toPlace, fromPlace];
    });

  fromInput.focus();
}

function setupActivation() {
  const activation = document.getElementById("route-planner-activation");
  if (!activation) return;

  const activateButton = document.getElementById("route-planner-activate");
  const transitousConsent = document.getElementById(
    "route-planner-transitous-consent",
  );
  const experimentalAcknowledgement = document.getElementById(
    "route-planner-experimental-acknowledgement",
  );

  function updateActivateButton() {
    activateButton.disabled =
      !transitousConsent.checked || !experimentalAcknowledgement.checked;
  }

  transitousConsent.addEventListener("change", updateActivateButton);
  experimentalAcknowledgement.addEventListener("change", updateActivateButton);
  updateActivateButton();

  activateButton.addEventListener("click", () => {
    if (activateButton.disabled || activation.hidden) return;

    activation.hidden = true;
    document.getElementById("route-planner-fields").hidden = false;
    initRoutePlanner();
  });
}

if (document.readyState !== "loading") {
  setupActivation();
} else {
  document.addEventListener("DOMContentLoaded", setupActivation);
}
