const DIRECTIONS_PATH_PREFIX = "/maps/dir";
const HANDOFF_SOURCE = "chrome-extension";
const HANDOFF_SOURCE_PARAM = "source";
const GOOGLE_MAPS_URL_PARAM = "googleMapsUrl";
const MAX_URL_LENGTH = 4096;

export const DEFAULT_WINDBLOWS_TARGET = "https://windblows.cc/tools/maps-to-gpx.html";

function normalizeRawUrl(rawUrl) {
  if (typeof rawUrl !== "string") {
    return "";
  }

  return rawUrl.trim();
}

function isSupportedGoogleMapsHostname(hostname) {
  return /^(?:[a-z0-9-]+\.)*google\.[a-z.]+$/iu.test(hostname);
}

export function validateGoogleMapsDirectionsUrl(rawUrl) {
  const normalizedRawUrl = normalizeRawUrl(rawUrl);
  if (!normalizedRawUrl) {
    return {
      ok: false,
      reason: "Head to Google Maps and plan a route first."
    };
  }

  if (normalizedRawUrl.length > MAX_URL_LENGTH) {
    return {
      ok: false,
      reason: "This Google Maps route is longer than the popup supports."
    };
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(normalizedRawUrl);
  } catch {
    return {
      ok: false,
      reason: "This tab does not contain a valid Google Maps URL."
    };
  }

  if (!/^https?:$/.test(parsedUrl.protocol)) {
    return {
      ok: false,
      reason: "Google Maps must be open in a regular browser tab."
    };
  }

  if (!isSupportedGoogleMapsHostname(parsedUrl.hostname.toLowerCase())) {
    return {
      ok: false,
      reason: "Head to Google Maps and plan a route first."
    };
  }

  if (!parsedUrl.pathname.startsWith(DIRECTIONS_PATH_PREFIX)) {
    return {
      ok: false,
      reason: "Make sure you're viewing a directions route, not just a place or search result."
    };
  }

  return {
    ok: true,
    googleMapsUrl: parsedUrl.toString()
  };
}

export function getPopupStateFromTab(tab) {
  const validation = validateGoogleMapsDirectionsUrl(tab?.url ?? "");
  if (!validation.ok) {
    return {
      kind: "unsupported",
      title: "Route not found",
      detail: validation.reason
    };
  }

  return {
    kind: "ready",
    title: "Route detected",
    detail: "Your route is ready. Open WindBlows to convert it to a GPX file.",
    googleMapsUrl: validation.googleMapsUrl
  };
}

export function buildBasicWindBlowsHandoffUrl(
  googleMapsUrl,
  targetBaseUrl = DEFAULT_WINDBLOWS_TARGET
) {
  const validation = validateGoogleMapsDirectionsUrl(googleMapsUrl);
  if (!validation.ok) {
    throw new Error(validation.reason);
  }

  const targetUrl = new URL(targetBaseUrl);
  const hashParams = new URLSearchParams(targetUrl.hash.startsWith("#") ? targetUrl.hash.slice(1) : targetUrl.hash);
  hashParams.set(HANDOFF_SOURCE_PARAM, HANDOFF_SOURCE);
  hashParams.set(GOOGLE_MAPS_URL_PARAM, validation.googleMapsUrl);
  targetUrl.hash = hashParams.toString();
  return targetUrl.toString();
}
