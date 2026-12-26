import {assets,byId,news,events} from './data';
const price=(id:string)=>{const a=byId(id);return `${a.name} is at ${a.price.toFixed(2)} ${a.unit}, ${a.chg>=0?'up':'down'} ${Math.abs(a.chg).toFixed(2)}% (simulated).`};
const movers=(d:number)=>[...assets].sort((a,b)=>(b.chg-a.chg)*d).slice(0,3).map(a=>`${a.name} ${a.chg.toFixed(2)}%`).join(', ');
export const qa:[string,string|(()=>string)][]=[
['Why is crude oil falling today?',()=>price('WTI')+' In this scenario, diplomatic progress lowers the supply risk premium.'],
['What is the Brent crude price?',()=>price('BRENT')],
['Why does Brent trade above WTI?','Brent is the seaborne benchmark. Transport costs, quality and regional supply shape the spread.'],
['What could influence gold?','Real interest rates, the US dollar, central bank buying and geopolitical stress.'],
['What is the gold price?',()=>price('XAU')],
['Why is silver moving?',()=>price('XAG')+' Silver responds to both precious metal demand and industrial use.'],
['What drives natural gas?','Weather, storage levels, LNG exports and pipeline outages.'],
['How do US rate decisions affect precious metals?','Higher real rates usually pressure gold and silver. Expected cuts tend to support them.'],
['What is happening in the Strait of Hormuz?','It is a key oil transit route. This demo has no live reporting; disruption there would be a major upside risk for crude.'],
['How do OPEC production cuts affect oil?','Cuts tighten supply and tend to support prices, but weak demand or poor compliance can offset them.'],
['What are the top gainers today?',()=>'Top simulated gainers: '+movers(1)+'.'],
['What are the top losers today?',()=>'Top simulated losers: '+movers(-1)+'.'],
['Which events are coming up?',()=>events.slice(0,4).map(e=>`${e[0]} (${e[3]})`).join('; ')+'.'],
['When is the Fed decision?','The sample calendar lists it on 27 Dec. Check an official calendar for real dates.'],
['When is the US inflation report?','The sample calendar lists CPI on 13 Jan.'],
['How is the S&P 500 doing?',()=>price('SPX')],
['How is the NASDAQ doing?',()=>price('IXIC')],
['How is NIFTY 50 doing?',()=>price('NIFTY')],
['What is the USD/INR rate?',()=>price('USDINR')],
['What affects the Indian rupee?','Oil import costs, capital flows, the dollar and RBI intervention.'],
['How does oil affect India?','India imports most of its crude, so higher oil can widen the trade deficit and lift inflation.'],
['What is Bitcoin doing?',()=>price('BTC')],
['What is the copper price?',()=>price('HG')],
['Why is copper called an economic indicator?','It is used widely in construction and manufacturing, so demand often tracks growth.'],
['What affects wheat prices?','Weather, harvests, export restrictions and shipping routes.'],
['What are the main geopolitical risks?',()=>news.filter(n=>n.impact==='High').map(n=>n.title).join('; ')+'. These are sample stories.'],
['Summarise the latest news',()=>news.map(n=>n.title).join('; ')+'.'],
['Give me a market briefing',()=>`${price('WTI')} ${price('XAU')} ${price('SPX')}`],
['What is a safe-haven asset?','An asset investors often buy in stress, such as gold, though it can still fall.'],
['How does a strong dollar affect commodities?','It usually weighs on them, since most are priced in dollars.'],
['How do I create a price alert?','Open Alerts and watchlists, pick an asset, a condition and a price, then select Create alert.'],
['Is this data real?','No. Prices, news and analysis are simulated for demonstration.'],
['What can MarketPulse do?','It links news and events to market exposure, with charts, watchlists, alerts and reports.']];
const stop=new Set('what is the a an of how why do does i to in on are me and it'.split(' '));
const words=(s:string)=>s.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w&&!stop.has(w));
export function answer(q:string){const w=words(q);let best=0,hit:typeof qa[number]|undefined;for(const x of qa){const t=words(x[0]);const s=t.filter(k=>w.includes(k)).length/Math.sqrt(t.length||1);if(s>best){best=s;hit=x}}
return hit&&best>=.5?(typeof hit[1]==='string'?hit[1]:hit[1]()):'I don’t have a prepared answer for that. Pick one of the suggested questions. This demo is not connected to a live AI model.'}
