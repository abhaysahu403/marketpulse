import {useSyncExternalStore} from 'react';
import {assets} from './data';
const base=assets.map(a=>({price:a.price,chg:a.chg})),drift=assets.map(()=>0),subs=new Set<()=>void>();
let version=0,paused=false;
setInterval(()=>{if(paused||document.hidden)return;assets.forEach((a,i)=>{drift[i]=Math.max(-.004,Math.min(.004,drift[i]+(Math.random()-.5)*.0012));a.price=base[i].price*(1+drift[i]);a.chg=base[i].chg+drift[i]*100});version++;subs.forEach(f=>f())},3000);
export const setPaused=(p:boolean)=>{paused=p};
export const useTick=()=>useSyncExternalStore(f=>{subs.add(f);return()=>{subs.delete(f)}},()=>version);
