/**
 * Builds an encoded external map search URL from a verified office address (FR-13).
 * Does not invent coordinates or alternate offices.
 */
export function buildDirectionsUrl(address) {
  if (!address || typeof address !== 'string' || address.trim().length === 0) {
    return null;
  }

  const encodedQuery = encodeURIComponent(address.trim());
  return `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
}
