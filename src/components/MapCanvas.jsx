import{useEffect,useRef}from"react";
import{Map as MapLibreMap,Marker,NavigationControl,ScaleControl,setWorkerUrl}from"maplibre-gl";
import workerUrl from"maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import"maplibre-gl/dist/maplibre-gl.css";
import{campusPlaces}from"../data/places.js";
setWorkerUrl(workerUrl);

const START={center:[6.9952,5.3861],zoom:14.3};
const LIGHT_STYLE="https://tiles.openfreemap.org/styles/liberty";
const DARK_STYLE="https://tiles.openfreemap.org/styles/dark";

function setPaint(map,layerId,property,value){
 try{if(map.getLayer(layerId))map.setPaintProperty(layerId,property,value);}catch(error){console.warn("FUTO map style:",layerId,property,error);}
}
function setLayout(map,layerId,property,value){
 try{if(map.getLayer(layerId))map.setLayoutProperty(layerId,property,value);}catch(error){console.warn("FUTO map layout:",layerId,property,error);}
}
function applyFutoCartography(map,theme){
 if(!map.isStyleLoaded())return;
 const dark=theme==="dark";
 const layers=map.getStyle()?.layers||[];
 // Keep all building geometry in the exact Light-theme palette, even in Dark mode.
 // Include layers that identify buildings by source-layer rather than the id "building".
 for(const layer of layers){
  const isBuilding=layer.id==="building"||layer["source-layer"]==="building";
  if(!isBuilding)continue;
  if(layer.type==="fill"){
   setPaint(map,layer.id,"fill-color","#d5e1d7");
   setPaint(map,layer.id,"fill-outline-color","#718e79");
   setPaint(map,layer.id,"fill-opacity",1);
  }else if(layer.type==="fill-extrusion"){
   setPaint(map,layer.id,"fill-extrusion-color","#d5e1d7");
   setPaint(map,layer.id,"fill-extrusion-opacity",1);
  }else if(layer.type==="line"){
   setPaint(map,layer.id,"line-color","#718e79");
  }
 }
 for(const layer of layers){
  if(layer.type==="symbol"&&layer.paint&&Object.prototype.hasOwnProperty.call(layer.paint,"text-color")){
   const sourceLayer=layer["source-layer"];
   let color=dark?"#e7eee9":"#35483b";
   let halo=dark?"#111b14":"#ffffff";
   if(sourceLayer==="water_name"||sourceLayer==="waterway"){color=dark?"#a9d5e1":"#3e7180";halo=dark?"#10282e":"#ffffff";}
   else if(sourceLayer==="transportation_name"){color=dark?"#f1f4ef":"#48594e";halo=dark?"#111812":"#ffffff";}
   else if(sourceLayer==="place"){color=dark?"#edf2ed":"#34493b";halo=dark?"#111812":"#ffffff";}
   else if(sourceLayer==="poi"){color=dark?"#fff0cf":"#3b4d40";halo=dark?"#19170f":"#ffffff";}
   setPaint(map,layer.id,"text-color",color);
   setPaint(map,layer.id,"text-halo-color",halo);
   setPaint(map,layer.id,"text-halo-width",dark?1.7:1.25);
   setPaint(map,layer.id,"text-halo-blur",dark?0.35:0.2);
  }
  if(layer.type==="line"&&layer["source-layer"]==="transportation"&&dark){
   const id=layer.id||"";
   if(id.includes("path"))setPaint(map,id,"line-color","#7fa88a");
   else if(id.includes("major")&&id.includes("casing"))setPaint(map,id,"line-color","#718477");
   else if(id.includes("major")&&id.includes("inner"))setPaint(map,id,"line-color","#b7c4ba");
   else if(id.includes("minor")||id.includes("service"))setPaint(map,id,"line-color","#829388");
   else if(id.includes("motorway")&&id.includes("casing"))setPaint(map,id,"line-color","#8a9a8f");
  }
  if(layer.id==="water"&&dark)setPaint(map,"water","fill-color","#174452");
  if(layer.id==="waterway"&&dark)setPaint(map,"waterway","line-color","#397e8b");
  if(layer.id==="landuse_park"&&dark)setPaint(map,"landuse_park","fill-color","#1b3828");
  if(layer.id==="landcover_wood"&&dark)setPaint(map,"landcover_wood","fill-color","#1c3b2a");
 }
 // Draw clearer building edges in both themes.
 ["futo-building-outline","futo-building-labels","futo-poi-labels"].forEach(id=>{
  if(map.getLayer(id))map.removeLayer(id);
 });
 const buildingIndex=layers.findIndex(layer=>layer.id==="building");
 const beforeBuildingNext=buildingIndex>=0?layers[buildingIndex+1]?.id:undefined;
 if(map.getSource("openmaptiles")){
  map.addLayer({
   id:"futo-building-outline",
   type:"line",
   source:"openmaptiles",
   "source-layer":"building",
   minzoom:13,
   filter:["match",["geometry-type"],["Polygon","MultiPolygon"],true,false],
   paint:{
    "line-color":"#718e79",
    "line-width":["interpolate",["linear"],["zoom"],13,0.45,16,0.9,19,1.35],
    "line-opacity":0.9
   }
  },beforeBuildingNext);
  const firstSymbol=(map.getStyle()?.layers||[]).find(layer=>layer.type==="symbol")?.id;
  map.addLayer({
   id:"futo-building-labels",
   type:"symbol",
   source:"openmaptiles",
   "source-layer":"building",
   minzoom:13.8,
   filter:["any",["has","name"],["has","name:en"],["has","name_en"]],
   layout:{
    "symbol-placement":"point",
    "text-field":["coalesce",["get","name:en"],["get","name_en"],["get","name"]],
    "text-font":["Noto Sans Regular"],
    "text-size":["interpolate",["linear"],["zoom"],13.8,8.5,16,11,20,14],
    "text-max-width":10,
    "text-padding":3,
    "text-variable-anchor":["center","top","bottom","left","right"],
    "text-allow-overlap":false,
    "text-ignore-placement":false
   },
   paint:{
    "text-color":dark?"#f2f7f3":"#263b2e",
    "text-halo-color":dark?"#111a14":"#ffffff",
    "text-halo-width":dark?2:1.7,
    "text-halo-blur":0.3
   }
  },firstSymbol);

  // Dedicated FUTO overlay: display named campus places that have OSM coordinates.
  // These are mapped points, not field-survey verified survey control points.
  ["futo-osm-labels","futo-osm-circles"].forEach(id=>{
   if(map.getLayer(id))map.removeLayer(id);
  });
  if(map.getSource("futo-osm-campus"))map.removeSource("futo-osm-campus");
  const mappedStatuses=new Set(["OSM_MAPPED_NOT_FIELD_VERIFIED","THIRD_PARTY_MAPPED_NOT_FIELD_VERIFIED"]);
  const mappedPlaces=campusPlaces.filter(place=>
   Array.isArray(place.coordinates)&&mappedStatuses.has(place.coordinateStatus)
  );
  const mappedFeatures={
   type:"FeatureCollection",
   features:mappedPlaces.map(place=>({
    type:"Feature",
    id:place.id,
    geometry:{type:"Point",coordinates:place.coordinates},
    properties:{id:place.id,name:place.name,kind:place.kind,source:place.coordinateSource||"OpenStreetMap",coordinateStatus:place.coordinateStatus||"OSM_MAPPED_NOT_FIELD_VERIFIED"}
   }))
  };
  map.addSource("futo-osm-campus",{type:"geojson",data:mappedFeatures});
  const futoSymbolBefore=(map.getStyle()?.layers||[]).find(layer=>layer.type==="symbol")?.id;
  map.addLayer({
   id:"futo-osm-circles",
   type:"circle",
   source:"futo-osm-campus",
   minzoom:13,
   paint:{
    "circle-radius":["interpolate",["linear"],["zoom"],13,3.8,16,5,19,6],
    "circle-color":["match",["get","coordinateStatus"],"THIRD_PARTY_MAPPED_NOT_FIELD_VERIFIED",dark?"#9bc8df":"#286a83",dark?"#edbd79":"#176a48"],
    "circle-stroke-color":dark?"#f8faf7":"#ffffff",
    "circle-stroke-width":1.6,
    "circle-opacity":0.98
   }
  },futoSymbolBefore);
  map.addLayer({
   id:"futo-osm-labels",
   type:"symbol",
   source:"futo-osm-campus",
   minzoom:13.2,
   layout:{
    "symbol-placement":"point",
    "text-field":["get","name"],
    "text-font":["Noto Sans Regular"],
    "text-size":["interpolate",["linear"],["zoom"],13.2,8.5,15,10,17,12,19,14],
    "text-max-width":12,
    "text-padding":3,
    "text-offset":[0,0.9],
    "text-variable-anchor":["top","bottom","left","right"],
    "text-allow-overlap":false,
    "text-ignore-placement":false,
    "symbol-sort-key":["match",["get","kind"],"Building",0,"Lecture hall",1,"Academic building",2,3]
   },
   paint:{
    "text-color":dark?"#f5f8f5":"#1f3b2a",
    "text-halo-color":dark?"#17241b":"#ffffff",
    "text-halo-width":dark?2.2:1.8,
    "text-halo-blur":0.25
   }
  },futoSymbolBefore);
  // Ensure named points of interest are visible in both Light and Dark themes.
  map.addLayer({
   id:"futo-poi-labels",
   type:"symbol",
   source:"openmaptiles",
   "source-layer":"poi",
   minzoom:13.5,
   filter:["any",["has","name"],["has","name:en"],["has","name_en"]],
   layout:{
    "symbol-placement":"point",
    "text-field":["coalesce",["get","name:en"],["get","name_en"],["get","name"]],
    "text-font":["Noto Sans Regular"],
    "text-size":["interpolate",["linear"],["zoom"],13.5,8.5,16,11,19,13],
    "text-max-width":10,
    "text-padding":4,
    "text-offset":[0,0.7],
    "text-variable-anchor":["top","bottom","left","right"],
    "text-allow-overlap":false,
    "text-ignore-placement":false
   },
   paint:{
    "text-color":dark?"#fff0cf":"#34483b",
    "text-halo-color":dark?"#19170f":"#ffffff",
    "text-halo-width":dark?2:1.7,
    "text-halo-blur":0.3
   }
  },firstSymbol);
 }
}

export default function MapCanvas({onReady,userLocation,selectedPlace,onStatus,theme="light",pickMode="",onMapPick,originPoint,destinationPoint}){
 const node=useRef(null),mapRef=useRef(null),gpsMarker=useRef(null),placeMarker=useRef(null),originMarker=useRef(null),destinationMarker=useRef(null),lastTheme=useRef(theme),themeRef=useRef(theme);
 useEffect(()=>{themeRef.current=theme;},[theme]);
 useEffect(()=>{
  if(!node.current||mapRef.current)return;
  const map=new MapLibreMap({
   container:node.current,
   style:theme==="dark"?DARK_STYLE:LIGHT_STYLE,
   center:START.center,
   zoom:START.zoom,
   minZoom:12.8,
   maxZoom:20,
   maxPitch:55,
   renderWorldCopies:false,
   dragPan:true,
   cooperativeGestures:false,
   touchPitch:false
  });
  mapRef.current=map;
  map.addControl(new NavigationControl({showCompass:true,showZoom:false}),"top-right");
  map.addControl(new ScaleControl({unit:"metric",maxWidth:110}),"bottom-left");
  map.on("style.load",()=>applyFutoCartography(map,themeRef.current));
  map.once("load",()=>{
   applyFutoCartography(map,themeRef.current);
   onStatus?.("ready");
   onReady?.({
    zoomIn:()=>map.zoomIn({duration:250}),
    zoomOut:()=>map.zoomOut({duration:250}),
    reset:()=>map.flyTo({...START,duration:700})
   });
  });
  map.on("error",event=>{
   if(event?.error){console.warn("Map service:",event.error.message);onStatus?.("degraded");}
  });
  return()=>{
   gpsMarker.current?.remove();
   placeMarker.current?.remove();
   originMarker.current?.remove();
   destinationMarker.current?.remove();
   map.remove();
   mapRef.current=null;
  };
 },[onReady,onStatus]);
 useEffect(()=>{
  if(!mapRef.current||!pickMode||!onMapPick)return;
  const handleMapClick=event=>onMapPick({longitude:event.lngLat.lng,latitude:event.lngLat.lat});
  mapRef.current.on("click",handleMapClick);
  return()=>{mapRef.current?.off("click",handleMapClick);};
 },[pickMode,onMapPick]);
 useEffect(()=>{
  const map=mapRef.current;
  if(!map||lastTheme.current===theme)return;
  lastTheme.current=theme;
  map.setStyle(theme==="dark"?DARK_STYLE:LIGHT_STYLE,{diff:false});
 },[theme]);
 useEffect(()=>{
  const canvas=mapRef.current?.getCanvas();
  if(canvas)canvas.classList.toggle("map-picking",Boolean(pickMode));
 },[pickMode]);
 useEffect(()=>{
  const map=mapRef.current;
  if(!map)return;
  originMarker.current?.remove();
  originMarker.current=null;
  if(!originPoint)return;
  const el=document.createElement("div");
  el.className="route-origin-marker";
  el.setAttribute("aria-label","Selected route starting point");
  originMarker.current=new Marker({element:el}).setLngLat([originPoint.longitude,originPoint.latitude]).addTo(map);
 },[originPoint]);
 useEffect(()=>{
  const map=mapRef.current;
  if(!map)return;
  destinationMarker.current?.remove();
  destinationMarker.current=null;
  if(!destinationPoint)return;
  const el=document.createElement("div");
  el.className="route-destination-marker";
  el.setAttribute("aria-label","Selected route destination");
  destinationMarker.current=new Marker({element:el}).setLngLat([destinationPoint.longitude,destinationPoint.latitude]).addTo(map);
 },[destinationPoint]);
 useEffect(()=>{
  const map=mapRef.current;
  if(!map||!userLocation)return;
  gpsMarker.current?.remove();
  const el=document.createElement("div");
  el.className="gps-marker";
  el.setAttribute("aria-label","Your current location");
  gpsMarker.current=new Marker({element:el}).setLngLat([userLocation.longitude,userLocation.latitude]).addTo(map);
  map.flyTo({center:[userLocation.longitude,userLocation.latitude],zoom:17,duration:800});
 },[userLocation]);
 useEffect(()=>{
  const map=mapRef.current;
  if(!map||!selectedPlace?.coordinates)return;
  placeMarker.current?.remove();
  const el=document.createElement("div");
  el.className="place-marker-label";
  const dot=document.createElement("span");
  dot.className="place-marker-dot";
  const label=document.createElement("span");
  label.className="place-marker-text";
  label.textContent=selectedPlace.name;
  el.append(dot,label);
  placeMarker.current=new Marker({element:el,anchor:"bottom"}).setLngLat(selectedPlace.coordinates).addTo(map);
  map.flyTo({center:selectedPlace.coordinates,zoom:18,duration:800});
 },[selectedPlace]);
 return <div className="map-canvas" ref={node} aria-label="Interactive FUTO campus map"/>
}
