import {BARRIERS,SITES,clamp,norm} from './world.js';
// A small visibility graph finds a way around tanks even from a flooded perimeter.
const goal=SITES.launch;
function clear(a,b){
  const dx=b.x-a.x,dz=b.z-a.z,L=dx*dx+dz*dz;
  for(const [x,z,r] of BARRIERS){
    const t=L>0?clamp(((x-a.x)*dx+(z-a.z)*dz)/L,0,1):0;
    if(t===0&&L>0)continue;
    if(norm(a.x+t*dx-x,a.z+t*dz-z)<r+.84)return false;
  }
  return true;
}
let graph;
function init(){
  const points=[goal];
  for(const [x,z,r] of BARRIERS)for(let j=0;j<8;j++){
    const a=j*Math.PI/4;
    const p={x:x+Math.cos(a)*(r+2.83),z:z+Math.sin(a)*(r+2.83)};
    if(BARRIERS.every(([x,z,r])=>norm(x-p.x,z-p.z)>r+1.49))points.push(p);
  }
  const cost=points.map((p,i)=>i?Infinity:0),seen=new Set();
  for(let k=0;k<points.length;k++){
    let n=-1,v=Infinity;
    for(let j=0;j<points.length;j++)if(!seen.has(j)&&cost[j]<v){n=j;v=cost[j]}
    if(n<0)break;
    seen.add(n);
    const a=points[n];
    for(let i=1;i<points.length;i++){
      const b=points[i],len=norm(a.x-b.x,a.z-b.z);
      if(v+len>=cost[i]||!clear(a,b))continue;
      cost[i]=v+len;
    }
  }
  return {points,cost};
}
export function walkTarget(p){
  if(clear(p,goal))return goal;
  const {points,cost}=graph||=init();
  let best=Infinity,next=null;
  for(let i=1;i<points.length;i++){
    const b=points[i],d=norm(b.x-p.x,b.z-p.z);
    if(d<1.25||d+cost[i]>=best||!clear(p,b))continue;
    best=d+cost[i];next=b;
  }
  return next||goal;
}
