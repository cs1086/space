import {advance,createGame} from '../game/core/game.js';
import {fmtTime,STEP} from '../game/core/world.js';
const runs=Number(process.argv[2]||16),base=Number(process.argv[3]||1200);
const quantile=(xs,q)=>[...xs].sort((a,b)=>a-b)[Math.floor((xs.length-1)*q)];
for(const mode of ['practice','sprint','expedition']){
 const samples=[],via={},seen={},causes={},winners={};let min=1e6,max=0,troubled=0;
 for(let i=0;i<runs;i++){
  const g=createGame({mode,seed:base+i*29});
  g.pilots[0].sub=true;
  for(let tick=0;tick<3300/STEP&&!g.ended;tick++)advance(g);
  if(!g.ended)throw Error('Unresolved race '+g.seed+' '+g.pilots.map(p=>[p.phase,p.node,p.job?.id,p.lastReason]).join('; '));
  const w=g.pilots[g.winners[0]];
  const key=w.completed.join(' / ');
  via[key]=(via[key]||0)+1;
  if(w.routeMode==='rift'&&w.shift<0)troubled++;
  winners[w.routeMode]=(winners[w.routeMode]||0)+1;
  for(const p of g.pilots){
   for(const v of p.completed)seen[v]=(seen[v]||0)+1;
   if(p.lastReason)causes[p.lastReason]=(causes[p.lastReason]||0)+1;
  }
  samples.push(g.winnerTime);min=Math.min(min,g.winnerTime);max=Math.max(max,g.winnerTime);
 }
 console.log(JSON.stringify({mode,runs,base,step:STEP,median:fmtTime(quantile(samples,.5)),p10:fmtTime(quantile(samples,.1)),p90:fmtTime(quantile(samples,.9)),min:fmtTime(min),max:fmtTime(max),winners,nearWins:troubled,causes,visits:seen}));
}

