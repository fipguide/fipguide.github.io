const metresPerDegree = 111195;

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
      coordinates.push([latitude / scale, longitude / scale]);
    }
    readingLatitude = !readingLatitude;
    value = 0;
    shift = 0;
  }
  return readingLatitude && shift === 0 ? coordinates : [];
}

export function getLegGeometry(leg) {
  return {
    geometry: decodeGeometry(leg.legGeometry),
    stops: [leg.from, ...(leg.intermediateStops ?? []), leg.to]
      .filter(
        (stop) => Number.isFinite(stop?.lat) && Number.isFinite(stop?.lon),
      )
      .map((stop) => [stop.lat, stop.lon]),
  };
}

function isNearPath(latitude, longitude, path, longitudeScale) {
  const radius = 200 / metresPerDegree;
  for (let index = 1; index < path.length; index += 1) {
    const [startLat, startLon] = path[index - 1];
    const [endLat, endLon] = path[index];
    const x = (startLon - longitude) * longitudeScale;
    const y = startLat - latitude;
    const dx = (endLon - startLon) * longitudeScale;
    const dy = endLat - startLat;
    const lengthSquared = dx * dx + dy * dy;
    const position = lengthSquared
      ? Math.max(0, Math.min(1, -(x * dx + y * dy) / lengthSquared))
      : 0;
    if (Math.hypot(x + position * dx, y + position * dy) <= radius) return true;
  }
  return false;
}

export function matchLegBorderPoints(leg, borderLocations) {
  const {
    mode,
    isRail,
    geometry,
    stops,
    countryPair,
    operator,
    namedBorderPoint,
  } = leg;
  if (!isRail && mode !== "FERRY") return [];

  return borderLocations.filter((point) => {
    const [longitude, latitude] = point.coordinates;
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return false;
    const longitudeScale = Math.cos((latitude * Math.PI) / 180);
    const nearStop = () =>
      stops.some(
        ([stopLat, stopLon]) =>
          Math.hypot(
            stopLat - latitude,
            (stopLon - longitude) * longitudeScale,
          ) <=
          500 / metresPerDegree,
      );

    if (point.type === "ferry") return mode === "FERRY" && nearStop();
    if (!isRail) return false;

    if (point.type === "station") {
      const matchesBorder = point.countryPair
        ? point.countryPair === countryPair
        : point.operators.includes(operator);
      if (!countryPair || !matchesBorder) return false;
      if (nearStop()) return true;
    }
    if (isNearPath(latitude, longitude, geometry, longitudeScale)) return true;

    return (
      point.type === "border" &&
      geometry.length < 2 &&
      point.countryPair === countryPair &&
      point.name === namedBorderPoint
    );
  });
}
