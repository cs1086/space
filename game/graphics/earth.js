import * as T from 'three';
import {Weather,CloudDeck} from './weather.js';
import {Site} from './site.js';
import {getShore} from './assets.js';
import {rover,pilot,hood} from './crew.js';
import {makeShip} from './ship.js';
import {SITES,clamp,mix,approach,norm,waterAt,walkHeight} from '../core/world.js';
import {H,mesh,glow} from './kit.js';
export const project=(screen,x,y,z)=>{
  const v=new T.Vector3(x,y,z).applyMatrix4(screen.cam.matrixWorldInverse);
  const behind=v.z>-.12;
  if(behind)v.z=-.12;
  v.applyMatrix4(screen.cam.projectionMatrix);
  return {x:screen.w*(v.x*.5+.5),y:screen.h*(.5-.5*v.y),behind};
};
export class Earth{
  constructor(screen){
    this.screen=screen;this.weather=new Weather();this.clouds=new CloudDeck();
    this.players=new Map();
    this.front=new T.Scene();this.front.environment=screen.env;
    this.hood=hood();this.front.add(this.hood);
    this.front.add(new T.HemisphereLight(0xffebdf,0xe1a98c,1.45));
    this.key=new T.DirectionalLight(0xffe0c1,2.06);this.key.position.set(5,8,-3);this.front.add(this.key);
    this.ready=getShore().then(data=>{
      this.data=data;
      this.site=new Site(data,screen.env,screen.compact);
      return this;
    });
    this.views=[];this.step=0;this.altitude=0;
    this.upper=new T.Scene();this.upper.environment=screen.env;
    this.upper.add(new T.HemisphereLight(0xc5ddff,0x616a86,1.11));
    const key=new T.DirectionalLight(0xffdeb1,3.85);key.position.set(-65,28,4);this.upper.add(key);
    const rim=new T.DirectionalLight(0xa4d7ff,2.32);rim.position.set(28,8,-14);this.upper.add(rim);
    this.fadeScene=new T.Scene();
    this.fade=new T.MeshBasicMaterial({color:0x9fbcda,transparent:true,depthTest:false,depthWrite:false,toneMapped:false});
    this.fadeCam=new T.OrthographicCamera(-1,1,1,-1,0,2);
    mesh(this.fadeScene,new T.PlaneGeometry(2,2),this.fade,0,0,-1);
    this.flame=glow(this.upper,0xb6daff,14,0,-7,.9,.52);
  }
  crew(state,t){
    const list=state.map;
    this.views.length=0;
    for(const [id,a] of this.players){a.person.visible=a.car.visible=false}
    for(const q of list){
      if(q.id===state.self.id||!['ground','fit'].includes(q.phase))continue;
      let a=this.players.get(q.id);
      if(!a){
        a={person:pilot(q.id),car:rover(q.id)};
        this.players.set(q.id,a);this.site.scene.add(a.person,a.car);
      }
      const o=q.car?a.car:a.person;
      const h=walkHeight(q.x,q.z);
      o.position.set(q.x,h+.046,q.z);o.rotation.y=q.yaw;
      if(!q.car)o.animate(t,q.speed);
      const d=norm(q.x-state.self.x,q.z-state.self.z);
      o.visible=d>(q.car?2.3:.79);
      if(o.visible&&d<89)this.views.push({id:q.id,name:q.name,x:q.x,y:h+(q.car?2.94:2.36),z:q.z});
    }
  }
  show(state,dt,u,controls){
    const v=this.screen,p=state.self,t=v.time,s=this.site,r=v.renderer,h=p.phase==='ascend'?p.h:0;
    const fit=p.phase==='fit',onFoot=p.phase==='ground',ascent=p.phase==='ascend',isCar=onFoot&&p.car;
    const arrow=controls.yaw||0;
    if(!this.ship||this.shipId!==p.id){
      if(this.ship)s.scene.remove(this.ship);
      this.ship=makeShip(p.id);this.shipId=p.id;s.scene.add(this.ship);
    }
    const ship=this.ship;
    ship.setParts(fit?controls.parts:p.parts);
    if(ascent&&h>=3800){
      const q=clamp((h-3800)/106200,0,1),ease=Math.sqrt(q);
      if(ship.parent!==this.upper)this.upper.add(ship);
      ship.run(t,1.63+p.boost*.64,q<.14,0);
      const rad=3.24-2.12*ease;
      u.worldPos.value.set(.038+.39*ease-p.x*.00131,-rad+.29-.435*ease,rad);
      u.spin.value.set(-.261+.041*ease,.04+.19*ease);u.latitude.value=.62-.47*ease;
      u.crisis.value=.91;u.high.value=.65+.36*q;u.haze.value=.82*(1.-ease);u.whiteout.value=.45*clamp(1.-q*5,0,1);
      u.sunDir.value.set(-.53,.79,.38);
      if(v.sky.moon)u.satellite.value.set(.189,.298-.065*ease,.015+.009*ease);
      u.gaze.value.set(-p.x*.00082,q*.096);
      v.sky.draw(r);
      this.flame.position.set(0,-7*Math.cos(ease*1.57),7*Math.sin(ease*1.57));
      const cam=v.camera(58,.5+p.x*.00136,.532+q*.116,.17,700);
      const d=(v.vertical?31.6/v.aspect:31.6)+10.3*q;
      const a=.56*(1-ease)+(controls.orbit||0);
      cam.position.set(d*Math.sin(a),d*(1.14-.91*ease),d*Math.cos(a));
      cam.lookAt(0,0,0);
      ship.position.set(0,0,0);
      ship.rotation.set(H*(1-q*.96),-.017*p.vx,-p.vx*.011,'YXZ');
      v.foreground(this.upper);
      if(h<5230){
        this.fade.opacity=clamp((5230-h)/1430,0,.995);
        r.render(this.fadeScene,this.fadeCam);
      }
      return;
    }
    if(ship.parent!==s.scene)s.scene.add(ship);
    const power=ascent?.76+1.4*p.engine:0;
    const b=ascent?clamp((p.elapsed-.26)/2.42,0,1):0;
    ship.run(t,power,ascent,1-b);
    ship.position.set(ascent?p.x*.32:0,7.59+h+b*5.72,-.3);
    ship.rotation.order='YXZ';
    ship.rotation.set(b*H,Math.PI,-p.vx*.003*b);
    if(ascent)ship.rotation.y=Math.PI;
    const tide=waterAt(state.simTime);
    const storm=clamp(.25+.66*(.5+.5*Math.sin(state.simTime*.014-.72)),0,.96);
    s.update(t,h,tide,storm,ascent);
    const fov=isCar?82:75;
    let cam;
    if(onFoot){
      cam=v.camera(v.vertical?85:fov,.5,.5,.075,12160);
      const y=Math.max(walkHeight(p.x,p.z)+(isCar?1.85:1.71),tide+1.09);
      if(v.last!=='ground')this.altitude=y;
      this.altitude=approach(this.altitude,y,16.3,dt);
      this.step+=dt*(p.speed*1.93);
      const bob=v.reduce?0:isCar?.012:clamp(p.speed/5,0,1)*.033;
      cam.position.set(p.x,this.altitude+Math.sin(this.step)*bob,p.z);
      cam.rotation.set(controls.pitch??.104,arrow,isCar?.0015*Math.cos(t*7):Math.cos(this.step*.48)*bob*.068,'YXZ');
      if(isCar){
        this.hood.quaternion.copy(cam.quaternion);
        this.hood.position.copy(cam.position);
      }
      this.crew(state,t);
    }else{
      for(const a of this.players.values())a.person.visible=a.car.visible=false;
      this.views.length=0;
      if(fit){
        cam=v.camera(v.vertical?50:45,v.vertical?.5:.695,v.vertical?.224:.49,.16,4400);
        const a=1.17+.13*Math.sin(t*.36)+(controls.orbit||0);
        const d=v.vertical?23.5/v.aspect:24.3*Math.max(1,1.55/v.aspect);
        cam.position.set(Math.sin(a)*d,8+d*(.44+.062*Math.cos(t*.23)),Math.cos(a)*d);
        cam.lookAt(0,7.5,0);
      }else{
        cam=v.camera(v.vertical?63:60,.5,.53,Math.min(12,1.75+h*.048),26000);
        const travel=clamp(h/620,0,1);
        const d=v.vertical?31/v.aspect:30.8;
        const angle=mix(.77,1.17,b)+2.50*(1.-Math.pow(1.-travel,2));
        const a=angle+(controls.orbit||0);
        cam.position.copy(ship.position).add(new T.Vector3(Math.sin(a)*d,mix(9,5.5,b)+travel*29,Math.cos(a)*d));
        cam.lookAt(ship.position.x,ship.position.y+1.5,ship.position.z);
      }
    }
    const fade=ascent?clamp((h-2840)/960,0,1):0;
    {
      this.weather.draw(r,cam,t,h,storm);
      v.foreground(s.scene);
      if(ascent)this.clouds.draw(r,cam,t,h);
      if(isCar)v.foreground(this.front);
      if(fade>0){this.fade.opacity=fade;r.render(this.fadeScene,this.fadeCam)}
    }
    v.sites=[];
    if(onFoot){
      for(const [id,a] of Object.entries(SITES)){
        v.sites.push({id,dist:norm(p.x-a.x,p.z-a.z),...project(v,a.x,a.y+(id==='launch'?6.1:5.3),a.z)});
      }
      v.crews=this.views.map(o=>({...o,...project(v,o.x,o.y,o.z)}));
    }
    return fade;
  }
}
