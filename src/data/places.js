const groups=[
{name:"School of Agriculture and Agricultural Technology",code:"SAAT",departments:["Agribusiness","Agricultural Economics","Agricultural Extension","Animal Science and Technology","Crop Science and Technology","Soil Science and Technology","Fisheries and Aquaculture Technology","Forestry and Wildlife Technology"]},
{name:"School of Engineering and Engineering Technology",code:"SEET",departments:["Agricultural and Biosystem Engineering","Biomedical Engineering","Chemical Engineering","Civil Engineering","Food Science and Technology","Materials and Metallurgical Engineering","Mechanical Engineering","Petroleum Engineering","Polymer and Textile Engineering"]},
{name:"School of Electrical Systems and Engineering Technology",code:"SESET",departments:["Computer Engineering","Electrical Power Systems Engineering","Electronics Engineering","Mechatronics Engineering","Telecommunications Engineering"]},
{name:"School of Basic Medical Sciences",code:"SBMS",departments:["Human Anatomy","Human Physiology"]},
{name:"School of Information and Communication Technology",code:"SICT",departments:["Computer Science","Cyber Security","Information Technology","Software Engineering"]},
{name:"School of Logistics and Innovation Technology",code:"SLIT",departments:["Entrepreneurship Studies and Innovation","Finance and Innovation Technology","Logistics and Transport Technology","Maritime Science and Technology","Project Management Technology","Supply Chain Management"]},
{name:"School of Biological Sciences",code:"SOBS",departments:["Biochemistry","Biological Science","Biotechnology","Forensic Science","Microbiology"],aliases:["Biology"]},
{name:"School of Environmental Sciences",code:"SOES",departments:["Architecture","Building Technology","Environmental Management","Estate Management and Valuation","Quantity Surveying","Surveying and Geoinformatics","Urban and Regional Planning"],aliases:["Estate Management and Evaluation"]},
{name:"School of Physical Sciences",code:"SOPS",departments:["Chemistry","Geology","Mathematics","Physics","Science Laboratory Technology","Statistics"]},
{name:"School of Health Technology",code:"SOHT",departments:["Dental Technology","Environmental Health Science","Optometry","Prosthetics and Orthotics","Public Health Technology","Radiography"]}
];
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const schools=groups.map(g=>({id:\`school-\${g.code.toLowerCase()}\`,name:g.name,shortName:g.code,kind:"School",aliases:[g.code,...(g.aliases||[])],description:"Academic school at FUTO. Exact building position and entrance need field verification.",status:"catalogue-only",coordinates:null}));
const departments=groups.flatMap(g=>g.departments.map(name=>({id:\`dept-\${slug(name)}\`,name,kind:"Department",school:g.code,aliases:[],description:\`Listed under \${g.code}. Exact building, entrance and map position need verification.\`,status:"catalogue-only",coordinates:null})));
const extras=[
{id:"landmark-seet-head-roundabout",name:"SEET Head Roundabout",kind:"Landmark",aliases:["SEET roundabout","SEET head","main navigation hub"],description:"Proposed primary orientation landmark. Its exact pin and connecting paths must be surveyed before directions are published.",status:"needs-survey",coordinates:null},
{id:"college-medicine",name:"College of Medicine",kind:"Academic unit",aliases:["Medicine and Surgery","MBBS"],description:"Academic unit. Exact map position requires verification.",status:"catalogue-only",coordinates:null},
{id:"cespess",name:"Centre for Space, Science and Engineering Studies (CE-sPESS)",kind:"Academic unit",aliases:["CE-sPESS"],description:"Academic unit. Confirm current programmes and facility details with FUTO.",status:"catalogue-only",coordinates:null},
{id:"ies",name:"Institute of Erosion Studies",kind:"Institute",aliases:["IES"],description:"Institute. Exact building pin requires verification.",status:"catalogue-only",coordinates:null},
{id:"ace-fuels",name:"African Centre of Excellence in Future Energies and Electrochemical Systems",kind:"Research centre",aliases:["ACE-FUELS"],description:"Research centre. Exact facility location requires verification.",status:"catalogue-only",coordinates:null},
{id:"wogds",name:"Institute for Women, Gender and Development Studies",kind:"Institute",aliases:["WoGDS"],description:"Institute. Exact facility location requires verification.",status:"catalogue-only",coordinates:null},
{id:"pprc",name:"Public Procurement Research Centre",kind:"Research centre",aliases:["PPRC"],description:"Research centre. Exact facility location requires verification.",status:"catalogue-only",coordinates:null}
];
export const campusPlaces=[...extras,...schools,...departments];
export const campusSummary={schoolCount:schools.length,departmentCount:departments.length,verifiedCoordinateCount:campusPlaces.filter(p=>Array.isArray(p.coordinates)).length};
const norm=s=>s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
function score(text,q){if(!text)return 0;const t=norm(text);if(t===q)return 120;if(t.startsWith(q))return 90;if(t.includes(q))return 65;const words=q.split(" ").filter(Boolean);return words.length?35*words.filter(w=>t.split(" ").some(p=>p.startsWith(w))).length/words.length:0;}
export function searchCampusPlaces(raw,filter="All"){
 const q=norm(raw);if(!q)return[];
 return campusPlaces.filter(p=>filter==="All"||p.kind===filter).map(p=>({...p,score:Math.max(score(p.name,q),score(p.shortName||"",q),score(p.school||"",q),...(p.aliases||[]).map(a=>score(a,q)))})).filter(p=>p.score>=25).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name)).slice(0,12);
}
export const featuredDestinations=[campusPlaces.find(p=>p.id==="landmark-seet-head-roundabout"),...schools.filter(s=>["SEET","SAAT","SICT"].includes(s.shortName))];