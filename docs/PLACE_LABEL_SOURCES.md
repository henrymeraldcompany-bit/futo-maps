# FUTO MAPS place-label research register

## How labels are used

Names are catalogued for search and discovery. A name appearing in a published campus map does **not** establish a modern coordinate, building footprint, entrance, or current operating status. Entries added from research maps therefore remain `needs-verification` with no coordinates until they can be matched to an authoritative geospatial feature or field survey.

Map labels that already exist in the OpenMapTiles data are rendered from the map provider's source data. FUTO's own mapped-point overlay is shown only for locations with explicit OpenStreetMap-backed coordinates. Buildings and points of interest are styled in both themes; the building fill and outline use the same light-theme colors in Light and Dark modes.

## Primary source: FUTO updated master plan (2024)

The African Development Bank Environmental and Social Impact Assessment for the Energizing Education Programme Phase III, dated February 2024, reproduces the **UPDATED FUTO MASTER PLAN** and a 90-entry numbered legend. The legend names academic buildings, offices, banks, health facilities, lecture theatres, hostels, worship spaces and service points.

Source: https://www.afdb.org/sites/default/files/environmental_and_social_impact_assessment_futo_nep_p-ng-f00-020.pdf (page 58 of report; PDF page containing the numbered legend).

The schematic shows the Otamiri River, campus road network, building footprints and numbered map features. Some individual building labels are too small to transcribe reliably; they have not been guessed.

## Published campus maps and research sources

1. **Eke, B.C. and Emelue, H.U. (2020)**, “Measurement of background ionizing radiation in the Federal University of Technology Owerri, Nigeria using calibrated digital Geiger counter.” Figure 1 labels Front Gate, FUTO Bus Park, FUTO Water Processing Building, Senate Building, CEP International Conference Centre, Convocation Ground, Otamiri River, FUTO Back Gate, TETFUND 1000-Capacity Lecture Hall, FUTO Consult, Asiabaka's Square, Optometry Department, SOES, Entrepreneurship Building, Biochemistry, SAAT, SEET Roundabout, Computer Science, ICT Building, Guest House, Petroleum Engineering, Bike Stand, SMAT, Pilot Library, SLT Department, Workshop III and Old Registry.  
   Source: https://pdfs.semanticscholar.org/8fc6/bbbada2195fbbcbac8f9345edf5b25ce786a.pdf
2. **Duruanyim et al. (2025)**, FUTO campus map, Figure 1. Labels include Main Gate, Baptist Church, Senate Building, Diamond Mini, Optometry Department, FUTO Mini Market, St. Thomas Catholic Church, Anglican Chapel of Light, All Saints Chapel, FUTO Bus Park, FUTO ICT Building, Department of Agricultural Extension, SMAT Complex, CARE FUTO, NASU Building, FUTO Secondary School and nearby town labels.  
   Source: https://journals.unizik.edu.ng/index.php/afnrj/article/download/5906/4903/13397
3. **ACE-FUELS FUTO ESMP (2019)**, Figure 2. Schematic map with latitude/longitude ticks, building footprints, major/minor roads and the river. The small individual footprint labels are not all legible at the available resolution.  
   Source: https://acefuels-futo.org/wp-content/uploads/2024/03/ACE-FUELS-FUTO-ESMP-2019-v2.pdf

## Google Maps and external map-data policy

Google Maps can be used by a human reviewer as a visual cross-check for names and current public listings, but its proprietary map labels, tiles, or coordinates are not copied into this project. FUTO MAPS uses its declared map-tile and OpenStreetMap-derived data sources. The source attribution shown in the app remains visible.

## Verification status

- The OSM-mapped campus-point list is still explicitly tagged `OSM_MAPPED_NOT_FIELD_VERIFIED`.
- Research-derived additions have no coordinates and are not drawn as markers until a coordinate source can be verified.
- The campus schematic is not treated as a field-surveyed pedestrian routing graph.
- Exact building entrances, paths and road connections require approved GIS/CAD data or on-campus verification.


## Additional FUTO locations and venue cross-checks (2025–2026)

The searchable catalogue also includes facility and venue names from FUTO's own notices and events pages. These are names and room/venue references, not claims that a separate building footprint or entrance has been surveyed.

- FUTO's current events listing names the Forestry and Wildlife Technology (FWT) Hall, Convocation Arena, Prof. C.O.E. Onwuliri Conference Hall, SMAT Auditorium, CYB Auditorium, FWT Auditorium, ACE-FUELS Multipurpose Hall and FUTOWA Event Hall. Source: https://futo.edu.ng/all-events
- FUTO's 2024/2025 registration notice locates the Admissions Unit and SOBS Hall on the first floor of the Old SEET Head Building, and directs students to the University Bookshop. Source: https://resources.futo.edu.ng/news/screening-and-registration-for-2024-2025-freshmen-commences/
- FUTO's history page confirms the Otamiri River traverses the university site. Source: https://futo.edu.ng/history
- FUTO's official schools directory is used to cross-check current school and department names. Source: https://futo.edu.ng/schools

## Provisional third-party GPS points

Four additional campus points have coordinates explicitly published by an independent public place directory. They are saved as `THIRD_PARTY_MAPPED_NOT_FIELD_VERIFIED`, with source URLs in the feature records. The directory coordinates are not treated as surveyed building centroids or door locations:

1. SOPS Theatre — 5.38247 N, 6.99506 E. Source: https://nigeria.worldplaces.me/view-place/74161848-sops-theatre-futo.html
2. SOS Building — 5.38213 N, 6.99592 E. Source: https://nigeria.worldplaces.me/view-place/83010501-sos-building-futo.html
3. Information Technology Department — 5.39358 N, 7.00068 E. Source: https://nigeria.worldplaces.me/view-place/28475496-information-technology-department-futo.html
4. Department of Biomedical Engineering — 5.39518 N, 7.00157 E. Source: https://nigeria.worldplaces.me/view-place/59189843-department-of-biomedical-engineering-futo.html

These four positions remain provisional and must be field-checked before turn-by-turn navigation. Nearby-place distances on third-party directory pages are not converted into inferred coordinates.

Google Maps place-search results were reviewed as a discovery cross-check for names and public listings. No Google Maps coordinates, tiles, proprietary map labels, Street View images or Google place database were copied into the MapLibre map. Only independently documented feature names and coordinates are catalogued.
