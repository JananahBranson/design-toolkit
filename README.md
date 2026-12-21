# Design Toolkit (iPhone home-screen app)

The HVAC and Plumbing Design Toolkits packaged as one installable web app that works offline.

## Install on iPhone
1. Open the site's address in **Safari**.
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Open it once while online so it is saved for offline use.

PDFs save through the iOS share sheet: choose **Save to Files**, Mail or AirDrop.
Inputs are stored on the device. The home-screen app keeps its own storage, separate from Safari.

## Updating
After changing any file, raise `VERSION` in `sw.js` so installed copies pick up the change.
