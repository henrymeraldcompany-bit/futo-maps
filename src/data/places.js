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
  {id:"landmark-seet-head-roundabout",name:"SEET Head Roundabout",kind:"Landmark",aliases:["SEET roundabout","SEET head","main navigation hub"],description:"Proposed primary orientation landmark. Its exact pin and connecting paths must be surveyed before directions are published.",status:"needs-survey",coordinates:null},
  {id:"college-medicine",name:"College of Medicine",kind:"Academic unit",aliases:["Medicine and Surgery","MBBS"],description:"Academic unit. Exact map position requires verification.",status:"catalogue-only",coordinates:null},
  {id:"cespess",name:"Centre for Space, Science and Engineering Studies (CE-sPESS)",kind:"Academic unit",aliases:["CE-sPESS"],description:"Academic unit. Confirm current programmes and facility details with FUTO.",status:"catalogue-only",coordinates:null},
  {id:"ies",name:"Institute of Erosion Studies",kind:"Institute",aliases:["IES"],description:"Institute. Exact building pin requires verification.",status:"catalogue-only",coordinates:null},
  {id:"ace-fuels",name:"African Centre of Excellence in Future Energies and Electrochemical Systems",kind:"Research centre",aliases:["ACE-FUELS"],description:"Research centre. Exact facility location requires verification.",status:"catalogue-only",coordinates:null},
  {id:"wogds",name:"Institute for Women, Gender and Development Studies",kind:"Institute",aliases:["WoGDS"],description:"Institute. Exact facility location requires verification.",status:"catalogue-only",coordinates:null},
  {id:"pprc",name:"Public Procurement Research Centre",kind:"Research centre",aliases:["PPRC"],description:"Research centre. Exact facility location requires verification.",status:"catalogue-only",coordinates:null}
];

export const campusPlaces = extras.concat(schools, departments);
export const campusSummary = {
  schoolCount:schools.length,
  departmentCount:departments.length,
  verifiedCoordinateCount:campusPlaces.filter((place) => Array.isArray(place.coordinates)).length
};

function normalise(value) {
  return value.toLowerCase().normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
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
    .filter((place) => filter === "All" || place.kind === filter)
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
