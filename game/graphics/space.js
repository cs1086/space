import * as T from 'three';
import {Lanes,stone} from './debris.js';
import {lighting} from './kit.js';
import {Lensing} from './blackhole.js';
import {readGLB} from './assets.js';
import {makeShip} from './ship.js';
import {outpost} from './outpost.js';
import {project} from './earth.js';
import {COLOURS,WORLDS,NODE,clamp,norm,mix,approach,rand,isFinal} from '../core/world.js';
import {MAX_X,MAX_Y} from '../core/course.js';
import {mesh,H,TAU,glow,material,lit,box,ring,cyl,batch,oval} from './kit.js';

function vcrack(p,screen){
  if(screen.reduce)return 0;
  if(p.job?.id==='rift')return Math.pow(1-p.job.left/p.job.total,2);
  return p.flash>0?Math.pow(p.flash/3,2):0;
}
class Worlds{
  constructor(screen){
    this.screen=screen;
    const scene=this.scene=new T.Scene();
    this.cam=new T.OrthographicCamera(-1,1,.5,-.5,.1,120);
    this.cam.position.z=7;
    this.models={};
    this.promises={};
    this.key=new T.DirectionalLight(0xffefdc,3.65);this.key.position.set(-.82,.66,.36);
    const sky=new T.HemisphereLight(0xc6ddff,0x676a78,.149);
    scene.add(sky,this.key);
  }
  async prepare(id){
    if(id==='void'&&!this.lens)this.lens=new Lensing(this.screen.renderer,this.screen.highRes());
    const load=key=>{
      return this.promises[key]||=(async()=>{
        const m=await readGLB(key);
        this.models[key]=m;m.visible=false;this.scene.add(m);
      })();
    };
    if(id==='mars')await load(id);
    if(id==='titan')await Promise.all([load('titan'),load('saturn')]);
  }
  drawModel(id,x,y,r,t){
    const m=this.models[id];if(!m)return;
    m.visible=true;m.scale.setScalar(r);
    m.position.set(x,y,id==='saturn'?-3:0);
    m.rotation.set(id==='saturn'?.35:.15,t*.015+(id==='mars'?2.84:.54),id==='saturn'?.316:-.245,'ZXY');
  }
  show(u,p,dock,t){
    const s=this.screen,v=s.vertical,a=s.aspect;
    const id=dock?p.node:p.to;
    const progress=dock?1:clamp(p.distance/Math.max(1,p.length),0,1);
    const px=dock?0:p.x*.00082,py=dock?0:p.y*.00108;
    const easing=Math.pow(progress,2.41);
    const d=v?.71:1;
    const k=Math.max(.001,a);
    const drift=(dock?0:.013)*Math.sin(t*.116);
    const start=dock?0:1.-clamp(progress*3.47,0,1);
    const span=Math.min(k,1.96);
    u.spin.value.set(-.215,.22);
    u.latitude.value=.15;
    u.gaze.value.set(t*.0016+px,.05+py);
    u.high.value=id==='void'?.022:id==='echo'?.14:.67;
    u.sunDir.value.set(-.73,.63,.21);
    const flash=vcrack(p,s);
    u.warp.value=!dock?(p.surge>0?.98:p.boost?.84:p.slip>0?.47:.0):flash;
    if(p.contact?.key==='flare')u.high.value=1.6+.46*Math.sin(t*4.8);
    if(flash>.01)u.whiteout.value=flash*.13;
    if(p.node==='earth'&&!dock){
      const radius=1.12-.84*Math.sqrt(1-start);
      u.crisis.value=1.;u.worldPos.value.set(.424+.19*(1-start)-px,-radius-.146-(1-start)*.68-py,radius);
    }else if(!dock&&start>0){
      const x=-span*(.54-.17*start)-px,y=-.56+.33*start-py;
      if(p.node==='moon')u.satellite.value.set(x,y,.29*start);
      if(p.node==='haven'){
        u.planet.value.set(x,y,.36*start);u.mode.value=1;
      }
    }
    const x=(v?-.31:-.26)*span+drift-px;
    if(id==='moon'){
      const r=.023+.324*Math.pow(progress,3.72);
      const x0=(.19-.387*easing)*d;
      u.satellite.value.set(x0-px,.237-py+drift*.65,r*d);
    }
    const stationAt=v?.22:.25;
    if(id==='haven'||isFinal(id)){
      u.planet.value.set(dock?(v?.20:.38):x,(dock?stationAt:.208)-py,(dock?.519:.065+.295*easing)*d);
      u.mode.value=id==='haven'?1:2+WORLDS.indexOf(id);
    }
    if(id==='echo'){
      u.planet.value.set((v?.19:.41)-px,-.222-py,(dock?.294:.175)*d);
      u.mode.value=3;
    }
    s.sky.draw(s.renderer);
    if(id==='void'&&this.lens){
      this.lens.draw(s,t,dock?(v?.54:.711):.52-px/a,dock?(v?.751:.58):.646-py,(dock?1.24+flash*.55:.31+easing*.78)*d);
    }
    if(id==='mars'||id==='titan'){
      const c=this.cam;c.left=-a/2;c.right=a/2;c.updateProjectionMatrix();
      for(const m of Object.values(this.models))m.visible=false;
      if(id==='titan'){
        this.drawModel('saturn',dock?(v?0:.204):x*.69,.232-py,(dock?.312:.084+.128*easing)*d,t);
        this.drawModel('titan',dock?(v?.143:.539):.18*span-px,dock?(v?.169:-.17):.082-py,(dock?.28:.06+.165*easing)*d,t);
      }else this.drawModel('mars',dock?(v?.12:.428):x,dock?.207:.129-py,(dock?.446:.069+.274*easing)*d,t);
      s.renderer.clearDepth();s.renderer.render(this.scene,c);
    }
  }
}
export class DeepSpace{
  constructor(screen,data){
    this.v=screen;
    this.planets=new Worlds(screen);
    const s=this.scene=new T.Scene();s.environment=screen.env;s.environmentIntensity=.63;
    this.light=lighting(s);this.light.hemi.intensity=.97;
    this.light.key.position.set(-60,71,7);
    this.lanes=new Lanes(s,data);
    this.aura=mesh(s,new T.SphereGeometry(1,40,20),new T.ShaderMaterial({
      vertexShader:`varying vec3 n,pt;
      void main(){n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);pt=p.xyz;gl_Position=projectionMatrix*p;}`,
      fragmentShader:`varying vec3 n,pt;
      void main(){float k=1.-abs(dot(normalize(n),normalize(pt)));gl_FragColor=vec4(.13,.62,1.,.043+.77*pow(k,2.3));}`,
      transparent:true,depthWrite:false,blending:T.AdditiveBlending
    }));
    this.wingmen=new Map();this.outposts={};
    this.streak=new T.Group();s.add(this.streak);
    this.light2=new T.PointLight(0xf06240,380,42);s.add(this.light2);
    this.light2.position.set(0,4,-54);
    this.time=0;
  }
  async ready(id){
    try{await this.planets.prepare(id)}catch(e){console.warn(e)}
  }
  show(g,dt,u,control){
    const v=this.v,t=v.time,p=g.self,id=p.to||p.node,dock=p.phase==='station',vertical=v.vertical;
    if(this.id!==p.id){
      if(this.ship)this.scene.remove(this.ship);
      this.ship=makeShip(p.id);this.id=p.id;this.scene.add(this.ship);
    }
    const ship=this.ship;
    ship.setParts(p.parts);
    if(this.lastWorld!==id){
      this.lastWorld=id;
      this.ready(id);
    }
    this.planets.show(u,p,dock,t);
    for(const m of Object.values(this.outposts))m.visible=false;
    for(const m of this.wingmen.values())m.visible=false;
    this.lanes.group.visible=false;this.aura.visible=false;this.light2.visible=id==='echo';
    v.aim=null;v.allies=[];
    const isOutpost=['echo','titan','mars','haven'].includes(id);
    const a=control.orbit||0;
    if(dock){
      const voidStop=id==='void';
      const cam=v.camera(vertical?56:54,vertical?.54:.693,vertical?.27:.634,.24,2000);
      cam.position.set(19*Math.sin(a-.54),5.2+Math.cos(t*.24)*.88,19*Math.cos(a-.54));
      cam.lookAt(0,0,0);
      ship.rotation.set(.087*Math.cos(t*.29),-.18,.07+Math.sin(t*.42)*.087,'YXZ');
      ship.position.set(0,Math.sin(t*.96)*.24,0);
      ship.scale.setScalar((vertical?.27:.452)*(voidStop?.78:1));
      ship.run(t,.37+.16*Math.cos(t*.45)+vcrack(p,v)*.94);
    }else{
      const s=vertical?.355:control.close?.65:.512;
      const cam=v.camera((vertical?74:65)+(p.boost?4:0),.5,.515,.26,1700);
      ship.scale.setScalar(s);ship.position.set(p.x,p.y,0);
      ship.rotation.set(p.vy*.012,-p.vx*.011,-p.vx*.026,'YXZ');
      const power=p.surge>0?2:p.boost?1.74:p.guard?.44:.89+(p.slip>0?.4:0);
      ship.run(t,power,p.heat>.84);
      this.lanes.update(t,p,g.course||[]);
      if(p.guard){
        this.aura.visible=true;this.aura.position.copy(ship.position);this.aura.scale.set(4.64,3.22,5.39);
      }
      const shake=v.reduce?0:clamp((p.damage-.58)*.6,0,.47);
      const z=control.close?12.7:18;
      cam.position.set(p.x-p.vx*.107+Math.sin(a)*z+shake*Math.cos(t*41),
        p.y+4.24-p.vy*.082+shake*Math.cos(t*37),Math.cos(a)*z);
      cam.lookAt(p.x+p.vx*.10,p.y+1.24,-33);
      cam.rotateZ(-p.vx*.0024);
      cam.updateMatrixWorld();
      const next=g.course?.[p.cursor];
      if(next){
        const dist=next.distance-p.distance;
        v.aim={...project(v,next.x,next.y,-dist),kind:next.kind,dist,dx:next.x-p.x,dy:next.y-p.y,
          unsafe:next.rocks.some(h=>norm(h.x-p.x,h.y-p.y)<h.radius+2.3)};
      }
      for(const q of g.map){
        if(q.id===p.id||q.phase!=='cruise'||q.node!==p.node||q.to!==p.to||q.length!==p.length)continue;
        const dz=q.distance-p.distance;
        if(dz< -6||dz>420||Math.hypot(q.x-p.x,q.y-p.y,dz)<9)continue;
        if(!this.wingmen.has(q.id)){
          const other=makeShip(q.id,false);this.scene.add(other);this.wingmen.set(q.id,other);
        }
        const m=this.wingmen.get(q.id);
        m.visible=true;m.scale.setScalar(.48);
        m.position.set(q.x,q.y,-dz);
        m.rotation.set(q.vy*.012,-q.vx*.011,-q.vx*.025);
        m.run(t,q.boost?1.65:.79);
        v.allies.push({id:q.id,dist:dz,name:q.name,...project(v,q.x,q.y+3,-dz)});
      }
    }
    if(isOutpost&&(dock||p.distance/p.length>.48)){
      const dead=id==='echo';
      const m=this.outposts[id]||=outpost(dead);
      if(!m.parent)this.scene.add(m);
      m.visible=true;
      const d=dock?0:clamp((p.length-p.distance)/p.length*2,0,1);
      m.position.set(dock?(vertical?-9:23):17,dock?(vertical?9:20):24,-(dock?93:137+d*860));
      if(dock){
        v.cam.updateMatrixWorld();
        m.position.set(vertical?0:5,vertical?1:29,-95);
        v.cam.localToWorld(m.position);
      }
      m.rotation.set(.23*Math.cos(t*.131),-.29+Math.sin(t*.19)*.16+(dock?a-.54:0),dead?-.51:.23,'ZXY');
      m.scale.setScalar(dock?(vertical?.485:1.08):1.55);m.run(t);
    }
    v.foreground(this.scene);
  }
}
