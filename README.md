# FUTO MAPS

**Explore Every Corner.** An independent campus discovery and navigation project for the Federal University of Technology, Owerri.

This is the first runnable application foundation, not yet a survey-accurate navigation service. Place pins, route distances and journey times are intentionally withheld until the underlying data is verified.

## Included
- Responsive React + Vite single-page application.
- MapLibre GL JS with the OpenFreeMap Liberty development style.
- Zoom, reset and browser GPS location marker.
- Directory seed for ten FUTO school groupings and their department names.
- Smart Search across schools, departments, buildings, landmarks, transport locations, facilities, services and aliases.
- Directions origin choices: current GPS, SEET Head Roundabout, searched FUTO place, or a point tapped on the map.
- Destination choices: searched FUTO place or a point tapped on the map.
- One-finger map panning; light/dark appearance with original FUTO green styling.
- High-contrast building footprints and outlines in both themes.
- Named building labels, POI labels, road labels and water/place labels wherever underlying vector-map data supplies those features.
- Dedicated labels for FUTO buildings with OpenStreetMap-derived coordinates; these appear as mapped, not field-survey verified.
- SEET Head Roundabout as the proposed primary orientation landmark.
- Directions interface with Smart Search and flexible endpoints; walking and campus transport choices are present while reliable routing awaits verified campus paths.
- PWA manifest, app-shell service worker and GitHub Pages deployment workflow.

## Run locally
Requires Node.js 22.12 or later.

    npm install
    npm run dev

Create a production build:

    npm run build
    npm run preview

## Data status
The directory includes named places transcribed from published FUTO campus map/master-plan references, but there are currently **0 verified campus place coordinates**. All such names remain subject to confirmation against current campus signage and records. The map camera is approximate. The official campus boundary, SEET Head Roundabout pin, building footprints, entrances, roads and walkways still need authoritative verification and field survey. Smart Search supports endpoint selection now, but turn-by-turn routing and travel-time estimates remain unavailable until verified coordinates and a connected campus path network exist. The map is not yet strictly clipped to the legal campus boundary. Map labels and building footprints depend on existing OpenStreetMap/OpenMapTiles coverage; gaps require FUTO survey and verification. Do not use this prototype to claim accurate navigation distances or travel times.

## Deployment
The workflow builds the dist directory and deploys it to GitHub Pages on pushes to main. In repository Settings, ensure Pages is configured to use **GitHub Actions**.

Expected URL: https://henrymeraldcompany-bit.github.io/futo-maps/

See docs/ROADMAP.md and docs/DATA_POLICY.md. FUTO MAPS must use independently collected or appropriately licensed data and imagery. GPS is requested only after a user action and is not uploaded by this prototype.
