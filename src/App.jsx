import {useCallback,useEffect,useMemo,useRef,useState} from "react";
import {ArrowUpRight,Bus,Building2,Check,ChevronRight,Clock3,Compass,Footprints,GraduationCap,Images,Layers3,LocateFixed,MapPin,Menu,Minus,Moon,Navigation,Plus,RefreshCw,Route,Search,Settings,ShieldCheck,Sparkles,Sun,X} from "lucide-react";
import MapCanvas from "./components/MapCanvas.jsx";
import {campusPlaces,campusSummary,featuredDestinations,searchCampusPlaces} from "./data/places.js";

export default function App() {
  const [splashVisible,setSplashVisible]=useState(true);
  const [query,setQuery]=useState("");
  const [filter,setFilter]=useState("All");
  const [selected,setSelected]=useState(null);
  const [gps,setGps]=useState(null);
  const [locationState,setLocationState]=useState("idle");
  const [mapStatus,setMapStatus]=useState("loading");
  const [notice,setNotice]=useState("");
  const [directions,setDirections]=useState(false);
  const [originMode,setOriginMode]=useState("roundabout");
  const [originQuery,setOriginQuery]=useState("");
  const [originPlace,setOriginPlace]=useState(null);
  const [destinationQuery,setDestinationQuery]=useState("");
  const [destinationPlace,setDestinationPlace]=useState(null);
  const [activeRouteField,setActiveRouteField]=useState("");
  const [routeMessage,setRouteMessage]=useState("");
  const [mapPickMode,setMapPickMode]=useState("");
  const [mapOrigin,setMapOrigin]=useState(null);
  const [mapDestination,setMapDestination]=useState(null);
  const [mode,setMode]=useState("walk");
  const [panel,setPanel]=useState(true);
  const [settingsOpen,setSettingsOpen]=useState(false);
  const [theme,setTheme]=useState(()=>{
    try{return localStorage.getItem("futo-maps-theme")==="dark"?"dark":"light";}catch{return "light";}
  });
  const mapActions=useRef(null);
  const panelScrollRef=useRef(null);
  const pullStartRef=useRef(null);
  const pullDistanceRef=useRef(0);
  const [pullDistance,setPullDistance]=useState(0);
  const [isRefreshing,setIsRefreshing]=useState(false);

  useEffect(()=>{
    try{localStorage.setItem("futo-maps-theme",theme);}catch{}
  },[theme]);

  useEffect(()=>{
    const splashTimer=window.setTimeout(()=>setSplashVisible(false),1750);
    return()=>window.clearTimeout(splashTimer);
  },[]);

  useEffect(()=>{
    const node=panelScrollRef.current;
    if(!node)return;
    const onStart=(event)=>{
      if(window.innerWidth>760||isRefreshing||node.scrollTop>0||event.touches.length!==1)return;
      pullStartRef.current={x:event.touches[0].clientX,y:event.touches[0].clientY};
    };
    const onMove=(event)=>{
      const start=pullStartRef.current;
      if(!start||isRefreshing||event.touches.length!==1)return;
      const dx=event.touches[0].clientX-start.x;
      const dy=event.touches[0].clientY-start.y;
      if(dy<0||Math.abs(dx)>Math.abs(dy)*0.8){pullStartRef.current=null;pullDistanceRef.current=0;setPullDistance(0);return;}
      if(dy>0&&node.scrollTop<=0){
        event.preventDefault();
        const distance=Math.min(104,dy*0.58);
        pullDistanceRef.current=distance;
        setPullDistance(distance);
      }
    };
    const onEnd=()=>{
      if(!pullStartRef.current)return;
      pullStartRef.current=null;
      if(pullDistanceRef.current>=68){
        pullDistanceRef.current=0;
        setIsRefreshing(true);
        setPullDistance(76);
        window.setTimeout(()=>window.location.reload(),450);
      }else{
        pullDistanceRef.current=0;
        setPullDistance(0);
      }
    };
    node.addEventListener("touchstart",onStart,{passive:true});
    node.addEventListener("touchmove",onMove,{passive:false});
    node.addEventListener("touchend",onEnd,{passive:true});
    node.addEventListener("touchcancel",onEnd,{passive:true});
    return()=>{
      node.removeEventListener("touchstart",onStart);
      node.removeEventListener("touchmove",onMove);
      node.removeEventListener("touchend",onEnd);
      node.removeEventListener("touchcancel",onEnd);
    };
  },[isRefreshing]);

  const results=useMemo(()=>searchCampusPlaces(query,filter),[query,filter]);
  const originResults=useMemo(()=>searchCampusPlaces(originQuery),[originQuery]);
  const destinationResults=useMemo(()=>searchCampusPlaces(destinationQuery),[destinationQuery]);
  const roundabout=campusPlaces.find((place)=>place.id==="landmark-seet-head-roundabout");

  const onMapReady=useCallback((actions)=>{mapActions.current=actions;},[]);
  const onMapStatus=useCallback((value)=>setMapStatus(value),[]);

  const choose=(place)=>{
    setSelected(place);
    setQuery(place.name);
    setDirections(false);
    setNotice(place.name + (Array.isArray(place.coordinates) ? ": a source-mapped position is shown, but it has not been field-verified." : ": this place is searchable, but no mapped position is available yet."));
    if(window.innerWidth<760)setPanel(false);
  };

  const locate=(forDirections=false)=>{
    if(!("geolocation" in navigator)){setNotice("This browser does not provide GPS.");return;}
    setLocationState("loading");
    navigator.geolocation.getCurrentPosition(
      (position)=>{
        setGps({latitude:position.coords.latitude,longitude:position.coords.longitude,accuracy:position.coords.accuracy});
        setLocationState("ready");
        if(forDirections){
          setOriginMode("current");
          setOriginPlace(null);
          setMapOrigin(null);
          setRouteMessage("Your current GPS position is selected as the starting point.");
        }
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
    if(selected){
      setDestinationQuery(selected.name);
      setDestinationPlace(selected);
    }
    setNotice("Choose a starting point and destination with FUTO Smart Search or pick points directly on the map.");
  };

  const selectRoutePlace=(field,place)=>{
    if(field==="origin"){
      setOriginMode("place");
      setOriginPlace(place);
      setOriginQuery(place.name);
      setMapOrigin(null);
    }else{
      setDestinationPlace(place);
      setDestinationQuery(place.name);
      setMapDestination(null);
    }
    setActiveRouteField("");
    setMapPickMode("");
    setRouteMessage(place.name+" selected. The exact location is still awaiting map verification.");
  };

  const handleMapPick=useCallback((point)=>{
    if(mapPickMode==="origin"){
      setOriginMode("map");
      setOriginPlace(null);
      setOriginQuery("");
      setMapOrigin(point);
      setRouteMessage("Starting point selected on the map. Select a destination next.");
    }else if(mapPickMode==="destination"){
      setDestinationPlace(null);
      setDestinationQuery("");
      setMapDestination(point);
      setRouteMessage("Destination selected on the map.");
    }
    setMapPickMode("");
  },[mapPickMode]);

  const checkRoute=()=>{
    if(originMode==="place"&&!originPlace){
      setRouteMessage("Search for and select a starting place from the suggestions.");
      return;
    }
    if(originMode==="current"&&!gps){
      setRouteMessage("Your GPS position is not ready. Tap Current location and allow location access.");
      return;
    }
    if(originMode==="map"&&!mapOrigin){
      setRouteMessage("Choose a starting point on the map.");
      return;
    }
    if(!destinationPlace&&!mapDestination){
      setRouteMessage("Search for and select a destination, or pick one on the map.");
      return;
    }
    const originCoordinates=originMode==="current"&&gps
      ?[gps.longitude,gps.latitude]
      :originMode==="map"&&mapOrigin
        ?[mapOrigin.longitude,mapOrigin.latitude]
        :originMode==="roundabout"?roundabout?.coordinates:originPlace?.coordinates;
    const destinationCoordinates=mapDestination
      ?[mapDestination.longitude,mapDestination.latitude]
      :destinationPlace?.coordinates;
    if(!originCoordinates||!destinationCoordinates){
      setRouteMessage("Both endpoints are selected, but one or both place pins have not been surveyed. We will not guess a route or travel time.");
      return;
    }
    setRouteMessage("Both endpoints have coordinates. The FUTO pedestrian and campus-transport road network still needs verification before turn-by-turn routes and reliable journey times can be shown.");
  };

  return (
    <main className="app-shell" data-theme={theme}>
      {splashVisible&&<div className="splash-screen" role="status" aria-label="FUTO MAPS loading">
        <div className="splash-brand">
          <div className="splash-mark"><Compass size={31} strokeWidth={1.7}/></div>
          <p className="splash-eyebrow">FEDERAL UNIVERSITY OF TECHNOLOGY, OWERRI</p>
          <h1>FUTO MAPS</h1>
          <p className="splash-subtitle">Explore your campus</p>
        </div>
        <span className="splash-credit">made by Godzilla</span>
      </div>}
      <MapCanvas onReady={onMapReady} onStatus={onMapStatus} userLocation={gps} selectedPlace={selected} theme={theme} pickMode={mapPickMode} onMapPick={handleMapPick} originPoint={mapOrigin} destinationPoint={mapDestination}/>
      <header className="mobile-topbar">
        <button className="icon-button" onClick={()=>setPanel((value)=>!value)} aria-label="Toggle search panel">{panel?<X size={19}/>:<Menu size={19}/>}</button>
        <div className="brand-lockup compact"><div className="brand-mark"><Compass size={19}/></div><div><strong>FUTO MAPS</strong><span>Explore Every Corner</span></div></div>
        <div className="mobile-actions"><button className="icon-button" onClick={()=>setSettingsOpen(true)} aria-label="Appearance settings"><Settings size={18}/></button><button className="icon-button" onClick={locate} aria-label="Find my location"><LocateFixed size={19}/></button></div>
      </header>
      <aside className={"explore-panel " + (panel?"panel-open":"panel-collapsed")}>
        <div className="panel-brand"><div className="brand-lockup"><div className="brand-mark"><Compass size={23}/></div><div><strong>FUTO MAPS</strong><span>Explore Every Corner</span></div></div><div className="panel-brand-actions"><span className="campus-pill"><i className="status-dot"/> FUTO ONLY</span><button className="settings-trigger" onClick={()=>setSettingsOpen(true)} aria-label="Appearance settings" title="Appearance settings"><Settings size={17}/></button></div></div>
        <div className="panel-scroll" ref={panelScrollRef}>
          <div className="pull-refresh-indicator" style={{height:pullDistance,opacity:pullDistance>4?1:0}}><RefreshCw size={15} className={isRefreshing?"refresh-spinning":""}/><span>{isRefreshing?"Refreshing FUTO MAPS…":pullDistance>=68?"Release to refresh":"Pull down to refresh"}</span></div>
          <section className="welcome-block"><p className="eyebrow">YOUR CAMPUS, MAPPED</p><h1>Find your way<br/><span>around FUTO.</span></h1><p className="welcome-copy">Search schools, departments and campus destinations from one place.</p></section>
          <section>
            <label className="search-box"><Search size={19}/><input value={query} onChange={(event)=>{setQuery(event.target.value);setSelected(null);}} placeholder="Search a school, department or place" aria-label="Search FUTO places"/>{query&&<button className="clear-search" onClick={()=>{setQuery("");setSelected(null);}} aria-label="Clear search"><X size={16}/></button>}<kbd>/</kbd></label>
            <div className="filter-row">{["All","School","Department","Place"].map((item)=><button key={item} className={filter===item?"filter-chip active":"filter-chip"} onClick={()=>setFilter(item)}>{item}</button>)}</div>
            {query.trim()&&<div className="search-results"><div className="results-heading"><span>SEARCH RESULTS</span><span>{results.length} found</span></div>{results.length?results.map((place)=><button className="result-row" key={place.id} onClick={()=>choose(place)}><span className="result-icon">{place.kind==="Department"?<GraduationCap size={17}/>:place.kind==="Landmark"?<MapPin size={17}/>:<Building2 size={17}/>}</span><span className="result-text"><strong>{place.name}</strong><small>{place.school?place.school+" · ":""}{place.kind}</small></span><ChevronRight size={16}/></button>):<p className="empty-results">No match. Try the full department name or school abbreviation.</p>}</div>}
          </section>
          {selected&&<section className="place-detail-card"><div className="place-detail-top"><div className="place-photo-placeholder"><Building2 size={27}/></div><div className="place-heading"><span className="eyebrow">{selected.kind.toUpperCase()}</span><h2>{selected.name}</h2>{selected.school&&<span className="school-tag">{selected.school}</span>}</div><button className="subtle-icon" onClick={()=>setSelected(null)} aria-label="Close details"><X size={16}/></button></div><p>{selected.description}</p><div className="verification-line"><i className="verification-dot"/> Location awaiting field verification</div><div className="detail-actions"><button className="primary-button small" onClick={openDirections}><Route size={15}/> Directions</button><span className="detail-muted"><Images size={14}/> Photos to be added</span></div></section>}
          {directions&&<section className="directions-card">
            <div className="section-title-row"><div><p className="eyebrow">CAMPUS ROUTING</p><h2>Plan a journey</h2></div><button className="subtle-icon" onClick={()=>setDirections(false)} aria-label="Close directions"><X size={16}/></button></div>
            <label className="field-label">START FROM</label>
            <div className="origin-shortcuts">
              <button className={originMode==="current"?"origin-chip selected":"origin-chip"} onClick={()=>locate(true)}><LocateFixed size={15}/> Current location</button>
              <button className={originMode==="roundabout"?"origin-chip selected":"origin-chip"} onClick={()=>{setOriginMode("roundabout");setOriginPlace(roundabout);setOriginQuery("");setMapOrigin(null);setRouteMessage("SEET Head Roundabout selected. Its exact pin still needs verification.");}}><Compass size={15}/> SEET Head Roundabout</button>
              <button className={originMode==="place"?"origin-chip selected":"origin-chip"} onClick={()=>{setOriginMode("place");setOriginPlace(null);setActiveRouteField("origin");setRouteMessage("Search for any school, department, building, landmark or facility in FUTO.");}}><Search size={15}/> Search any place</button>
              <button className={originMode==="map"?"origin-chip selected":"origin-chip"} onClick={()=>{setMapPickMode("origin");setRouteMessage("Tap anywhere on the map to set your starting point.");}}><MapPin size={15}/> Pick on map</button>
            </div>
            {originMode==="current"&&<div className="route-origin-summary"><LocateFixed size={15}/><span>{gps?"Current GPS location selected":locationState==="loading"?"Getting your location…":"GPS location not set"}</span><button onClick={()=>locate(true)}>Update</button></div>}
            {originMode==="roundabout"&&<div className="route-origin-summary"><Compass size={15}/><span>SEET Head Roundabout</span><small>Main hub · pin pending</small></div>}
            {originMode==="map"&&<div className="route-origin-summary"><MapPin size={15}/><span>{mapOrigin?"Map point selected":"Tap the map to choose your starting point"}</span></div>}
            {originMode==="place"&&<div className="route-search-wrap">
              <label className="route-field destination-field"><Search size={16}/><input value={originQuery} onFocus={()=>setActiveRouteField("origin")} onChange={(event)=>{setOriginQuery(event.target.value);setOriginPlace(null);setActiveRouteField("origin");}} placeholder="Smart search starting place in FUTO" aria-label="Smart search starting place"/></label>
              {activeRouteField==="origin"&&originQuery.trim()&&<div className="route-suggestions" role="listbox">{originResults.length?originResults.map((place)=><button key={place.id} role="option" aria-selected={originPlace?.id===place.id} onClick={()=>selectRoutePlace("origin",place)}><span><strong>{place.name}</strong><small>{place.kind}{place.school?" · "+place.school:""}</small></span><ChevronRight size={15}/></button>):<p>No matching FUTO place. Try another school, building, landmark or facility.</p>}</div>}
            </div>}
            <label className="field-label destination-label">DESTINATION</label>
            <div className="route-shortcuts-row"><button className="map-pick-inline" onClick={()=>{setMapPickMode("destination");setRouteMessage("Tap anywhere on the map to set your destination.");}}><MapPin size={14}/> Pick on map</button></div>
            <div className="route-search-wrap">
              <label className="route-field destination-field"><Search size={16}/><input value={destinationQuery} onFocus={()=>setActiveRouteField("destination")} onChange={(event)=>{setDestinationQuery(event.target.value);setDestinationPlace(null);setMapDestination(null);setActiveRouteField("destination");}} placeholder="Smart search any FUTO destination" aria-label="Smart search destination"/></label>
              {activeRouteField==="destination"&&destinationQuery.trim()&&<div className="route-suggestions" role="listbox">{destinationResults.length?destinationResults.map((place)=><button key={place.id} role="option" aria-selected={destinationPlace?.id===place.id} onClick={()=>selectRoutePlace("destination",place)}><span><strong>{place.name}</strong><small>{place.kind}{place.school?" · "+place.school:""}</small></span><ChevronRight size={15}/></button>):<p>No matching FUTO destination. Try a school, building, landmark or facility.</p>}</div>}
            </div>
            {(destinationPlace||mapDestination)&&<p className="route-selection"><Check size={13}/> Destination selected: {destinationPlace?.name||"Map point"}</p>}
            <div className="travel-mode-row"><button className={mode==="walk"?"mode-choice selected":"mode-choice"} onClick={()=>setMode("walk")}><Footprints size={16}/> Walk</button><button className={mode==="transport"?"mode-choice selected":"mode-choice"} onClick={()=>setMode("transport")}><Bus size={16}/> Campus transport</button></div>
            <button className="primary-button route-button" onClick={checkRoute}><Navigation size={16}/> Find route</button>
            {routeMessage&&<p className="route-status-message" role="status">{routeMessage}</p>}
            <p className="route-disclaimer"><Clock3 size={14}/> Smart Search includes FUTO schools, departments, buildings, landmarks and facilities. Turn-by-turn paths and travel times await verified campus roads.</p>
          </section>}
          {!query&&!selected&&!directions&&<section className="quick-section"><div className="section-title-row"><div><p className="eyebrow">START EXPLORING</p><h2>Popular places</h2></div><Sparkles size={18} className="sparkle-icon"/></div><div className="featured-list">{featuredDestinations.map((place)=><button className="featured-row" key={place.id} onClick={()=>choose(place)}><span className="featured-icon">{place.kind==="Landmark"?<Compass size={17}/>:<Building2 size={17}/>}</span><span><strong>{place.name}</strong><small>{place.kind==="Landmark"?"Primary orientation landmark":place.shortName}</small></span><ArrowUpRight size={16}/></button>)}</div></section>}
          <section className="hub-card"><div className="hub-icon"><Compass size={19}/></div><div><span className="eyebrow">MAIN ORIENTATION POINT</span><strong>SEET Head Roundabout</strong><p>Featured starting point. GPS or another verified campus place should also be available as an origin.</p></div></section>
          <section className="map-status-card"><div className="map-status-head"><i className={mapStatus==="ready"?"status-dot":"status-dot muted"}/>{mapStatus==="ready"?"Base map connected":mapStatus==="degraded"?"Map connection interrupted":"Connecting to map…"}</div><p>Building footprints, road names and named points of interest are labelled wherever the underlying map data provides them. The campus catalogue includes {campusSummary.mappedCoordinateCount} source-mapped points, of which {campusSummary.thirdPartyCoordinateCount} come from independent public GPS listings. None has been field-verified yet; other catalogue entries remain searchable but unpinned.</p><div className="data-counts"><span><strong>{campusSummary.schoolCount}</strong> schools</span><span><strong>{campusSummary.departmentCount}</strong> departments</span><span><strong>{campusSummary.mappedCoordinateCount}</strong> mapped places</span><span><strong>{campusSummary.verifiedCoordinateCount}</strong> field-verified</span></div></section>
        </div>
        <footer className="panel-footer"><span><ShieldCheck size={14}/> GPS stays on this device</span><span>© OpenStreetMap contributors</span></footer>
      </aside>
      {mapPickMode&&<div className="map-pick-banner"><MapPin size={15}/> Tap the map to set the {mapPickMode==="origin"?"starting point":"destination"} <button onClick={()=>setMapPickMode("")}>Cancel</button></div>}
      <div className="map-top-left"><span className="map-kicker"><i className="status-dot"/> FUTO CAMPUS VIEW</span><strong>Federal University of Technology, Owerri</strong><small>Camera position is approximate until campus survey data is loaded.</small></div>
      <div className="map-tools"><div className="map-control-group"><button onClick={()=>mapActions.current?.zoomIn()} aria-label="Zoom in"><Plus size={19}/></button><button onClick={()=>mapActions.current?.zoomOut()} aria-label="Zoom out"><Minus size={19}/></button></div><button className={locationState==="ready"?"map-tool-button located":"map-tool-button"} onClick={locate} aria-label="Locate me"><LocateFixed size={19}/></button><button className="map-tool-button" onClick={()=>{mapActions.current?.reset();setNotice("Returned to the FUTO overview.");}} aria-label="Reset map"><Compass size={19}/></button><div className="map-view-switch"><button className="view-active"><Layers3 size={15}/> Map</button><button disabled title="Satellite imagery requires a separately licensed source"><Images size={15}/> Satellite</button></div></div>
      <div className="map-bottom-note"><span><ShieldCheck size={14}/> Buildings, roads & POIs labelled</span><span>FUTO features awaiting survey</span></div>
      <button className="floating-directions" onClick={openDirections}><Route size={17}/> Directions</button>
      {settingsOpen&&<div className="settings-backdrop" onClick={()=>setSettingsOpen(false)}>
        <section className="settings-dialog" role="dialog" aria-modal="true" aria-labelledby="settings-title" onClick={(event)=>event.stopPropagation()}>
          <div className="settings-header">
            <div className="settings-heading-icon"><Settings size={19}/></div>
            <div><p className="eyebrow">PERSONALISE YOUR MAP</p><h2 id="settings-title">Appearance</h2></div>
            <button className="subtle-icon settings-close" onClick={()=>setSettingsOpen(false)} aria-label="Close appearance settings"><X size={19}/></button>
          </div>
          <p className="settings-description">Choose how FUTO MAPS looks on this device. Your choice is saved automatically.</p>
          <div className="settings-section">
            <div className="settings-label-row"><strong>Theme</strong><span>Original FUTO green styling is maintained</span></div>
            <div className="settings-theme-options">
              <button className={theme==="light"?"settings-theme-choice chosen":"settings-theme-choice"} onClick={()=>setTheme("light")}><Sun size={18}/><span>Light</span>{theme==="light"&&<Check size={15}/>}</button>
              <button className={theme==="dark"?"settings-theme-choice chosen":"settings-theme-choice"} onClick={()=>setTheme("dark")}><Moon size={18}/><span>Dark</span>{theme==="dark"&&<Check size={15}/>}</button>
            </div>
          </div>
          <p className="settings-footnote"><ShieldCheck size={14}/> Saved only in this browser on this device.</p>
        </section>
      </div>}
      {notice&&<div className="notice-toast" role="status"><span>{notice}</span><button onClick={()=>setNotice("")} aria-label="Dismiss"><X size={15}/></button></div>}
    </main>
  );
}
