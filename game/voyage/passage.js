// A 3 × 3 lattice of lanes, fixed intersection times, continuous ship motion.
// An unpiloted run remains in the centre. The server projects the position at
// a gate's own timestamp even after a restart or a long network stall.
export const keys=['q','w','e','a','s','d','z','x','c'];
export const lanePoint=i=>({x:i%3-1,y:1-Math.floor(i/3)});
export const centre=4;
export const cargoes={
  fuel:{name:'燃料',short:'油',amount:5,limit:100},
  power:{name:'電力',short:'電',amount:8,limit:100},
  cargo:{name:'貨物',short:'貨',amount:7,limit:120}
};
export function passage(start,end,number){
  let seed=(number+start%2147483647)>>>0;
  const random=n=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return Math.floor(seed/4294967296*n);
  };
  const waves=[];
  for(let i=0;i<6;i++){
    const options=[0,1,2,3,5,6,7,8];
    for(let k=options.length-1;k>0;k--){
      const next=random(k+1);[options[k],options[next]]=[options[next],options[k]];
    }
    const lanes=Array(9).fill('');
    lanes[options[0]]='cargo';
    lanes[options[1]]=i%2?'power':'fuel';
    for(const id of options.slice(2,i>=3?6:5))lanes[id]='rock';
    waves.push({at:Math.round(start+(end-start)*(5+4.3*i)/30),lanes});
  }
  return {waves,gate:0,next:waves[0].at,heading:centre,x:0,y:0,when:start,settle:start,
    hits:0,impacts:0,earned:{cargo:0,fuel:0,power:0},last:''};
}
export function shipPosition(route,now){
  const dest=lanePoint(route.heading),span=route.settle-route.when;
  const u=span>0?Math.max(0,Math.min(1,(now-route.when)/span)):1;
  const linear=u*u*(3-2*u),vel=span>0?6000*u*(1-u)/span:0;
  return {x:route.x+(dest.x-route.x)*linear,y:route.y+(dest.y-route.y)*linear,
    vx:(dest.x-route.x)*vel,vy:(dest.y-route.y)*vel};
}
export function steer(route,heading,now){
  const pos=shipPosition(route,now),dest=lanePoint(heading);
  const travel=Math.hypot(dest.x-pos.x,dest.y-pos.y);
  Object.assign(route,{x:pos.x,y:pos.y,heading,when:now,settle:now+Math.round(150+travel*810)});
}
export function transit(p,route){
  const wave=route.waves[route.gate],now=wave.at,at=shipPosition(route,now);
  let event='';
  for(let i=0;i<wave.lanes.length;i++){
    const dest=lanePoint(i);
    const d=Math.hypot(at.x-dest.x,at.y-dest.y);
    if(d<=.405)event=wave.lanes[i];
  }
  if(event==='rock'){
    const hurt=p.rig==='armour'?9:14;
    p.hp-=hurt;route.impacts++;
    route.last='擦撞隕石　−'+hurt+' 船殼';
  }else if(event){
    const q=cargoes[event],n=Math.min(q.amount,q.limit-p[event]);
    route.hits++;route.earned[event]+=n;p[event]+=n;
    route.last=n?'穿過補給環　+'+n+' '+q.name:q.name+'已滿';
  }else route.last=route.heading===centre?'中央航道安全':'錯過補給環';
  route.gate++;
  route.next=route.waves[route.gate]?.at||0;
  steer(route,centre,now);
  return event;
}
export function yieldText(route){
  if(!route||!route.hits&&!route.impacts)return '';
  const signs=Object.entries(route.earned).filter(([key,n])=>n).map(([key,n])=>'+'+n+' '+cargoes[key].short);
  return '　·　穿環 '+route.hits+' / 6　'+signs.join(' ')+(route.impacts?'　擦撞 '+route.impacts:'');
}
