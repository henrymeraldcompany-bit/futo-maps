# FUTO MAPS

**Explore Every Corner.** An independent campus discovery and navigation project for the Federal University of Technology, Owerri.

This is the first runnable application foundation, not yet a survey-accurate navigation service. Place pins, route distances and journey times are intentionally withheld until the underlying data is verified.

## Included
- Responsive React + Vite single-page application.
- MapLibre GL JS with the OpenFreeMap Liberty development style.
- Zoom, reset and browser GPS location marker.
- Directory seed for ten FUTO school groupings and their department names.
- Local search across schools, departments, acronyms and aliases.
- SEET Head Roundabout as the proposed primary orientation landmark.
- Directions interface with walk and motorcycle-passenger options awaiting route data.
- PWA manifest, app-shell service worker and GitHub Pages deployment workflow.

## Run locally
Requires Node.js 22.12 or later.

    npm install
    npm run dev

Create a production build:

    npm run build
    npm run preview

## Data status
There are currently **0 verified building coordinates**. The map camera is approximate. The official campus boundary, SEET Head Roundabout pin, building footprints, entrances, roads and walkways still need authoritative verification and field survey. The map is not yet strictly clipped to the legal campus boundary. Do not use this prototype to claim accurate navigation distances or travel times.

## Deployment
The workflow builds the dist directory and deploys it to GitHub Pages on pushes to main. In repository Settings, ensure Pages is configured to use **GitHub Actions**.

Expected URL: https://henrymeraldcompany-bit.github.io/futo-maps/

See docs/ROADMAP.md and docs/DATA_POLICY.md. FUTO MAPS must use independently collected or appropriately licensed data and imagery. GPS is requested only after a user action and is not uploaded by this prototype.
