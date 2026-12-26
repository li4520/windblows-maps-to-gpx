import { getPopupStateFromTab } from "./google-maps-basic-handoff.mjs";

const stateTitle = document.getElementById("stateTitle");
const stateDetail = document.getElementById("stateDetail");
const openButton = document.getElementById("openButton");

let activeGoogleMapsUrl = "";
let activeGoogleMapsTabId = null;
let activePrimaryAction = null;
let actionRunning = false;

function renderState(state) {
  stateTitle.textContent = state.title;
  stateDetail.textContent = state.detail;

  if (state.googleMapsUrl) {
    activeGoogleMapsUrl = state.googleMapsUrl;
  }

  if (typeof state.tabId === "number") {
    activeGoogleMapsTabId = state.tabId;
  }

  activePrimaryAction = state.primaryAction ?? null;
  openButton.disabled = state.primaryDisabled ?? !activePrimaryAction;
  openButton.textContent = state.primaryLabel ?? "Open WindBlows";

  if (!state.googleMapsUrl && state.kind !== "error") {
    activeGoogleMapsUrl = "";
    activeGoogleMapsTabId = null;
  }
}

async function loadActiveTabState() {
  renderState({
    kind: "loading",
    title: "Checking this tab...",
    detail: "Looking for a supported Google Maps directions route.",
    primaryDisabled: true
  });

  const [activeTab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });
  const tabId = typeof activeTab?.id === "number" ? activeTab.id : null;
  const state = getPopupStateFromTab(activeTab);

  if (state.kind !== "ready") {
    renderState({
      ...state,
      tabId,
      primaryDisabled: true
    });
    return;
  }

  renderState({
    ...state,
    tabId,
    title: "Route detected",
    detail: "Open WindBlows to convert this route. Add stops in Google Maps for roads or turns that must stay in the final GPX.",
    primaryAction: "open",
    primaryLabel: "Open WindBlows"
  });
}

async function runPopupAction(action) {
  if (actionRunning) {
    return;
  }

  actionRunning = true;
  try {
    await action();
  } finally {
    actionRunning = false;
  }
}

async function openWindBlows() {
  await loadActiveTabState();

  if (!activeGoogleMapsUrl || activePrimaryAction !== "open") {
    return;
  }

  renderState({
    kind: "opening",
    title: "Opening WindBlows...",
    detail: "Creating a new tab with your current Google Maps route URL.",
    googleMapsUrl: activeGoogleMapsUrl,
    tabId: activeGoogleMapsTabId,
    primaryDisabled: true
  });

  try {
    const response = await chrome.runtime.sendMessage({
      type: "windblows.openPrefilledRoute",
      googleMapsUrl: activeGoogleMapsUrl,
      tabId: activeGoogleMapsTabId
    });

    if (!response?.ok) {
      throw new Error(response?.error || "WindBlows could not be opened from the popup.");
    }

    renderState({
      kind: "success",
      title: "WindBlows is open",
      detail: "Review the prefilled route on WindBlows, then click Convert to GPX there.",
      googleMapsUrl: activeGoogleMapsUrl,
      tabId: activeGoogleMapsTabId
    });
  } catch (error) {
    renderState({
      kind: "error",
      title: "Could not open WindBlows",
      detail: error instanceof Error ? error.message : "Please try again from a live Google Maps directions page.",
      googleMapsUrl: activeGoogleMapsUrl,
      tabId: activeGoogleMapsTabId
    });
  }
}

openButton.addEventListener("click", () => {
  void runPopupAction(openWindBlows);
});

loadActiveTabState().catch((error) => {
  renderState({
    kind: "error",
    title: "Popup error",
    detail: error instanceof Error ? error.message : "Please try again.",
    primaryDisabled: true
  });
});
