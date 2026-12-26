import {Component,useEffect,useRef,useState,type ReactNode} from 'react';
import {assets,byId,events,news} from './data';
import {useTick} from './live';
export class Boundary extends Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return{failed:true}}render(){return this.state.failed?<div className="panel">This section stopped working. <button onClick={()=>this.setState({failed:false})}>Reload section</button></div>:this.props.children}}
export function Toasts(){const tick=useTick();const[msg,set]=useState('');const seen=useRef(new Set<number>());
useEffect(()=>{try{if(JSON.parse(localStorage.getItem('mp-settings')??'{}').notify===false)return;for(const x of JSON.parse(localStorage.getItem('mp-alerts')??'[]')){const p=byId(x.a).price;if(x.on&&!seen.current.has(x.id)&&(x.dir==='above'?p>x.v:p<x.v)){seen.current.add(x.id);set(`Alert: ${byId(x.a).name} is ${x.dir} ${x.v} (simulated)`)}}}catch{}},[tick]);
return msg?<div className="toast" role="status">{msg}<button onClick={()=>set('')}>Dismiss</button></div>:null}
export function Brief(){const s=[...assets].sort((a,b)=>b.chg-a.chg);const top=s[0],low=s[s.length-1];
return <div className="brief">{[['Top gainer',`${top.name} +${top.chg.toFixed(2)}%`],['Top loser',`${low.name} ${low.chg.toFixed(2)}%`],['High-impact stories',String(news.filter(n=>n.impact==='High').length)],['Next event',`${events[0][0]}, ${events[0][3]}`]].map(x=><div key={x[0]}><small>{x[0]}</small><b>{x[1]}</b></div>)}</div>}
