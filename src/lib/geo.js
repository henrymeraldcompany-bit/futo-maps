export function haversineDistanceKm(a, b) {
  if (!a || !b) return null;
  const radians = (degrees) => degrees * Math.PI / 180;
  const radiusKm = 6371.0088;
  const deltaLat = radians(b.latitude - a.latitude);
  const deltaLon = radians(b.longitude - a.longitude);
  const lat1 = radians(a.latitude);
  const lat2 = radians(b.latitude);
  const value = Math.sin(deltaLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) ** 2;
  return 2 * radiusKm * Math.asin(Math.sqrt(value));
}

export function formatDistance(kilometres) {
  if (kilometres == null || !Number.isFinite(kilometres)) return "Not available";
  return kilometres < 1
    ? String(Math.round(kilometres * 1000)) + " m"
    : kilometres.toFixed(2) + " km";
}
