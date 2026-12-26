import { buildBasicWindBlowsHandoffUrl } from "./google-maps-basic-handoff.mjs";

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === "windblows.openPrefilledRoute") {
    (async () => {
      try {
        const handoffUrl = buildBasicWindBlowsHandoffUrl(message.googleMapsUrl);
        console.info("windblows_handoff_opened", {
          hashLength: new URL(handoffUrl).hash.length,
          targetKind: "production"
        });
        await chrome.tabs.create({ url: handoffUrl });
        sendResponse({ ok: true });
      } catch (error) {
        sendResponse({
          ok: false,
          error: error instanceof Error ? error.message : "WindBlows could not be opened."
        });
      }
    })();

    return true;
  }

  return undefined;
});
