import {useCallback,useMemo,useRef,useState} from "react";
import {ArrowUpRight,Bus,Bike,Building2,ChevronRight,Clock3,Compass,Footprints,GraduationCap,Images,Layers3,LocateFixed,MapPin,Menu,Minus,Navigation,Plus,Route,Search,ShieldCheck,Sparkles,X} from "lucide-react";
import MapCanvas from "./components/MapCanvas.jsx";
import {campusSummary,featuredDestinations,searchCampusPlaces} from "./data/places.js";

export default function App() {
  const [query,setQuery]=useState("");
  const [filter,setFilter]=useState("All");
  const [selected,setSelected]=useState(null);
  const [gps,setGps]=useState(null);
  const [locationState,setLocationState]=useState("idle");
  const [mapStatus,setMapStatus]=useState("loading");
  const [notice,setNotice]=useState("");
  const [directions,setDirections]=useState(false);
  const [destination,setDestination]=useState("");
  const [mode,setMode]=useState("walk");
  const [panel,setPanel]=useState(true);
  const mapActions=useRef(null);
  const results=useMemo(()=>searchCampusPlaces(query,filter),[query,filter]);

  const onMapReady=useCallback((actions)=>{mapActions.current=actions;},[]);
  const onMapStatus=useCallback((value)=>setMapStatus(value),[]);

  const choose=(place)=>{
    setSelected(place);
    setDestination(place.name);
    setQuery(place.name);
    setDirections(false);
    setNotice(place.name + ": exact map pin is awaiting verification.");
    if(window.innerWidth<760)setPanel(false);
  };

  const locate=()=>{
    if(!("geolocation" in navigator)){setNotice("This browser does not provide GPS.");return;}
    setLocationState("loading");
    navigator.geolocation.getCurrentPosition(
      (position)=>{
        setGps({latitude:position.coords.latitude,longitude:position.coords.longitude,accuracy:position.coords.accuracy});
        setLocationState("ready");
        setNotice("Your GPS marker is displayed on this device only; this prototype does not upload it.");
      },
      (error)=>{
        setLocationState("error");
        setNotice(error.code===1?"Location permission was not granted.":"Could not get a GPS fix. Try again outdoors.");
      },
      {enableHighAccuracy:true,timeout:15000,maximumAge:10000}
    );
  };

  const openDirections=()=>{
    setDirections(true);
    setPanel(true);
    setNotice("Choose a destination. Verified route distances and times are not available yet.");
  };

  return (
    <main className="app-shell">
      <MapCanvas onReady={onMapReady} onStatus={onMapStatus} userLocation={gps} selectedPlace={selected}/>
      <header className="mobile-topbar">
        <button className="icon-button" onClick={()=>setPanel((value)=>!value)} aria-label="Toggle search panel">{panel?<X size={19}/>:<Menu size={19}/>}</button>
        <div className="brand-lockup compact"><div className="brand-mark"><Compass size={19}/></div><div><strong>FUTO MAPS</strong><span>Explore Every Corner</span></div></div>
        <button className="icon-button" onClick={locate} aria-label="Find my location"><LocateFixed size={19}/></button>
      </header>
      <aside className={"explore-panel " + (panel?"panel-open":"panel-collapsed")}>
        <div className="panel-brand"><div className="brand-lockup"><div className="brand-mark"><Compass size={23}/></div><div><strong>FUTO MAPS</strong><span>Explore Every Corner</span></div></div><span className="campus-pill"><i className="status-dot"/> FUTO ONLY</span></div>
        <div className="panel-scroll">
          <section className="welcome-block"><p className="eyebrow">YOUR CAMPUS, MAPPED</p><h1>Find your way<br/><span>around FUTO.</span></h1><p className="welcome-copy">Search schools, departments and campus destinations from one place.</p></section>
          <section>
            <label className="search-box"><Search size={19}/><input value={query} onChange={(event)=>{setQuery(event.target.value);setSelected(null);}} placeholder="Search a school, department or place" aria-label="Search FUTO places"/>{query&&<button className="clear-search" onClick={()=>{setQuery("");setSelected(null);}} aria-label="Clear search"><X size={16}/></button>}<kbd>/</kbd></label>
            <div className="filter-row">{["All","School","Department","Landmark"].map((item)=><button key={item} className={filter===item?"filter-chip active":"filter-chip"} onClick={()=>setFilter(item)}>{item}</button>)}</div>
            {query.trim()&&<div className="search-results"><div className="results-heading"><span>SEARCH RESULTS</span><span>{results.length} found</span></div>{results.length?results.map((place)=><button className="result-row" key={place.id} onClick={()=>choose(place)}><span className="result-icon">{place.kind==="Department"?<GraduationCap size={17}/>:place.kind==="Landmark"?<MapPin size={17}/>:<Building2 size={17}/>}</span><span className="result-text"><strong>{place.name}</strong><small>{place.school?place.school+" · ":""}{place.kind}</small></span><ChevronRight size={16}/></button>):<p className="empty-results">No match. Try the full department name or school abbreviation.</p>}</div>}
          </section>
          {selected&&<section className="place-detail-card"><div className="place-detail-top"><div className="place-photo-placeholder"><Building2 size={27}/></div><div className="place-heading"><span className="eyebrow">{selected.kind.toUpperCase()}</span><h2>{selected.name}</h2>{selected.school&&<span className="school-tag">{selected.school}</span>}</div><button className="subtle-icon" onClick={()=>setSelected(null)} aria-label="Close details"><X size={16}/></button></div><p>{selected.description}</p><div className="verification-line"><i className="verification-dot"/> Location awaiting field verification</div><div className="detail-actions"><button className="primary-button small" onClick={openDirections}><Route size={15}/> Directions</button><span className="detail-muted"><Images size={14}/> Photos to be added</span></div></section>}
          {directions&&<section className="directions-card"><div className="section-title-row"><div><p className="eyebrow">CAMPUS ROUTING</p><h2>Plan a journey</h2></div><button className="subtle-icon" onClick={()=>setDirections(false)} aria-label="Close directions"><X size={16}/></button></div><label className="field-label">STARTING POINT</label><div className="route-field"><i className="route-origin-dot"/>SEET Head Roundabout<span className="field-note">Main hub</span></div><label className="field-label">DESTINATION</label><div className="route-field destination-field"><MapPin size={16}/><input value={destination} onChange={(event)=>setDestination(event.target.value)} placeholder="Choose a FUTO destination"/></div><div className="travel-mode-row"><button className={mode==="walk"?"mode-choice selected":"mode-choice"} onClick={()=>setMode("walk")}><Footprints size={16}/> Walk</button><button className={mode==="transport"?"mode-choice selected":"mode-choice"} onClick={()=>setMode("transport")}><Bus size={16}/> Campus transport</button></div><button className="primary-button route-button" onClick={()=>setNotice("Directions are not active yet. Building pins, walkways and authorised campus transport links must be surveyed before distances or times are shown.")}><Navigation size={16}/> Check route</button><p className="route-disclaimer"><Clock3 size={14}/> Distance and travel-time estimates await verified route data.</p></section>}
          {!query&&!selected&&!directions&&<section className="quick-section"><div className="section-title-row"><div><p className="eyebrow">START EXPLORING</p><h2>Popular places</h2></div><Sparkles size={18} className="sparkle-icon"/></div><div className="featured-list">{featuredDestinations.map((place)=><button className="featured-row" key={place.id} onClick={()=>choose(place)}><span className="featured-icon">{place.kind==="Landmark"?<Compass size={17}/>:<Building2 size={17}/>}</span><span><strong>{place.name}</strong><small>{place.kind==="Landmark"?"Primary orientation landmark":place.shortName}</small></span><ArrowUpRight size={16}/></button>)}</div></section>}
          <section className="hub-card"><div className="hub-icon"><Compass size={19}/></div><div><span className="eyebrow">MAIN ORIENTATION POINT</span><strong>SEET Head Roundabout</strong><p>Featured starting point. GPS or another verified campus place should also be available as an origin.</p></div></section>
          <section className="map-status-card"><div className="map-status-head"><i className={mapStatus==="ready"?"status-dot":"status-dot muted"}/>{mapStatus==="ready"?"Base map connected":mapStatus==="degraded"?"Map connection interrupted":"Connecting to map…"}</div><p>Campus pins, boundary and routes are being verified. This build does not publish guessed coordinates or journey times.</p><div className="data-counts"><span><strong>{campusSummary.schoolCount}</strong> schools</span><span><strong>{campusSummary.departmentCount}</strong> departments</span><span><strong>{campusSummary.verifiedCoordinateCount}</strong> verified pins</span></div></section>
        </div>
        <footer className="panel-footer"><span><ShieldCheck size={14}/> GPS stays on this device</span><span>FUTO MAPS · Preview 0.1</span></footer>
      </aside>
      <div className="map-top-left"><span className="map-kicker"><i className="status-dot"/> FUTO CAMPUS VIEW</span><strong>Federal University of Technology, Owerri</strong><small>Camera position is approximate until campus survey data is loaded.</small></div>
      <div className="map-tools"><div className="map-control-group"><button onClick={()=>mapActions.current?.zoomIn()} aria-label="Zoom in"><Plus size={19}/></button><button onClick={()=>mapActions.current?.zoomOut()} aria-label="Zoom out"><Minus size={19}/></button></div><button className={locationState==="ready"?"map-tool-button located":"map-tool-button"} onClick={locate} aria-label="Locate me"><LocateFixed size={19}/></button><button className="map-tool-button" onClick={()=>{mapActions.current?.reset();setNotice("Returned to the FUTO overview.");}} aria-label="Reset map"><Compass size={19}/></button><div className="map-view-switch"><button className="view-active"><Layers3 size={15}/> Map</button><button disabled title="Satellite imagery requires a separately licensed source"><Images size={15}/> Satellite</button></div></div>
      <div className="map-bottom-note"><span><ShieldCheck size={14}/> Independent map foundation</span><span>360° campus imagery: collection pending</span></div>
      <button className="floating-directions" onClick={openDirections}><Route size={17}/> Directions</button>
      {notice&&<div className="notice-toast" role="status"><span>{notice}</span><button onClick={()=>setNotice("")} aria-label="Dismiss"><X size={15}/></button></div>}
    </main>
  );
}
