import{useEffect,useRef}from"react";
import{Map as MapLibreMap,Marker,NavigationControl,ScaleControl,setWorkerUrl}from"maplibre-gl";
import workerUrl from"maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import"maplibre-gl/dist/maplibre-gl.css";
setWorkerUrl(workerUrl);
const START={center:[6.990,5.388],zoom:14.3};
export default function MapCanvas({onReady,userLocation,selectedPlace,onStatus,theme="light",pickMode="",onMapPick,originPoint,destinationPoint}){
 const node=useRef(null),mapRef=useRef(null),gpsMarker=useRef(null),placeMarker=useRef(null),originMarker=useRef(null),destinationMarker=useRef(null),lastTheme=useRef(theme);
 useEffect(()=>{
  if(!node.current||mapRef.current)return;
  const map=new MapLibreMap({container:node.current,style:theme==="dark"?"https://tiles.openfreemap.org/styles/dark":"https://tiles.openfreemap.org/styles/liberty",center:START.center,zoom:START.zoom,minZoom:12.8,maxZoom:20,maxPitch:55,renderWorldCopies:false,dragPan:true,cooperativeGestures:false,touchPitch:false});
  mapRef.current=map;map.addControl(new NavigationControl({showCompass:true,showZoom:false}),"top-right");map.addControl(new ScaleControl({unit:"metric",maxWidth:110}),"bottom-left");
  map.once("load",()=>{onStatus?.("ready");onReady?.({zoomIn:()=>map.zoomIn({duration:250}),zoomOut:()=>map.zoomOut({duration:250}),reset:()=>map.flyTo({...START,duration:700})});});
  map.on("error",e=>{if(e?.error){console.warn("Map service:",e.error.message);onStatus?.("degraded");}});
  return()=>{gpsMarker.current?.remove();placeMarker.current?.remove();originMarker.current?.remove();destinationMarker.current?.remove();map.remove();mapRef.current=null;};
 },[onReady,onStatus]);
 useEffect(()=>{
  if(!mapRef.current||!pickMode||!onMapPick)return;
  const handleMapClick=(event)=>onMapPick({longitude:event.lngLat.lng,latitude:event.lngLat.lat});
  mapRef.current.on("click",handleMapClick);
  return()=>{mapRef.current?.off("click",handleMapClick);};
 },[pickMode,onMapPick]);
 useEffect(()=>{
  if(!mapRef.current||lastTheme.current===theme)return;
  lastTheme.current=theme;
  mapRef.current.setStyle(theme==="dark"?"https://tiles.openfreemap.org/styles/dark":"https://tiles.openfreemap.org/styles/liberty");
 },[theme]);
 useEffect(()=>{
  const canvas=mapRef.current?.getCanvas();
  if(canvas)canvas.classList.toggle("map-picking",Boolean(pickMode));
 },[pickMode]);
 useEffect(()=>{
  if(!mapRef.current)return;
  originMarker.current?.remove();originMarker.current=null;
  if(!originPoint)return;
  const el=document.createElement("div");el.className="route-origin-marker";el.setAttribute("aria-label","Selected route starting point");
  originMarker.current=new Marker({element:el}).setLngLat([originPoint.longitude,originPoint.latitude]).addTo(mapRef.current);
 },[originPoint]);
 useEffect(()=>{
  if(!mapRef.current)return;
  destinationMarker.current?.remove();destinationMarker.current=null;
  if(!destinationPoint)return;
  const el=document.createElement("div");el.className="route-destination-marker";el.setAttribute("aria-label","Selected route destination");
  destinationMarker.current=new Marker({element:el}).setLngLat([destinationPoint.longitude,destinationPoint.latitude]).addTo(mapRef.current);
 },[destinationPoint]);
 useEffect(()=>{if(!mapRef.current||!userLocation)return;gpsMarker.current?.remove();const el=document.createElement("div");el.className="gps-marker";el.setAttribute("aria-label","Your current location");gpsMarker.current=new Marker({element:el}).setLngLat([userLocation.longitude,userLocation.latitude]).addTo(mapRef.current);mapRef.current.flyTo({center:[userLocation.longitude,userLocation.latitude],zoom:17,duration:800});},[userLocation]);
 useEffect(()=>{if(!mapRef.current||!selectedPlace?.coordinates)return;placeMarker.current?.remove();const el=document.createElement("div");el.className="place-marker";placeMarker.current=new Marker({element:el}).setLngLat(selectedPlace.coordinates).addTo(mapRef.current);mapRef.current.flyTo({center:selectedPlace.coordinates,zoom:18,duration:800});},[selectedPlace]);
 return <div className="map-canvas" ref={node} aria-label="Interactive FUTO campus map"/>;
}