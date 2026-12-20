// Simulation constants are shared by the offline pilot, renderer and room authority.
// Coordinates are metres around a compacted, fictional launch complex. North is -Z.
export const STEP = 1 / 30;
export const YEAR = 2086;
export const MODES = {
  practice: {name:'地月試飛', time:'約 3 分鐘', factor:.35, goal:'降落月面，完成冰礦補給', solo:true},
  sprint: {name:'快速競速', time:'約 8 分鐘', factor:.24, goal:'搶先抵達適合移居的星球'},
  expedition: {name:'標準遠征', time:'約 30 分鐘', factor:1, goal:'規劃整條移居航線，率先降落'}
};
export const SHIP_NAMES=['逐光','潮汐','鵲橋','夜航','微明','迴聲','日冕','稜鏡'];
export const COLOURS=['#ffc677','#77dffd','#ffa590','#a8eda7','#b8a3ff','#f693c5','#e1e98b','#d2e2f7'];
export const MODULES={
  tank:{name:'遠航油箱',desc:'起飛多 24 單位燃料，橫移慢 12%',tag:'推進'},
  cell:{name:'高容電池',desc:'初始電力提高 25，容量提高 20',tag:'電力'},
  miner:{name:'冰礦精煉器',desc:'製油多 15 單位，用電減半',tag:'補給'},
  armour:{name:'陶瓷裝甲',desc:'碰撞傷害減少 45%，油耗多 6%',tag:'防護'},
  lab:{name:'隔離實驗艙',desc:'安全回收異形樣本與食物',tag:'生物'},
  scan:{name:'光譜雷達',desc:'解鎖一筆光譜，比對時間減半',tag:'探索'}
};
export const PRESETS=[
  {name:'遠航型',parts:['tank','cell']},
  {name:'採集型',parts:['miner','lab']},
  {name:'勘測型',parts:['scan','armour']}
];
export const has=(p,key)=>p.parts.includes(key);
export const maxFuel=p=>has(p,'tank')?124:100;
export const maxPower=p=>has(p,'cell')?120:100;
export const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export const mix=(a,b,k)=>a+(b-a)*k;
export const approach=(a,b,rate,dt)=>mix(a,b,1-Math.exp(-rate*dt));
export const sq=(x)=>x*x;
export const norm=(x,z)=>Math.sqrt(x*x+z*z);
export const fmtTime=(sec)=>{
  sec=Math.max(0,Math.floor(sec));
  return String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
};
export function rand(seed) {
  let s=seed|0;
  return ()=>{
    s=(s+0x6D2B79F5)|0;
    let t=Math.imul(s^(s>>>15),1|s);
    t=(t+Math.imul(t^(t>>>7),61|t))^t;
    return ((t^(t>>>14))>>>0)/4294967296;
  };
}
export const NODE={
  earth:{name:'地球',en:'EARTH',icon:'E',x:.09,y:.52,stage:0,colour:'#62b8ef'},
  moon:{name:'月球南極',en:'LUNA',icon:'L',x:.207,y:.49,stage:1,colour:'#cad5de'},
  mars:{name:'火星',en:'MARS',icon:'M',x:.343,y:.25,stage:2,colour:'#ffa47e'},
  titan:{name:'泰坦',en:'TITAN',icon:'T',x:.344,y:.743,stage:2,colour:'#e5bb76'},
  echo:{name:'失聯船團',en:'ECHO',icon:'!',x:.47,y:.437,stage:3,colour:'#bb9bff'},
  haven:{name:'翠海星',en:'MIRAGE',icon:'H',x:.593,y:.65,stage:4,colour:'#70e6b6'},
  void:{name:'黑洞外緣',en:'UMBRA',icon:'U',x:.735,y:.45,stage:5,colour:'#ffb972'},
  a:{name:'雲岬',en:'NIMBUS',icon:'A',x:.876,y:.185,stage:6,colour:'#96e4e7'},
  b:{name:'暮灣',en:'VESPER',icon:'B',x:.926,y:.505,stage:6,colour:'#b3d89b'},
  c:{name:'澄淵',en:'THALASSA',icon:'C',x:.86,y:.805,stage:6,colour:'#e6b997'}
};
export const WORLDS=['a','b','c'];
export const isFinal=(id)=>WORLDS.includes(id);
export const SITES={
  launch:{name:'07 號發射台',x:0,z:1,r:15,y:5.0,code:'07',note:'登船組裝'},
  battery:{name:'低地電池站',x:-48,z:29,r:8,y:.79,code:'A',note:'電力 +10'},
  ridge:{name:'高地備援站',x:77,z:-36,r:9,y:1.66,code:'B',note:'電力 +10'},
  pack:{name:'維生倉庫',x:38,z:62,r:8,y:2.34,code:'C',note:'維生 +5 分'}
};
export const spawn=(id)=>({x:0+(id===0?0:(id%2?1:-1)*Math.ceil(id/2)*2.1),z:52+id%3*1.6});
export const BARRIERS=[
  [-22,-16,7.1],[24,-16,5.1],[-20,4,2.1],[25,5,3.6],
  [-26,36,3.5],[-26,46,3.5],[28,27,5.2],[29,15,3.6],
  [41,-18,4.3],[41,-29,4.3],[41,-40,4.3],
  [-56,-31,8],[-74,-37,9.2],[-81,11,6.4],
  [51,43,3.9],[51,34,3.9],[-17,75,5.4],[19,80,6.0]
];
export function walkHeight(x,z){
  // Above the measured coastal DEM, roads, ramps and raised hardware are local additions.
  const field=1.35+.41*Math.sin(x*.052+z*.029)+.3*Math.cos(z*.064)+.17*Math.sin(.12*x+.05*z);
  const slab=Math.max(Math.abs(x)-17,Math.abs(z)-19),head=clamp(1-slab/19,0,1);
  const causeway=clamp(1-(Math.abs(x)-6)/5,0,1)*clamp(1-(z-76)/14,0,1)*clamp((z-10)/9,0,1);
  let h=mix(field,5,Math.max(head,causeway));
  for(const id of ['battery','ridge','pack']){
    const s=SITES[id],d=norm(x-s.x,z-s.z);
    h=mix(h,s.y,clamp((17-d)/9,0,1));
  }
  return h;
}
export const waterAt=(clock)=>Math.min(3.75,.20+clock*.0093);
export const tideClosed=(id,clock)=>waterAt(clock)>=SITES[id].y;
export const atSite=(p,id)=>{
  const s=SITES[id];
  return norm(p.x-s.x,p.z-s.z)<s.r;
};
export function closestSite(p){
  let best=1e9,near=null;
  for(const [k,s] of Object.entries(SITES)){
    const d=norm(p.x-s.x,p.z-s.z);
    if(d<s.r&&d<best){best=d;near=k}
  }
  return near;
}
// Nominal navigation time (seconds on the expedition clock), propellant, rock density.
export const ROUTES={
  earth:{moon:[175,8,.64,'沿地月轉移軌道，收集冰礦']},
  moon:{mars:[232,16,.76,'紅沙維修站，能修復船殼'],titan:[257,19,.86,'借道土星環，能大量製油'],echo:[392,36,1.28,'穿越碎片密集區，直接追蹤求救訊號']},
  mars:{echo:[203,13,.83,'追蹤求救訊號，爭取物資'],haven:[412,31,1.1,'繞開失聯船團，直飛生物圈']},
  titan:{echo:[186,11,.7,'追蹤求救訊號，爭取物資'],haven:[397,26,1.02,'繞開失聯船團，直飛生物圈']},
  echo:{haven:[236,14,.98,'進入外星生物圈，補充糧食']},
  haven:{void:[330,22,1.08,'穿越輻射帶，尋找引力裂隙']},
  void:{a:[366,18,.79,'靠近雲岬，檢查降落條件'],b:[366,18,.79,'靠近暮灣，檢查降落條件'],c:[366,18,.79,'靠近澄淵，檢查降落條件']}
};
export function route(p,to){
  if(isFinal(p.node)&&isFinal(to)&&p.node!==to)return [131,9,.6,'前往另一顆候選星'];
  return ROUTES[p.node]?.[to];
}
export function choices(p){
  return isFinal(p.node)?WORLDS.filter(w=>w!==p.node):Object.keys(ROUTES[p.node]||{});
}
export function projectedFuel(p,to){
  const spec=route(p,to);
  return spec?spec[1]*(has(p,'armour')?1.06:1):0;
}
export function nominalTime(p,to){
  const data=route(p,to);
  return data?data[0]:0;
}
export function rankValue(p){
  if(p.phase==='winner')return 8;
  if(p.phase==='crash')return -1;
  if(p.phase==='ground')return Math.max(.001,.08-norm(p.x,p.z)*.0008);
  if(p.phase==='fit')return .095;
  if(p.phase==='ascend')return .1+.29*clamp(p.h/110000,0,1);
  let v=NODE[p.node]?.stage??0;
  if(p.phase==='cruise'){
    let to=NODE[p.to].stage;
    const start=p.node==='earth'?.39:v;
    v=start+(to-start)*p.distance/Math.max(1,p.length);
    if(isFinal(p.node))v=5.9+.1*p.distance/p.length;
  }
  if(p.phase==='land')v+=.27*(1-p.h/p.startH);
  if(p.phase==='station'&&p.node==='moon')v+=.28;
  if(p.phase==='station'&&isFinal(p.node))v=5.87;
  return v;
}
export const phaseName={ground:'地面整備',fit:'組裝飛船',ascend:'離開地球',cruise:'深空巡航',station:'停靠',land:'下降進場',crash:'重飛準備',winner:'成功落地'};
export function describe(p){
  if(p.phase==='cruise')return '飛往'+NODE[p.to].name;
  if(p.phase==='station')return NODE[p.node].name;
  if(p.phase==='land')return NODE[p.node].name+'降落';
  return phaseName[p.phase]||'';
}
export const emptyInput=()=>({x:0,z:0,boost:false,brake:false});
export function sanitizeInput(inp){
  const axis=v=>typeof v==='number'&&Number.isFinite(v)?Math.round(clamp(v,-1,1)*1000)/1000:0;
  return {x:axis(inp?.x),z:axis(inp?.z),boost:inp?.boost===true,brake:inp?.brake===true};
}


// The deck can stay open in the tutorial, so pilots can explore the coast at leisure.
export const launchWindow=mode=>mode==='practice'?0:mode==='sprint'?100:240;
export function noticeOfFlood(id,simTime,factor){
  if(id==='launch')return Infinity;
  const level=SITES[id].y;
  return Math.max(0,((level-.20)/.0093-simTime)*factor);
}
export function boundary(p){
  return p.x< -135||p.x>130||p.z< -114||p.z>139;
}
export const launchLeft=(g,p)=>Math.max(0,launchWindow(g.mode)-(g.clock-p.groundSince));
