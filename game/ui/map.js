import {NODE,SITES,WORLDS,ROUTES,describe,COLOURS,phaseName,fmtTime,clamp,mix,tideClosed,noticeOfFlood,MODES} from '../core/world.js';
import {esc,num,ico,iconButton,byId} from './icons.js';
import {PLANET_DATA} from '../core/services.js';

export function mapWindow(state,online){
  return `<div class="modal atlasWrap"><section class="atlas">
    <header class="mapHead"><div><div class="subhead"><i></i> NAVIGATION</div><h2>遠征星圖</h2></div>
      <div class="navTabs" data-tabs><button data-act="chart" data-value="route">航線</button><button data-act="chart" data-value="earth">發射場</button>
      <button data-act="observe" data-value="catalog">星表</button></div>
      ${iconButton('close','close','關閉星圖（M）')}</header>
    <div class="mapBody">
      <div class="starPanel"><div id="mapArea"><canvas id="galaxy"></canvas></div><div id="legend"></div></div>
      <aside class="roster"><div><h3>船長位置</h3><span class="code" id="mapTime"></span></div>
        <div id="fleet"></div></aside>
    </div>
    <footer><span>${online?'連線航程持續進行':'單人航程已暫停'}</span><div>${ico('radar')} 位置依航線進度示意</div><button data-act="close" class="secondary">返回駕駛</button></footer>
  </section></div>`;
}
const light='#d6ecff',amber='#ffc06c';
function path(c,x,y,x1,y1,w,color,dash=[]){
  c.setLineDash(dash);c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);
  c.strokeStyle=color;c.lineWidth=w;c.stroke();c.setLineDash([]);
}
function dot(c,x,y,r,color,border=false){
  c.beginPath();c.arc(x,y,r,0,2*Math.PI);
  if(!border){c.fillStyle=color;c.fill()}else{c.strokeStyle=color;c.stroke()}
}
function txt(c,text,x,y,color,size,font='system-ui',weight=540){
  c.font=weight+' '+size+'px '+font;c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y);
}
function drawRoute(c,w,h,p,g){
  const scale=Math.min(1.35,Math.max(.74,Math.min(w/636,h/328)));
  const pos=id=>{
    const target=NODE[id];
    if(w<420)return [19+(w-39)*target.x+Math.sin(target.y*21)*3,10+(h-29)*target.y];
    return [13+(w-37)*target.x,8+(h-36)*target.y];
  };
  for(const [from,table] of Object.entries(ROUTES)){
    const [x,y]=pos(from);
    for(const to of Object.keys(table)){
      const [a,b]=pos(to);
      const travelled=p.completed.includes(from)&&p.completed.includes(to);
      const active=p.node===from&&p.to===to;
      path(c,x,y,a,b,active?2.7:travelled?1.75:1.15,active?amber:travelled?'#86ddf7':'#51728e',active||travelled?[]:[3,4]);
    }
  }
  if(WORLDS.includes(p.node)&&p.to)path(c,...pos(p.node),...pos(p.to),2.1,amber);
  for(const [id,n] of Object.entries(NODE)){
    const [x,y]=pos(id),r=scale*(id==='earth'?14:id==='void'?13:id==='moon'?7.4:10.7);
    const selected=p.node===id||p.to===id;
    const glow=c.createRadialGradient(x,y,0,x,y,r*2.85);
    glow.addColorStop(0,n.colour+'7c');glow.addColorStop(1,n.colour+'00');dot(c,x,y,r*2.85,glow);
    const grad=c.createRadialGradient(x-r*.51,y-r*.56,.09*r,x,y,r*1.31);
    grad.addColorStop(0,'#e1eff5');grad.addColorStop(.33,n.colour);grad.addColorStop(.88,'#102533');
    if(id==='titan'||id==='void'){
      c.save();c.translate(x,y);c.rotate(-.34);c.scale(1,.29);c.lineWidth=3;dot(c,0,0,r*1.65,n.colour,true);c.restore();
    }
    dot(c,x,y,r,id==='void'?'#060913':grad);
    if(id==='void'){c.lineWidth=2;dot(c,x,y,r,n.colour,true)}
    if(selected){c.lineWidth=1.26;dot(c,x,y,r+6,amber,true)}
    const s=clamp(w/42,9,14.4);
    const label=w<430?id==='moon'?'月球':id==='echo'?'船團':id==='void'?'黑洞':n.name:n.name;
    const dy=w<420&&['moon','echo'].includes(id)?-1:1;
    txt(c,label,x,y+dy*(r+16),selected?amber:light,s);
    if(WORLDS.includes(id)){
      const good=p.known[id]===0,bad=p.known[id]>0;
      txt(c,good?'✓':bad?'×':'?',x,y,'#071322',13,'Barlow',750);
    }
  }
  const points=[];
  for(const q of g.map){
    let xy=pos(q.phase==='crash'?'earth':q.node);
    if(q.phase==='ascend'||q.phase==='cruise'){
      const [x,y]=pos(q.phase==='ascend'?'moon':q.to);
      const k=q.phase==='ascend'?.31*q.h/110000:q.node==='earth'?.31+.69*q.distance/q.length:q.distance/q.length;
      xy=[mix(xy[0],x,k),mix(xy[1],y,k)];
    }
    // Pick a free label around the actual position, even when eight ships share a dock.
    let px=xy[0],py=xy[1]-25;
    const candidates=[];
    for(let iy=0;iy<5;iy++)for(let ix=-4;ix<=4;ix++){
      const gap=20.5;
      const x=xy[0]+gap*ix,y=xy[1]-26-iy*gap;
      const valid=x>=11&&x<=w-11&&y>=12&&y<h-12;
      if(valid)candidates.push({x,y,cost:Math.hypot(ix,iy*1.38)});
      const y2=xy[1]+48+gap*iy;
      if(x>=11&&x<=w-11&&y2<h-11)candidates.push({x,y:y2,cost:2.35+Math.hypot(ix,iy*1.38)});
    }
    for(const b of candidates.sort((a,b)=>a.cost-b.cost)){
      if(points.some(q=>Math.hypot(q.x-b.x,q.y-b.y)<19.5))continue;
      if(Object.keys(NODE).some(id=>{
        const [x,y]=pos(id);
        return Math.hypot(x-b.x,y-b.y)<17||Math.abs(x-b.x)<23&&Math.abs(y+23-b.y)<13;
      }))continue;
      px=b.x;py=b.y;break;
    }
    points.push({x:px,y:py});
    path(c,px,py,xy[0],xy[1]-6,.7,COLOURS[q.id]+'b5');
    dot(c,px,py,8,COLOURS[q.id]);
    if(q.id===p.id){c.lineWidth=1.4;dot(c,px,py,10,'#fff',true)}
    txt(c,q.id+1,px,py,'#080f16',11,'Barlow',700);
  }
}
function drawCoast(c,w,h,p,g,yaw){
  const z=Math.min((w-56)/287,(h-31)/265);
  const x0=w*.5,z0=h*.47;
  const loc=(x,y)=>[x*z+x0,y*z+z0];
  c.strokeStyle='#395a70';c.lineWidth=1;
  c.strokeRect(...loc(-137,-116),269*z,257*z);
  c.fillStyle='#a3cbe220';
  c.fillRect(...loc(-7,8),14*z,71*z);c.fillRect(...loc(-19,-19),38*z,39*z);
  txt(c,'N',x0,z0-104*z,'#d6edff88',12,'Barlow',700);
  for(const [k,site] of Object.entries(SITES)){
    const [x,y]=loc(site.x,site.z),closed=tideClosed(k,g.simTime);
    const ink=closed?'#ff8f75':k==='launch'?amber:'#8ae1ff';
    dot(c,x,y,Math.max(9,site.r*z),ink+'44');
    dot(c,x,y,Math.max(9,site.r*z),ink,true);
    txt(c,closed?'×':site.code,x,y,ink,13,'Barlow',700);
    const dx=k==='battery'?-30:k==='launch'?0:38;
    const dy=k==='pack'?26:-30;
    const name=k==='launch'?'發射台':(closed?'淹水':site.note);
    txt(c,name,x+dx,y+dy,ink,12);
    if(!closed&&k!=='launch')txt(c,fmtTime(noticeOfFlood(k,g.simTime,g.factor)),x+dx,y+dy+14,light,11,'Barlow');
  }
  for(const q of g.map){
    if(!['ground','fit'].includes(q.phase))continue;
    const [x,y]=loc(q.x,q.z);
    dot(c,x,y,q.id===p.id?7:5.7,COLOURS[q.id]);
    if(q.id===p.id){
      path(c,x,y,x-Math.sin(yaw)*23,y-Math.cos(yaw)*23,2,amber);c.lineWidth=1;dot(c,x,y,10,'#fff',true);
    }
    txt(c,q.id+1,x,y,'#030f1a',10,'Barlow');
  }
}
export function updateMap(g,tab,yaw,t){
  const canvas=byId('galaxy');if(!canvas)return;
  const r=canvas.getBoundingClientRect();
  const w=Math.ceil(r.width),h=Math.ceil(r.height),dpr=Math.min(2,devicePixelRatio);
  if(!w||!h)return;
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  }
  const c=canvas.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
  const p=g.self;
  for(const b of document.querySelectorAll('[data-act=chart]'))b.setAttribute('aria-pressed',String(tab===b.dataset.value));
  if(tab==='earth')drawCoast(c,w,h,p,g,yaw);else drawRoute(c,w,h,p,g);
  let html='';
  const list=[...g.map].sort((a,b)=>b.progress-a.progress||a.id-b.id);
  for(const q of list){
    const me=q.id===p.id;
    const note=q.phase==='ground'?Math.ceil(Math.hypot(q.x,q.z-1))+' m':q.phase==='cruise'?Math.round(q.distance/q.length*100)+'%':q.phase==='ascend'?Math.round(q.h/1000)+' km':'';
    html+=`<div class="fleeter ${me?'mine':''}"><i style="--color:${COLOURS[q.id]}">${q.id+1}</i><div><b>${esc(q.name)}</b>
      <small>${describe(q)} ${note}</small></div><em>${me?'你':q.bot?'電腦':q.sub?'代駕':'玩家'}</em></div>`;
  }
  if(byId('fleet').cache!==html){byId('fleet').innerHTML=html;byId('fleet').cache=html}
  byId('mapTime').textContent=fmtTime(g.clock);
  const legend=tab==='route'?WORLDS.map(id=>`<div class="targetResult"><b>${NODE[id].name}</b> <small class="${p.known[id]===0?'green':p.known[id]?'red':''}">${PLANET_DATA[p.known[id]]?.tag||'光譜未知'}</small></div>`).join(''):'<small>數字為船長編號　·　站點下方為淹水倒數　·　北方在上</small>';
  if(byId('legend').cache!==legend){byId('legend').innerHTML=legend;byId('legend').cache=legend}
}
