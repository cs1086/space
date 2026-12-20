import * as T from 'three';
import {Screen} from '../graphics/render.js';
import {Arrival} from './arrival.js';
import {Battle} from './battle.js';
import {leviathan} from '../graphics/leviathan.js';
import {outpost} from '../graphics/outpost.js';
import {Lensing} from '../graphics/blackhole.js';
import {stone} from '../graphics/debris.js';
import {rand,clamp} from '../core/world.js';
import {readGLB} from '../graphics/assets.js';
import {Corridor} from './transit.js';
import {distantBody} from './worlds.js';
import {sites} from './shared.js';

export function position(p){
  // Compact projection of the 3D sector, shared by all HTML tags and 3D objects.
  const z=p.z/500;
  return {x:.5+p.x/177+z*.33,y:.48-(p.y+4-((p.sector*17)%21))*.0097-z*.34};
}
export function pathPoints(s){return Object.fromEntries(sites(s).map(n=>[n.id,position(n)]))}
export class SectorSky{
  constructor(game){
    this.game=game;
    this.host=document.querySelector('#sky');
    this.v=new Screen(document.querySelector('#universe'),'auto',this.host);
    this.last=0;
    this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  async init(){
    const v=this.v;await v.init();
    const r=v.renderer,scene=this.scene=new T.Scene();
    this.cam=new T.OrthographicCamera(-1,1,.5,-.5,.01,20);
    this.cam.position.z=5;
    this.light=new T.DirectionalLight(0xfff0d4,3.5);
    this.light.position.set(-1,1.32,.61);
    scene.add(this.light,new T.HemisphereLight(0xb1daff,0x994455,1.12));
    scene.environment=v.env;scene.environmentIntensity=.46;
    this.port=distantBody(v,0);this.ice=distantBody(v,1);this.biosphere=distantBody(v,2);
    scene.add(this.port,this.ice,this.biosphere);
    this.colony=outpost(false);scene.add(this.colony);
    this.creatures=[];
    const rock=this.cluster=new T.Group();scene.add(rock);
    const rng=rand(3451);
    for(let i=0;i<22;i++){
      const o=new T.Mesh(stone(i+742,3),new T.MeshStandardMaterial({color:i%3===0?0xc88444:0xb1937a,roughness:.85,metalness:.16,vertexColors:true}));
      const a=rng()*Math.PI*2,x=rng()*.91+.28;
      o.scale.setScalar(i===0?.535:.073+rng()*.17);
      if(i)o.position.set(Math.cos(a)*x,Math.sin(a)*x*.53,rng()*.92-.46);
      rock.add(o);
    }
    this.cluster.rotation.z=.34;
    this.lens=new Lensing(r,false);
    readGLB('mars').then(group=>{this.mars=group.clone();scene.add(this.mars)}).catch(()=>{});
    const draw=now=>{
      requestAnimationFrame(draw);
      const gap=now-this.last;
      if(document.hidden||gap<1000/(this.reduced?15:40))return;
      this.last=now;
      const w=this.host.clientWidth,h=this.host.clientHeight;
      if(!h||!w)return;
      if(w!==v.w||h!==v.h)v.resize();
      if(!this.game.entered){v.draw(null,Math.min(.063,gap*.001));return}
      this.paint(Math.min(.062,gap*.001));
    };
    requestAnimationFrame(draw);
  }
  paint(dt){
    const v=this.v,r=v.renderer,c=this.cam,a=v.aspect;
    const t=v.time+=dt;
    const g=this.game;
    if(g.landing){
      if(!this.arrival)this.arrival=new Arrival(v);
      v.reduce=this.reduced;r.clear();r.info.reset();this.arrival.paint(g,t,dt);return;
    }
    if(g.flying){
      if(!this.corridor)this.corridor=new Corridor(v);
      v.reduce=this.reduced;r.clear();r.info.reset();
      this.corridor.paint(g,t);return;
    }
    const s=g.fighting?g.me.sector:g.sector,points=pathPoints(s);
    const beast=this.creatures[s%4]??=leviathan(s%4);
    if(g.fighting){
      if(!this.battle)this.battle=new Battle(v);
      v.reduce=this.reduced;r.clear();r.info.reset();this.battle.paint(g,t,beast);return;
    }
    if(this.beast!==beast)this.beast?.removeFromParent();
    if(beast.parent!==this.scene)this.scene.add(beast);
    this.beast=beast;beast.visible=true;
    const p=points.home,m=points.moon,b=points.garden;
    const scale=Math.min(1,a*.86);
    r.clear();r.info.reset();
    const u=v.sky.prepare(r,t);
    u.gaze.value.set(t*.00041+s*.31,s*.071);
    u.sunDir.value.set(-.82,.71,.24);
    u.spin.value.set(-.264+t*.00045,.097);
    if(!s)u.worldPos.value.set((p.x-.5)*a,.5-p.y,.098*scale);
    if(!s&&v.sky.moon)u.satellite.value.set((m.x-.5)*a,.5-m.y,.047*scale);
    if(!this.mars&&!s){u.planet.value.set((b.x-.5)*a,.5-b.y,.057*scale);u.mode.value=4}
    v.sky.draw(r);
    this.lens.draw(v,t,points.rift.x,1-points.rift.y,.247*scale);
    c.left=-a*.5;c.right=a*.5;c.updateProjectionMatrix();
    const place=(o,k,size)=>{const pt=points[k];o.position.set((pt.x-.5)*a,.5-pt.y,0);o.scale.setScalar(scale*size)};
    place(this.cluster,'vein',.073);
    this.cluster.rotation.y=t*.071;
    place(this.beast,'boss',.00532);
    this.beast.run(t);
    place(this.colony,'echo',.00214);
    this.colony.rotation.set(.59,t*.048,.48);
    this.colony.run(t);
    this.port.show(s,t);this.ice.show(s,t);this.biosphere.show(s,t);
    if(s){place(this.port,'home',.083);place(this.ice,'moon',.051);place(this.biosphere,'garden',.063)}
    if(this.mars){
      this.mars.visible=!s;
      place(this.mars,'garden',.057);
      this.mars.rotation.set(-.14,2.45+t*.018,.16);
    }
    r.clearDepth();r.render(this.scene,c);
  }
}
