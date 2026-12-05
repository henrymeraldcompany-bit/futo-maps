const groups = [
  { name:"School of Agriculture and Agricultural Technology", code:"SAAT", departments:["Agribusiness","Agricultural Economics","Agricultural Extension","Animal Science and Technology","Crop Science and Technology","Soil Science and Technology","Fisheries and Aquaculture Technology","Forestry and Wildlife Technology"] },
  { name:"School of Engineering and Engineering Technology", code:"SEET", departments:["Agricultural and Biosystem Engineering","Biomedical Engineering","Chemical Engineering","Civil Engineering","Food Science and Technology","Materials and Metallurgical Engineering","Mechanical Engineering","Petroleum Engineering","Polymer and Textile Engineering"] },
  { name:"School of Electrical Systems and Engineering Technology", code:"SESET", departments:["Computer Engineering","Electrical Power Systems Engineering","Electronics Engineering","Mechatronics Engineering","Telecommunications Engineering"] },
  { name:"School of Basic Medical Sciences", code:"SBMS", departments:["Human Anatomy","Human Physiology"] },
  { name:"School of Information and Communication Technology", code:"SICT", departments:["Computer Science","Cyber Security","Information Technology","Software Engineering"] },
  { name:"School of Logistics and Innovation Technology", code:"SLIT", departments:["Entrepreneurship Studies and Innovation","Finance and Innovation Technology","Logistics and Transport Technology","Maritime Science and Technology","Project Management Technology","Supply Chain Management"] },
  { name:"School of Biological Sciences", code:"SOBS", departments:["Biochemistry","Biological Science","Biotechnology","Forensic Science","Microbiology"], aliases:["Biology"] },
  { name:"School of Environmental Sciences", code:"SOES", departments:["Architecture","Building Technology","Environmental Management","Estate Management and Valuation","Quantity Surveying","Surveying and Geoinformatics","Urban and Regional Planning"], aliases:["Estate Management and Evaluation"] },
  { name:"School of Physical Sciences", code:"SOPS", departments:["Chemistry","Geology","Mathematics","Physics","Science Laboratory Technology","Statistics"] },
  { name:"School of Health Technology", code:"SOHT", departments:["Dental Technology","Environmental Health Science","Optometry","Prosthetics and Orthotics","Public Health Technology","Radiography"] }
];

function slug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const schools = groups.map((group) => ({
  id:"school-" + group.code.toLowerCase(),
  name:group.name,
  shortName:group.code,
  kind:"School",
  aliases:[group.code].concat(group.aliases || []),
  description:"Academic school at FUTO. Exact building position and entrance need field verification.",
  status:"catalogue-only",
  coordinates:null
}));

const departments = groups.flatMap((group) => group.departments.map((name) => ({
  id:"dept-" + slug(name),
  name,
  kind:"Department",
  school:group.code,
  aliases:[],
  description:"Listed under " + group.code + ". Exact building, entrance and map position need verification.",
  status:"catalogue-only",
  coordinates:null
})));

const extras = [
  {id:"futo-main-gate",name:"FUTO Main Gate",kind:"Landmark",aliases:["Main Gate","Front Gate","Ihiagwa Gate"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"senate-building",name:"Senate Building",kind:"Building",aliases:["FUTO Senate Building","Senate"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"chancellors-conference-centre",name:"Chancellor's Conference Centre",kind:"Facility",aliases:["Chancellor Conference Center"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"convocation-ground",name:"Convocation Ground",kind:"Landmark",aliases:["Convocation Square","Convocation Arena"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"futo-water",name:"FUTO Water",kind:"Facility",aliases:["FUTO Water Processing Building","Water Processing Building"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"access-bank",name:"Access Bank",kind:"Service",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"ecobank",name:"Ecobank",kind:"Service",aliases:["Eco Bank"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"futo-bus-park",name:"FUTO Bus Park",kind:"Transport",aliases:["Bus Park","Campus Bus Park"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"futo-mini-market",name:"FUTO Mini Market",kind:"Shop",aliases:["Mini Market","Campus Market"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"diamond-mini",name:"Diamond Mini",kind:"Shop",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"optometry-dept-building",name:"Optometry Department Building",kind:"Building",aliases:["Department of Optometry","Optometry"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"short-lecture-theatre",name:"Short Lecture Theatre",kind:"Lecture hall",aliases:["Short Lecture Theater"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"maritime-building",name:"Maritime Building",kind:"Building",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"pharmacy-building",name:"Pharmacy Building",kind:"Building",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"gst-building",name:"GST Building",kind:"Building",aliases:["General Studies Building"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"gst-old-building",name:"Old GST Building",kind:"Building",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"architecture-laboratory",name:"Architecture Laboratorium",kind:"Building",aliases:["Architecture Laboratory"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"instrumentation-building",name:"Instrumentation Building",kind:"Building",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"slt-head-building",name:"SLT Head Building",kind:"Building",aliases:["Science Laboratory Technology Head Building"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"sports-building",name:"Sports Building",kind:"Facility",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"futo-press",name:"FUTO Press",kind:"Service",aliases:["University Press"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"physics-central-lab",name:"Physics Central Laboratory",kind:"Building",aliases:["Physics Central Lab"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"plant-science-building",name:"Plant Science Building",kind:"Building",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"physiology-building",name:"Physiology Departmental Building",kind:"Building",aliases:["Physiology Department"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"student-affairs-unit",name:"Student Affairs Unit",kind:"Service",aliases:["Student Affairs"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"maternity-building",name:"Maternity Building",kind:"Facility",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"microfinance-bank",name:"Micro Finance Bank",kind:"Service",aliases:["Microfinance Bank"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"workshops-2-3",name:"Workshops 2 and 3",kind:"Building",aliases:["Workshop 2","Workshop 3"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"scan-unit",name:"SCAN Unit",kind:"Service",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"food-cooperative-block",name:"Food Cooperative Block",kind:"Facility",aliases:["Food Co-operative Block"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"sbms-building",name:"School of Basic Medical Sciences Building",kind:"Building",aliases:["SBMS Building"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"estate-and-works",name:"Estate and Works",kind:"Service",aliases:["Estate & Works"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"institute-foundation-studies",name:"Institute of Foundation Studies",kind:"Academic unit",aliases:["IFS"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"new-ict-block",name:"New ICT Block",kind:"Building",aliases:["ICT Block"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"seet-complex",name:"SEET Complex (Jonathan Building)",kind:"Building",aliases:["Jonathan Building","SEET Building","Goodluck Ebele Jonathan Engineering Complex"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"fst-building",name:"Food Science and Technology Building",kind:"Building",aliases:["FST Building"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"futo-guest-house",name:"FUTO Guest House",kind:"Facility",aliases:["Guest House"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"child-development-centre",name:"Child Development Centre",kind:"Facility",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"guild-building",name:"Guild Building",kind:"Facility",aliases:["Student Union Building"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"sports-extension",name:"Sports Extension",kind:"Facility",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"sos-building",name:"SOS Building",kind:"Building",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"staff-quarters",name:"Staff Quarters",kind:"Residential",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"postgraduate-school",name:"Postgraduate School",kind:"Academic unit",aliases:["Post Graduate School"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"administrative-building",name:"Administrative Building",kind:"Building",aliases:["Admin Building","ADMIN"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"old-ict-building",name:"Old ICT Building",kind:"Building",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"lecture-theatre-500",name:"500-Capacity Lecture Theatre",kind:"Lecture hall",aliases:["500 Cap Lecture Theatre","NLT (500cap)","NLT","New Lecture Theatre","New Lecture Theater"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"hall-of-mercy",name:"Hall of Mercy",kind:"Lecture hall",aliases:["Hall of Mercy Lecture Theatre"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"pm-lecture-theatre",name:"P.M. Lecture Theatre",kind:"Lecture hall",aliases:["PM Lecture Theatre"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"hall-of-excellence",name:"Hall of Excellence",kind:"Lecture hall",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"futo-connect",name:"FUTO Connect",kind:"Service",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"health-services",name:"Department of Health Services",kind:"Service",aliases:["Health Services"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"catholic-church",name:"Catholic Church",kind:"Place of worship",aliases:["St. Thomas Catholic Church","St Thomas Catholic Church","St. Thomas Aquinas Chaplaincy FUTO","St Thomas Aquinas Catholic Chaplaincy"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"anglican-church-outpost",name:"Anglican Church Outpost",kind:"Place of worship",aliases:["Anglican Church","Anglican Church of Light"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"all-saints-chapel",name:"All Saints Chapel",kind:"Place of worship",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"hospital-complex",name:"FUTO Hospital Complex",kind:"Health facility",aliases:["Hospital A","Hospital B","Hospital C","Hospital D","Hospital E","Hospital F"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"teaching-hostels",name:"Teaching Hostels",kind:"Residential",aliases:["Teaching Hostel"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"ndic-hostel",name:"NDIC Hostel",kind:"Residential",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"futo-quarters",name:"FUTO Quarters",kind:"Residential",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"bukateria",name:"Bukateria",kind:"Food",aliases:["Cafeteria"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"nasu-building",name:"NASU Building",kind:"Facility",aliases:["Elvis Buka NASU Building","Elvis Buka NASSU Building"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"baptist-church",name:"Baptist Church",kind:"Place of worship",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"seet-roundabout",name:"SEET Roundabout",kind:"Landmark",aliases:["SEET Head Roundabout","Engineering Roundabout"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"bike-stand",name:"Bike Stand",kind:"Transport",aliases:[],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"pilot-library",name:"Pilot Library",kind:"Building",aliases:["Pilot Plant Library"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"smat-complex",name:"SMAT Complex",kind:"Building",aliases:["School of Management Technology Complex","SMAT Building"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"agricultural-extension",name:"Department of Agricultural Extension",kind:"Building",aliases:["Agric. Extension Department"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"care-futo",name:"CARE FUTO",kind:"Facility",aliases:["CARE FUTO Study Site"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"futo-back-gate",name:"FUTO Back Gate",kind:"Landmark",aliases:["Back Gate"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"eziobodo-entrance",name:"Eziobodo Entrance",kind:"Landmark",aliases:["Eziobodo Gate"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"obinze-entrance",name:"Obinze Entrance",kind:"Landmark",aliases:["Obinze Gate"],description:"Listed in a published FUTO campus map or master-plan reference. Current name, operating status, exact position and entrance need field verification.",status:"needs-verification",coordinates:null},
  {id:"landmark-seet-head-roundabout",name:"SEET Head Roundabout",kind:"Landmark",aliases:["SEET roundabout","SEET head","main navigation hub"],description:"Proposed primary orientation landmark. Its exact pin and connecting paths must be surveyed before directions are published.",status:"needs-survey",coordinates:null},
  {id:"college-medicine",name:"College of Medicine",kind:"Academic unit",aliases:["Medicine and Surgery","MBBS"],description:"Academic unit. Exact map position requires verification.",status:"catalogue-only",coordinates:null},
  {id:"cespess",name:"Centre for Space, Science and Engineering Studies (CE-sPESS)",kind:"Academic unit",aliases:["CE-sPESS"],description:"Academic unit. Confirm current programmes and facility details with FUTO.",status:"catalogue-only",coordinates:null},
  {id:"ies",name:"Institute of Erosion Studies",kind:"Institute",aliases:["IES"],description:"Institute. Exact building pin requires verification.",status:"catalogue-only",coordinates:null},
  {id:"ace-fuels",name:"African Centre of Excellence in Future Energies and Electrochemical Systems",kind:"Research centre",aliases:["ACE-FUELS"],description:"Research centre. Exact facility location requires verification.",status:"catalogue-only",coordinates:null},
  {id:"wogds",name:"Institute for Women, Gender and Development Studies",kind:"Institute",aliases:["WoGDS"],description:"Institute. Exact facility location requires verification.",status:"catalogue-only",coordinates:null},
  {id:"pprc",name:"Public Procurement Research Centre",kind:"Research centre",aliases:["PPRC"],description:"Research centre. Exact facility location requires verification.",status:"catalogue-only",coordinates:null}
];

const mappedCampusPlaces = [
  {id:"administrative-building",name:"Administrative Building",kind:"Building",aliases:["ADMIN","Admin Building"],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99147,5.38443],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197261872",coordinateLicense:"ODbL"},
  {id:"dept-architecture",name:"Architecture",kind:"Department",school:"SOES",aliases:["Department of Architecture"],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99121,5.38428],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"node/11109037934",coordinateLicense:"ODbL"},
  {id:"dept-biochemistry",name:"Biochemistry",kind:"Department",school:"SOBS",aliases:["Biochemistry Department"],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99229,5.38336],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197264116",coordinateLicense:"ODbL"},
  {id:"gst-building",name:"GST Building",kind:"Building",aliases:["General Studies Building"],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99177,5.38587],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197265487",coordinateLicense:"ODbL"},
  {id:"saat-building",name:"SAAT Building",kind:"Building",aliases:["SAAT Faculty Building"],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99342,5.38405],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197264691",coordinateLicense:"ODbL"},
  {id:"saat-faculty",name:"SAAT Faculty",kind:"Academic building",aliases:[],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99375,5.38362],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197264690",coordinateLicense:"ODbL"},
  {id:"soes-auditorium",name:"SOES Auditorium",kind:"Building",aliases:[],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99079,5.38404],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197264110",coordinateLicense:"ODbL"},
  {id:"studio-2",name:"Studio 2",kind:"Building",aliases:[],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99105,5.38447],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197264109",coordinateLicense:"ODbL"},
  {id:"studio-4",name:"Studio 4",kind:"Building",aliases:[],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99145,5.38402],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197264108",coordinateLicense:"ODbL"},
  {id:"soes-surveying-department",name:"SOES Surveying Department",kind:"Building",aliases:["Surveying Department"],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99304,5.38522],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197264111",coordinateLicense:"ODbL"},
  {id:"soes-faculty-building",name:"SOES Faculty Building",kind:"Building",aliases:[],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99365,5.38512],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197264112",coordinateLicense:"ODbL"},
  {id:"soes-lecture-theatre",name:"SOES Lecture Theatre",kind:"Lecture hall",aliases:["SOES Lecture Theater"],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99397,5.38535],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197264113",coordinateLicense:"ODbL"},
  {id:"soes-faculty",name:"SOES Faculty",kind:"Academic unit",aliases:[],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99334,5.38504],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"node/11109037935",coordinateLicense:"ODbL"},
  {id:"entrepreneurship-building",name:"Entrepreneurship Studies Building",kind:"Building",aliases:["Entrepreneurial Studies Building"],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99021,5.38384],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197264106",coordinateLicense:"ODbL"},
  {id:"soes-extension",name:"SOES Extension",kind:"Building",aliases:[],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99197,5.38382],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197264107",coordinateLicense:"ODbL"},
  {id:"architecture-studio-5",name:"Architecture Studio 5",kind:"Building",aliases:["Studio 5"],description:"OpenStreetMap-mapped FUTO feature. Its point and current use have not yet been field-survey verified.",status:"osm-mapped",coordinates:[6.99048,5.38298],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197264104",coordinateLicense:"ODbL"},
  {id:"department-building-osm",name:"DEPARTMENT",kind:"Building",aliases:["Department Building","Unnamed Department Block"],description:"This generic name is the exact OpenStreetMap label for a mapped university-building feature; its specific department identity has not been confirmed.",status:"osm-mapped",coordinates:[6.9927,5.38335],coordinateStatus:"OSM_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"way/1197264689",coordinateLicense:"ODbL"},
  {id:"hall-of-excellence",name:"SOPS Theatre",kind:"Lecture hall",aliases:["Hall of Excellence","Sops Theatre Futo","School of Physical Sciences Theatre"],description:"Third-party GPS listing position. This pin is provisional and has not been checked by a FUTO field survey.",status:"third-party-mapped",coordinates:[6.99506,5.38247],coordinateStatus:"THIRD_PARTY_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"WorldPlaces GPS listing",coordinateSourceUrl:"https://nigeria.worldplaces.me/view-place/74161848-sops-theatre-futo.html"},
  {id:"sos-building",name:"SOS Building",kind:"Building",aliases:["SOS Building Futo"],description:"Third-party GPS listing position. This pin is provisional and has not been checked by a FUTO field survey.",status:"third-party-mapped",coordinates:[6.99592,5.38213],coordinateStatus:"THIRD_PARTY_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"WorldPlaces GPS listing",coordinateSourceUrl:"https://nigeria.worldplaces.me/view-place/83010501-sos-building-futo.html"},
  {id:"dept-information-technology",name:"Information Technology",kind:"Department",school:"SICT",aliases:["Information Technology Department, FUTO","ICT Department"],description:"Third-party GPS listing position. This pin is provisional and has not been checked by a FUTO field survey.",status:"third-party-mapped",coordinates:[7.00068,5.39358],coordinateStatus:"THIRD_PARTY_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"WorldPlaces GPS listing",coordinateSourceUrl:"https://nigeria.worldplaces.me/view-place/28475496-information-technology-department-futo.html"},
  {id:"dept-biomedical-engineering",name:"Biomedical Engineering",kind:"Department",school:"SEET",aliases:["Department of Biomedical Engineering FUTO"],description:"Third-party GPS listing position. This pin is provisional and has not been checked by a FUTO field survey.",status:"third-party-mapped",coordinates:[7.00157,5.39518],coordinateStatus:"THIRD_PARTY_MAPPED_NOT_FIELD_VERIFIED",coordinateSource:"WorldPlaces GPS listing",coordinateSourceUrl:"https://nigeria.worldplaces.me/view-place/59189843-department-of-biomedical-engineering-futo.html"}

];

const researchLabelEntries = [
  {id:"dental-technology-department",name:"Dental Technology Department",kind:"Department building",aliases:["Department of Dental Technology"],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"short-deans-building",name:"Short Dean's Building",kind:"Building",aliases:[],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"short-departmental-building",name:"Short Departmental Building",kind:"Building",aliases:[],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"short-lecture-hall",name:"Short Lecture Hall",kind:"Lecture hall",aliases:[],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"public-health-building",name:"Department of Public Health",kind:"Department building",aliases:["Public Health Building"],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"sos-office",name:"SOS Office",kind:"Office",aliases:[],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"slt-departmental-building",name:"SLT Departmental Building",kind:"Building",aliases:["Science Laboratory Technology Departmental Building"],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"slt-building",name:"SLT Building",kind:"Building",aliases:["Science Laboratory Technology Building"],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"slat-deans-office",name:"SLAT Dean's Office",kind:"Office",aliases:[],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"slat-departmental-building",name:"SLAT Departmental Building",kind:"Building",aliases:[],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"computer-science-laboratory",name:"Computer Science Laboratory",kind:"Laboratory",aliases:["Computer Science Lab"],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"lecture-halls",name:"Lecture Halls",kind:"Lecture hall",aliases:["FUTO Lecture Halls"],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"instrumentation-block",name:"Instrumentation Block",kind:"Building",aliases:["Instrumentation Block Offices"],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"engineering-education-building",name:"Engineering Building Education",kind:"Academic building",aliases:["Engineering Education Building"],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"soes-sos-departmental-building",name:"SOES/SOS Departmental Building",kind:"Building",aliases:[],sourceReference:"FUTO_UPDATED_MASTER_PLAN"},
  {id:"cep-international-conference-centre",name:"CEP International Conference Centre",kind:"Conference facility",aliases:["CEP Intl Conference Centre","CEP Conference Centre"],sourceReference:"EKE_EMELUE_2020_MAP"},
  {id:"tetfund-1000-capacity-lecture-hall",name:"TETFUND 1000-Capacity Lecture Hall",kind:"Lecture hall",aliases:["TETFUND 1000 Cap. Lecture Hall","TETFUND 1000 Capacity Lecture Hall"],sourceReference:"EKE_EMELUE_2020_MAP"},
  {id:"futo-consult",name:"FUTO Consult",kind:"Service",aliases:["FUTO Consultancy"],sourceReference:"EKE_EMELUE_2020_MAP"},
  {id:"asiabakas-square",name:"Asiabaka's Square",kind:"Landmark",aliases:["Asiabaka Square","Asiaba's Square"],sourceReference:"EKE_EMELUE_2020_MAP"},
  {id:"futo-secondary-school",name:"FUTO Secondary School",kind:"School",aliases:["Federal Government Secondary School FUTO"],sourceReference:"DURUANYIM_2025_MAP"},
  {id:"futo-staff-school",name:"FUTO Staff School",kind:"School",aliases:["FUTO Staff Primary School"],sourceReference:"PUBLISHED_FUTO_CAMPUS_MAP"},
  {id:"st-thomas-catholic-church",name:"St. Thomas Catholic Church",kind:"Church",aliases:["Saint Thomas Catholic Church"],sourceReference:"PUBLISHED_FUTO_CAMPUS_MAP"},
  {id:"anglican-chapel-of-light",name:"Anglican Chapel of Light",kind:"Church",aliases:["Anglican Church of Light"],sourceReference:"PUBLISHED_FUTO_CAMPUS_MAP"},
  {id:"care-futo",name:"CARE FUTO",kind:"Research centre",aliases:["Centre for Agricultural Research and Extension"],sourceReference:"PUBLISHED_FUTO_CAMPUS_MAP"},
  {id:"smat-complex",name:"SMAT Complex",kind:"Academic complex",aliases:["SMAT Building"],sourceReference:"PUBLISHED_FUTO_CAMPUS_MAP"},
  {id:"pilot-library",name:"Pilot Library",kind:"Library",aliases:["Pilot Plant Library"],sourceReference:"EKE_EMELUE_2020_MAP"},
  {id:"bike-stand",name:"Bike Stand",kind:"Transport",aliases:["Motorcycle Stand"],sourceReference:"EKE_EMELUE_2020_MAP"},
  {id:"workshop-iii",name:"Workshop III",kind:"Workshop",aliases:["Workshop 3","Workshop Three"],sourceReference:"EKE_EMELUE_2020_MAP"},
  {id:"old-registry",name:"Old Registry",kind:"Office",aliases:["FUTO Old Registry"],sourceReference:"EKE_EMELUE_2020_MAP"},
  {id:"futo-ict-building",name:"FUTO ICT Building",kind:"Academic building",aliases:["ICT Building","Computer Centre"],sourceReference:"EKE_EMELUE_2020_MAP"},
  {id:"elvis-buka-nasu-building",name:"Elvis Buka NASU Building",kind:"Building",aliases:["Elvis Buka NASSU Building","NASU Building"],sourceReference:"DURUANYIM_2025_MAP"},
  {id:"department-of-agricultural-extension-building",name:"Department of Agricultural Extension",kind:"Department building",aliases:["Agricultural Extension Building"],sourceReference:"DURUANYIM_2025_MAP"},
  {id:"saint-of-the-sea-church",name:"Saint of the Sea Church",kind:"Church",aliases:["St. of the Sea Church"],sourceReference:"REA_FUTO_INFRASTRUCTURE_MAP"},
  {id:"otamiri-river",name:"Otamiri River",kind:"Natural feature",aliases:["Otamiri"],sourceReference:"FUTO_HISTORY_AND_MASTER_PLAN"},
  {id:"nuclear-energy-building",name:"Nuclear Energy Building",kind:"Research facility",aliases:["Nuclear Energy Building FUTO"],sourceReference:"INDEPENDENT_CAMPUS_DIRECTORY"},
  {id:"sosc-building",name:"SOSC Building",kind:"Academic building",aliases:["SOSC","School of Sciences Complex"],sourceReference:"INDEPENDENT_CAMPUS_DIRECTORY"},
  {id:"sosc-extension-building",name:"SOSC Extension",kind:"Academic building",aliases:["SOSC Extension Ground Floor","SOSC Extension Building"],sourceReference:"INDEPENDENT_CAMPUS_DIRECTORY"},
  {id:"sobs-building",name:"SOBS Building",kind:"Academic building",aliases:["SOBS Building FUTO"],sourceReference:"INDEPENDENT_CAMPUS_DIRECTORY"},
  {id:"hostel-c-dorm",name:"Hostel C",kind:"Hostel",aliases:["Hostel C Dorm"],sourceReference:"INDEPENDENT_CAMPUS_DIRECTORY"},
  {id:"university-library",name:"University Library",kind:"Library",aliases:["FUTO Library","Central Library","E-Library"],sourceReference:"FUTO_OFFICIAL_HISTORY_AND_REGISTRATION"},
  {id:"university-bookshop",name:"University Bookshop",kind:"Shop",aliases:["FUTO Bookshop","University Book Shop"],sourceReference:"FUTO_OFFICIAL_REGISTRATION_NOTICE"},
  {id:"old-seet-head-building",name:"Old SEET Head Building",kind:"Academic building",aliases:["Old SEET Head"],sourceReference:"FUTO_OFFICIAL_REGISTRATION_NOTICE"},
  {id:"sobs-hall",name:"SOBS Hall",kind:"Lecture hall",aliases:["School of Biological Sciences Hall"],sourceReference:"FUTO_OFFICIAL_REGISTRATION_NOTICE"},
  {id:"admissions-unit",name:"Admissions Unit",kind:"Office",aliases:["Admission Unit","University Admissions Office"],sourceReference:"FUTO_OFFICIAL_REGISTRATION_NOTICE"},
  {id:"fwt-hall",name:"Forestry and Wildlife Technology Hall",kind:"Lecture hall",aliases:["FWT Hall"],sourceReference:"FUTO_OFFICIAL_EVENTS"},
  {id:"prof-onwuliri-conference-hall",name:"Prof. C.O.E. Onwuliri Conference Hall",kind:"Conference facility",aliases:["Prof. C.O. Onwuliri Conference Hall","Celestine Onwuliri Conference Centre"],sourceReference:"FUTO_OFFICIAL_EVENTS"},
  {id:"smat-auditorium",name:"SMAT Auditorium",kind:"Auditorium",aliases:["SMAT Hall"],sourceReference:"FUTO_OFFICIAL_EVENTS"},
  {id:"cyb-auditorium",name:"CYB Auditorium",kind:"Auditorium",aliases:["Cyber Security Auditorium"],sourceReference:"FUTO_OFFICIAL_EVENTS"},
  {id:"fwt-auditorium",name:"FWT Auditorium",kind:"Auditorium",aliases:[],sourceReference:"FUTO_OFFICIAL_EVENTS"},
  {id:"ace-fuels-multipurpose-hall",name:"ACE-FUELS Multipurpose Hall",kind:"Conference facility",aliases:["ACE-FUELS Multi-Purpose Hall"],sourceReference:"FUTO_OFFICIAL_EVENTS"},
  {id:"futowa-event-hall",name:"FUTOWA Event Hall",kind:"Event venue",aliases:["FUTO Women Association Event Hall"],sourceReference:"FUTO_OFFICIAL_EVENTS"}
].filter((place) => !extras.some((existing) => existing.id === place.id || (place.id === "elvis-buka-nasu-building" && existing.id === "nasu-building"))).map((place) => ({
  ...place,
  description:"This name appears in a FUTO institutional notice, current university events listing, or published campus map. Its precise map pin, entrance and current status still need verification.",
  status:"needs-verification",
  coordinates:null
}));

const baseCampusPlaces = extras.concat(researchLabelEntries, schools, departments);
const osmMappedById = new Map(mappedCampusPlaces.map((place) => [place.id, place]));
export const campusPlaces = baseCampusPlaces.map((place) => {
  const mapped = osmMappedById.get(place.id);
  return mapped ? {...place, ...mapped} : place;
}).concat(mappedCampusPlaces.filter((place) => !baseCampusPlaces.some((existing) => existing.id === place.id)));
export const campusSummary = {
  schoolCount:schools.length,
  departmentCount:departments.length,
  mappedCoordinateCount:campusPlaces.filter((place) => Array.isArray(place.coordinates) && ["OSM_MAPPED_NOT_FIELD_VERIFIED","THIRD_PARTY_MAPPED_NOT_FIELD_VERIFIED"].includes(place.coordinateStatus)).length,
  thirdPartyCoordinateCount:campusPlaces.filter((place) => Array.isArray(place.coordinates) && place.coordinateStatus === "THIRD_PARTY_MAPPED_NOT_FIELD_VERIFIED").length,
  verifiedCoordinateCount:campusPlaces.filter((place) => place.coordinateStatus === "FIELD_VERIFIED").length
};

function normalise(value) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

function scoreText(candidate, query) {
  if (!candidate) return 0;
  const text = normalise(candidate);
  if (text === query) return 120;
  if (text.startsWith(query)) return 90;
  if (text.includes(query)) return 65;
  const words = query.split(" ").filter(Boolean);
  const parts = text.split(" ");
  const matched = words.filter((word) => parts.some((part) => part.startsWith(word))).length;
  return words.length ? 35 * matched / words.length : 0;
}

export function searchCampusPlaces(rawQuery, filter = "All") {
  const query = normalise(rawQuery);
  if (!query) return [];
  return campusPlaces
    .filter((place) => filter === "All" || (filter === "Place" ? place.kind !== "School" && place.kind !== "Department" : place.kind === filter))
    .map((place) => {
      const scores = [scoreText(place.name, query), scoreText(place.shortName || "", query), scoreText(place.school || "", query)]
        .concat((place.aliases || []).map((alias) => scoreText(alias, query)));
      return Object.assign({}, place, {score:Math.max(...scores)});
    })
    .filter((place) => place.score >= 25)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, 12);
}

export const featuredDestinations = [
  campusPlaces.find((place) => place.id === "landmark-seet-head-roundabout"),
  ...schools.filter((school) => ["SEET", "SAAT", "SICT"].includes(school.shortName))
];
