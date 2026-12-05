# FUTO MAPS roadmap

## Phase 1 — application foundation
- [x] React + Vite application
- [x] Responsive mobile and desktop interface
- [x] MapLibre map canvas and zoom controls
- [x] FUTO school and department directory seed
- [x] Local search across names, acronyms and aliases
- [x] Device-only GPS location marker
- [x] PWA manifest and app-shell service worker
- [x] GitHub Pages build/deploy workflow
- [x] User-selectable light/dark appearance, saved per browser; original FUTO green retained
- [x] One-finger map panning on touch screens
- [x] Smart-search origin and destination selection across schools, departments and named FUTO places
- [x] Origin choices: current GPS location, SEET Head Roundabout, any searched place, or a point selected on the map
- [x] Destination choices: any searched FUTO place or a point selected on the map

## Phase 2 — verified FUTO geography
- [ ] Obtain authoritative campus boundary polygon and approval to use it
- [ ] Survey SEET Head Roundabout and all campus entrances
- [ ] Verify historical master-plan place names and current operating status with FUTO
- [x] Enhance building fill and outline contrast in dark and light map themes
- [x] Add building-name labels from named OpenMapTiles building features
- [x] Add dedicated map labels and markers for OSM-mapped FUTO buildings
- [x] Add a small set of source-linked third-party GPS points with a separate unverified status
- [x] Separate OSM-mapped location counts from field-verified pins
- [x] Restore high-contrast POI labels in dark mode
- [x] Improve road, place and water label contrast in dark mode
- [ ] Survey remaining FUTO building footprints, labels, doors, roads, paths and junctions
- [ ] Field-verify OSM-mapped FUTO names, building footprints and entrances
- [ ] Record source, licence, survey date, accuracy and reviewer per feature
- [ ] Enforce a strict campus geofence and clip map layers to campus boundary
- [ ] Prepare offline campus vector tiles

## Phase 3 — routing
- [ ] Georeference approved campus map plans and validate the campus boundary
- [ ] Build a routable pedestrian graph with accessibility and access restrictions
- [ ] Make SEET Head Roundabout a featured hub, not a mandatory route waypoint
- [ ] Support GPS, any campus destination, or the hub as origin
- [ ] Calculate walking distance and estimated time
- [ ] Add permitted motorcycle-passenger estimates only after transport and route verification
- [ ] Test routes with campus users and transport operators

## Phase 4 — imagery
- [ ] Obtain licensed high-resolution aerial imagery
- [ ] Draw original vector footprints from approved data and surveys
- [ ] Photograph buildings, entrances and landmarks
- [ ] Capture geotagged 360-degree campus panoramas

## Phase 5 — live services and scale
- [ ] Add visible, opt-in, time-limited live location sharing
- [ ] Add consent-based transport location updates
- [ ] Add moderated path closure and access reports
- [ ] Host tiles and APIs with CDN and production capacity planning
- [ ] Load-test concurrent traffic and complete security/privacy reviews

## Label coverage note
Map labels are rendered from the underlying OpenMapTiles/OpenStreetMap vector features wherever names and geometries exist. Search also includes facility names from the FUTO updated master-plan legend, FUTO institutional notices and events, and independently published campus maps/directories. The master-plan legend is a reference directory, not a georeferenced coordinate dataset; catalogue entries without source-backed coordinates are not shown as fabricated map pins. A small set of third-party GPS points is displayed with an explicit provisional status, separate from OSM and field-survey records.

## Accuracy rule
Never publish guessed coordinates, distances, route times, traffic or live vehicle positions. Keep a place unpinned until its location is verified.
