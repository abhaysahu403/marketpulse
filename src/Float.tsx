import {useEffect,useRef,useState} from 'react';
import {Bot,X,Send} from 'lucide-react';
import {qa,answer} from './qa';
export default function Float(){const[open,set]=useState(false);const[t,setT]=useState('');const[busy,setBusy]=useState(false);const[log,setLog]=useState<{me:boolean;text:string}[]>([]);const end=useRef<HTMLDivElement>(null);const timer=useRef(0);
useEffect(()=>{end.current?.scrollIntoView({block:'nearest'})},[log,busy,open]);useEffect(()=>()=>clearTimeout(timer.current),[]);
const send=(q:string)=>{if(!q.trim()||busy)return;setLog(l=>[...l,{me:true,text:q}]);setT('');setBusy(true);timer.current=window.setTimeout(()=>{setLog(l=>[...l,{me:false,text:answer(q)}]);setBusy(false)},700)};
const tips=qa.filter(x=>x[0].toLowerCase().includes(t.toLowerCase()));
return <>{open&&<div className="chat" role="dialog" aria-label="AI assistant"><b>MarketPulse AI</b><small>Prepared demo answers, {qa.length} questions</small><div className="log">{log.map((m,i)=><p key={i} className={m.me?'me':'reply'}>{m.text}</p>)}{busy&&<p className="reply">Analysing…</p>}<div ref={end}/></div><div className="tips">{tips.map(x=><button key={x[0]} onClick={()=>send(x[0])}>{x[0]}</button>)}</div><form onSubmit={e=>{e.preventDefault();send(t)}}><input aria-label="Ask a question" value={t} onChange={e=>setT(e.target.value)} placeholder="Type to search or ask"/><button aria-label="Send"><Send size={16}/></button></form></div>}
<button className="fab" aria-label={open?'Close assistant':'Open AI assistant'} onClick={()=>set(!open)}>{open?<X/>:<Bot/>}</button></>}
