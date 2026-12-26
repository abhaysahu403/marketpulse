import {useEffect,useRef} from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
export const spots=[{n:'Strait of Hormuz: Gulf diplomacy',at:[26.6,56.3] as [number,number],i:0},{n:'Riyadh: producer group talks',at:[24.7,46.7] as [number,number],i:1},{n:'Washington: rate policy',at:[38.9,-77] as [number,number],i:2},{n:'Suez Canal: shipping delays',at:[30.5,32.3] as [number,number],i:3}];
export default function WorldMap({active,onPick}:{active:number;onPick:(i:number)=>void}){const el=useRef<HTMLDivElement>(null);const map=useRef<L.Map|null>(null);const marks=useRef<L.CircleMarker[]>([]);
useEffect(()=>{const m=L.map(el.current!,{center:[25,20],zoom:2,minZoom:1,scrollWheelZoom:false});map.current=m;
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; OpenStreetMap contributors'}).addTo(m);
marks.current=spots.map((s,i)=>L.circleMarker(s.at,{weight:2}).bindTooltip(s.n).on('click',()=>onPick(i)).addTo(m));
return()=>{m.remove();map.current=null}},[]);
useEffect(()=>{marks.current.forEach((c,i)=>{c.setStyle({color:i===active?'#A58AFF':'#D9A95B',fillOpacity:.8});c.setRadius(i===active?13:8)});map.current?.flyTo(spots[active].at,4,{duration:.8})},[active]);
return <div ref={el} className="worldmap" aria-label="World event map"/>}
