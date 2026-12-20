import * as T from 'three';
import {makeShip} from '../graphics/ship.js';
import {textures} from '../graphics/assets.js';
import {Lanes} from '../graphics/debris.js';
import {clamp} from '../core/world.js';
import {lanePoint,shipPosition,cargoes,keys} from './passage.js';
import {code,systemName} from './shared.js';
import {clock,button,pair} from './components.js';

const SPACING=21.6,SPEED=.069;
function obstacles(j){
  const objects=[];
  for(const wave of j.route.waves){
    const rocks=[];
    let index=0;
    for(const [i,name] of wave.lanes.entries()){
      const pt=lanePoint(i),x=pt.x*SPACING,y=pt.y*SPACING;
      if(name==='rock')rocks.push({x,y,shape:(i+index)%6,radius:6.1+i%4*.47,rot:wave.at%32,spin:.11+i*.024});
      else if(name){
        objects.push({x,y,distance:(wave.at-j.start)*SPEED,kind:name==='cargo'?'slip':name==='power'?'charge':'fuel',rocks:index?[]:rocks});
        index++;
      }
    }
  }
  return objects;
}
export class Corridor{
  constructor(v){
    this.v=v;
    const scene=this.scene=new T.Scene();
    scene.environment=v.env;scene.environmentIntensity=.69;
    this.sun=new T.DirectionalLight(0xffeed4,3.7);
    this.sun.position.set(-.56,.75,.33);
    this.light=new T.PointLight(0x3a99ff,82,40);
    scene.add(this.sun,this.light,new T.HemisphereLight(0xc8ecff,0x677495,1.08));
    this.ship=makeShip(0);scene.add(this.ship);
    this.ship.setParts(['tank','cell']);
    textures('surface',true).then(data=>{this.lanes=new Lanes(this.scene,data)}).catch(()=>{});
  }
  paint(g,t){
    const j=g.me.job,path=j.route,now=g.now(),v=this.v;
    const u=v.sky.prepare(v.renderer,t),age=clamp(now-j.start,0,j.end-j.start);
    const frac=age/(j.end-j.start);
    if(this.id!==j.start){
      this.id=j.start;this.objects=obstacles(j);
      this.ship.setParts([{rail:'lab',armour:'armour',survey:'scan',saver:'miner'}[g.me.rig]||'tank','cell']);
    }
    const a=shipPosition(path,now);
    const x=a.x*SPACING,y=a.y*SPACING;
    const p={x,y,distance:age*SPEED,cursor:Math.max(0,path.gate*2-1)};
    u.gaze.value.set(g.me.sector*.31+.0011*x,g.me.sector*.071+y*.0016);
    u.sunDir.value.set(-.66,.7,.35);u.high.value=.42;
    u.warp.value=v.reduce?.15:.6;
    if(!g.me.sector&&frac<.45){
      const radius=1.4-frac*2.81;
      u.worldPos.value.set(.21,-radius-.137-frac*1.31,radius);
      u.crisis.value=.87;
    }
    const fromRift=j.type==='rift';
    if(!fromRift){
      u.planet.value.set(-.19*Math.min(1.9,v.aspect)-x*.002,.195-y*.001,.048+.24*frac**3);
      u.mode.value=j.sector%4+1;
    }
    v.sky.draw(v.renderer);
    if(fromRift)g.sky.lens.draw(v,t,.5,.59,.51+frac*1.27);
    this.lanes?.update(t*.93,p,this.objects);
    const ship=this.ship,cam=v.camera(v.vertical?73:64,.5,.50,.25,1850);
    ship.position.set(x,y,0);
    ship.scale.setScalar(v.vertical?.52:.6);
    ship.rotation.set(.10*a.vy,-.16*a.vx,-.37*a.vx,'YXZ');
    ship.run(t,1.16+Math.hypot(a.vx,a.vy)*.21);
    this.light.position.set(x,y-4,5);
    const zoom=v.vertical?32:26;
    cam.position.set(x*.82-a.vx*1.4,y*.85+5-a.vy*.78,zoom);
    cam.lookAt(x*.77,y*.77+2,-36);
    cam.rotateZ(-a.vx*.02);
    v.foreground(this.scene);
  }
}
export function deck(g){
  const j=g.me.job,r=j.route,i=r.gate,wave=r.waves[i];
  return `<div class="instrument">
    <b>${j.type==='rift'?'裂隙穿越':'躍遷航道'}　→　${code(j.sector)}</b>
    <span>${wave?'補給環 '+(i+1)+' / 6　'+clock(wave.at):'離開航道'}</span>
    <small>${r.last||'維持中央可安全通過'}</small></div>
    ${wave?`<div class="stick">${wave.lanes.map((cell,n)=>{
      const item=cargoes[cell];
      const label=item?item.short+'+'+item.amount:cell==='rock'?'隕石':n===4?'中央':'·';
      return `<button data-k="lane" data-v="${n}" class="lane ${cell}" aria-pressed="${r.heading===n}">
        <small>${keys[n].toUpperCase()}</small><b>${label}</b></button>`;
    }).join('')}</div>`:''}`;
}
export function bridge(g){
  const j=g.me.job,r=j.route;
  return `<div class="brief"><div class="eyebrow">${code(j.sector)}　/　飛行中</div>${clock(j.end)}</div>
    <h2>${systemName(j.sector)}</h2>
    <p>點選畫面上的九宮格，或用對應按鍵選擇航道。飛船需要時間轉向，通過每一組補給環後會自動返回中央。</p>
    <div class="section">${pair('中央安全航道','S')+pair('綠環 · 燃料','+'+r.earned.fuel)+pair('藍環 · 電力','+'+r.earned.power)+pair('金環 · 貨物','+'+r.earned.cargo)}</div>
    <div class="section">${pair('成功穿環',r.hits+' / 6')+pair('擦撞隕石',r.impacts+' 次')}</div>
    <p class="note">撞擊損傷 ${g.me.rig==='armour'?9:14} 船殼。${j.type==='rift'?'裂隙的 37% 通過率另計。':'留在中央不會受傷。'}</p>
    <div class="stack">${button('showMap','','打開星圖')}</div>`;
}
