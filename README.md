# WindBlows Maps to GPX

Open a Google Maps cycling route in [Maps to GPX](https://windblows.cc/tools/maps-to-gpx) without copying and pasting the link. Review the route in WindBlows, then download a GPX file for your bike computer or cycling app.

**[Download the extension ZIP](https://github.com/li4520/windblows-maps-to-gpx/releases/latest/download/windblows-maps-to-gpx.zip)** · [See the walkthrough](https://windblows.cc/tools/google-maps-export#walkthrough)

## Install in desktop Chrome

You'll need Chrome 120 or newer. This is a manual installation.

1. Download the ZIP above and extract it to a folder you'll keep.
2. Open `chrome://extensions` and switch on **Developer mode**.
3. Choose **Load unpacked** and select the folder containing `manifest.json`.
4. Open Chrome's **Extensions** menu and pin **Maps to GPX Exporter - WindBlows**.

If you prefer to skip installation, paste your full directions link into [Maps to GPX](https://windblows.cc/tools/maps-to-gpx).

## Export a route

1. In Google Maps, choose **Directions** and enter your start and destination. Add explicit stops for roads or bridges you need to ride.
2. While the directions tab is active, open the extension. Under **Route detected**, select **Open WindBlows**.
3. Review the prefilled link in the new tab, then select **Convert to GPX**. Check any warnings and preview the file before your ride.

The converter rebuilds the route from the link. It can take a different road between stops. If you see **Route not found**, open the full Google Maps directions page. A place, search result or short link won't work.

## Permissions and privacy

The only requested permission is `activeTab`. When you open the extension, it reads the active tab's URL to look for a directions link. Selecting **Open WindBlows** passes that link, which may include addresses or coordinates, to the converter in a new tab. The extension keeps no route history and has no analytics.

The website uses analytics. When you choose **Convert to GPX**, WindBlows processes the link on its server and may cache the generated file for five minutes by default.

[Extension privacy](https://windblows.cc/privacy-extension) · [Route conversion and caching](https://windblows.cc/privacy-web#maps-to-gpx-and-fit)

## Update or remove

Unpacked extensions need manual updates. Download the latest ZIP, extract it over the original files, then select **Reload** on the extension card at `chrome://extensions`. To uninstall, select **Remove** on that card.

[Get help](https://windblows.cc/support#card-chrome)
