import * as T from 'three';
import {TAU,H,mesh,glow,batch,material,lit,ring,box,cyl,beam} from '../graphics/kit.js';
import {makeShip} from '../graphics/ship.js';
import {stone} from '../graphics/debris.js';
import {clamp,rand} from '../core/world.js';
import {roles,moves} from './encounter.js';
import {clock,button} from './components.js';
import {code,site} from './shared.js';
import {esc} from '../ui/icons.js';

// Both the disposition of the 3D fleet and its HTML name plates use the same
// normalized screen coordinates, including during a resize and an 8-ship duel.
function formation(n,i,width){
  const split=width/n<102&&n>3;
  const top=Math.ceil(n/2),back=split&&i>=top;
  const count=split?(back?n-top:top):n,col=back?i-top:i;
  const u=count===1?.5:col/(count-1);
  const margin=count===1?.5:count===2?.29:count===3?.191:Math.min(.16,.55/count);
  const x=margin+(1-2*margin)*u,y=split?(back?.805:.605):.718+.057*Math.sin(Math.PI*u);
  return {x,y,split,count,back};
}
export function battlefield(g,w){
  const a=g.state.raid,p=g.me,duel=a.stage==='duel',gather=a.stage==='gather';
  const team=a.members.filter(x=>x.live);
  const chips=team.map((m,i)=>{
    const q=formation(team.length,i,w),me=m.id===p.id;
    const selected=duel&&['shot','pierce'].includes(g.orders.move)&&g.orders.target===m.id;
    const visible=me&&duel?moves[g.orders.move]||'':duel?'':roles[m.role]||'';
    const name=`<b>${me?'你 · ':''}${esc(m.name)}</b><span>${visible} ${m.hp}%</span>
      <i style="--hp:${m.hp}%"></i>`;
    const action=duel&&!me?'target':'captain';
    return `<button data-k="${action}" data-v="${m.id}" class="squadTag ${me?'self':''} ${selected?'aimed':''}"
      style="top:${100*q.y+(q.split?3:6)}%;left:${q.x*100}%;width:${Math.min(149,Math.floor(w/q.count*.90))}px">${name}</button>`;
  });
  const label=duel?'最後的逃生艙':site(a.sector,'boss').title;
  const status=gather?'等待集結　'+team.length+' / 8':duel?'生還席位　01':'護盾 '+a.boss+' 層　·　需 '+a.need+' 電';
  return `<div class="battleHUD"><div><strong>${label}</strong><small>${status}</small></div>
    <div>${clock(a.until)}<small>${gather?'集結時間':duel?'決鬥':'破盾'}${gather?'':' / '+a.round}</small></div></div>
    ${chips.join('')}`;
}
export function battleTitle(g){
  const p=g.me;
  return `<span class="eyebrow">${code(p.sector)}　/　${g.state.raid.stage==='duel'?'席位爭奪':'聯合艦隊'}</span>${button('showMap','','星圖','align')}`;
}
function escapePod(){
  const root=new T.Group(),hub=new T.Group(),wheel=new T.Group();
  const hull=material(0xc8d5d8,.28,.54),gunmetal=material(0x435469,.42,.72),gold=material(0xcb7733,.25,.75),window=material(0x113253,.11,.6);
  const safety=lit(0xff782f,2.8),floor=lit(0xffcfa3,3),aqua=lit(0x36e5ff,2.5);
  const disk=(m,z,r,l,n=32)=>cyl(hub,m,0,0,z,r,r,l,n,H);
  disk(gunmetal,.3,3.2,7.5);disk(hull,3.08,3.32,2.4);disk(gold,4.05,3.19,1.28);
  disk(gunmetal,4.77,2.96,.52);disk(window,5.01,2.66,.39);
  for(const [r,w,z,m] of [[2.54,.065,5.28,aqua],[2.31,.104,5.31,gunmetal],[1.97,.072,5.32,aqua],[.94,.066,5.34,hull],
    [3.55,.33,1.72,hull],[3.64,.18,-1.4,gold],[3.91,.38,-3.52,gunmetal]])ring(hub,m,0,0,z,r,w);
  for(let i=0;i<12;i++){
    const a=TAU*i/12,x=Math.sin(a),y=Math.cos(a);
    box(hub,i%2?hull:gunmetal,3.21*x,3.21*y,.25,.83,1.1,5.7,0,0,-a);
    if(i%2===0){
      beam(hub,gunmetal,[3*x,3*y,-1.55],[8.41*x,8.41*y,-2.1],.28);
      beam(hub,hull,[3*x,3*y,.67],[8.41*x,8.41*y,-1.38],.18);
      box(hub,gold,7.22*x,7.22*y,-2.1,1.26,2.54,1.33,0,0,-a);
      box(hub,safety,7.95*x,7.95*y,-1.31,.87,.46,.28,0,0,-a);
    }
  }
  for(const r of [8.75,10.15,11.12]){
    ring(wheel,gunmetal,0,0,-1.45,r,.39);
    ring(wheel,safety,0,0,-1.13,r,.112);
  }
  for(let i=0;i<60;i++){
    const a=i*TAU/60,x=Math.sin(a),y=Math.cos(a);
    box(wheel,i%5===0?gold:hull,9.99*x,9.99*y,-1.46,.81,i%5===0?4:2.9,i%5===0?2.15:1.32,0,0,-a);
    if(i%5===0)box(wheel,floor,10.86*x,10.86*y,-.28,.55,.83,.21,0,0,-a);
    else box(wheel,gold,9.41*x,9.41*y,-.78,.48,.82,.17,0,0,-a);
  }
  batch(hub,false);batch(wheel,false);
  root.add(hub,wheel);
  glow(root,0xff7232,38,0,0,-3,.83);glow(root,0x7fffff,7,0,0,5.8,.81);
  root.run=t=>{wheel.rotation.z=t*.19;root.rotation.set(.19+.136*Math.sin(t*.32),-.34+.18*Math.cos(t*.29),.14*Math.cos(t*.49))};
  return root;
}
function forceField(){
  const u={tint:{value:new T.Color(0x5fcaff)},time:{value:0},force:{value:1}};
  const mat=new T.ShaderMaterial({
    uniforms:u,transparent:true,toneMapped:false,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`varying vec3 n,p,point;
      void main(){n=normalize(normalMatrix*normal);vec4 v=modelViewMatrix*vec4(position,1.);
        p=normalize(position);point=-v.xyz;gl_Position=projectionMatrix*v;}`,
    fragmentShader:`varying vec3 n,p,point;uniform vec3 tint;uniform float time,force;
      void main(){
        float fres=pow(1.-clamp(dot(normalize(point),normalize(n)),0.,1.),2.6);
        float stripes=smoothstep(.981,1.,sin(98.*p.y+3.*time));
        float pulse=pow(max(0.,sin(p.y*6.-time*2.7)),13.);
        float amp=fres*.84+stripes*(.055+fres*.52)+.085*pulse;
        gl_FragColor=vec4(tint,force*amp);
      }`
  });
  const field=new T.Mesh(new T.SphereGeometry(1,64,48),mat);field.values=u;return field;
}
function ray(scene){
  const group=new T.Group();scene.add(group);
  const light=new T.MeshBasicMaterial({color:0xffeedd,transparent:true,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending});
  const aura=light.clone();
  cyl(group,light,0,.5,0,.053,.071,1,7);
  cyl(group,aura,0,.5,0,.222,.185,1,8);
  const spark=glow(scene,0xffaf5b,5,0,1,0,1);
  const yAxis=new T.Vector3(0,1,0),dir=new T.Vector3();
  return (from,to,color,alpha)=>{
    spark.visible=group.visible=alpha>.01;
    if(!group.visible)return;
    group.position.copy(from);dir.subVectors(to,from);
    group.scale.y=dir.length();group.quaternion.setFromUnitVectors(yAxis,dir.normalize());
    light.color.set(color).lerp(new T.Color(0xffffff),.6);aura.color.set(color);
    light.opacity=alpha;aura.opacity=alpha*.26;spark.material.color.set(color);spark.material.opacity=alpha;
    spark.position.copy(to);
  };
}

const centrePoint=new T.Vector3(0,6,1.3);
export class Battle{
  constructor(v){
    this.v=v;
    const scene=this.scene=new T.Scene();scene.environment=v.env;scene.environmentIntensity=.68;
    const sun=new T.DirectionalLight(0xffdbac,4.1),rim=new T.DirectionalLight(0x67bcff,5.4);
    sun.position.set(-32,24,45);rim.position.set(53,42,-50);
    this.heart=new T.PointLight(0xff785b,876,63);
    this.heart.position.set(0,5,13);
    this.pod=escapePod();this.shield=forceField();
    this.glow=glow(scene,0xca83ff,93,0,5,-27,.69);
    scene.add(this.pod,this.shield,sun,rim,this.heart,new T.HemisphereLight(0xaaccff,0x4a3b63,1.74));
    const rng=rand(8723);
    this.swarm=new T.Group();scene.add(this.swarm);
    const rock=material(0x72645e,.88,.24);
    const shapes=[stone(539,1),stone(9255,2),stone(981,1)];
    for(let i=0;i<106;i++){
      const o=mesh(this.swarm,shapes[i%3],rock);
      const a=rng()*TAU,r=29+38*rng();
      o.position.set(r*Math.sin(a),r*Math.cos(a)+5,-21-36*rng());
      o.scale.setScalar(.23+3.51*rng()**4);o.rotation.set(a,rng()*TAU,0);
    }
    batch(this.swarm,false);
    this.squad=[];
  }
  ship(i){
    if(!this.squad[i]){
      const hull=makeShip(i,false);
      this.scene.add(hull);
      this.squad[i]={hull,ray:ray(this.scene),shield:forceField()};
      this.scene.add(this.squad[i].shield);
    }
    return this.squad[i];
  }
  paint(g,t,monster){
    const v=this.v,a=g.state.raid,duel=a.stage==='duel',team=a.members.filter(q=>q.live);
    const u=v.sky.prepare(v.renderer,t);
    const phase=[a.stage,a.until].join('-');
    if(this.last!==phase){this.change=t;this.last=phase}
    const age=t-this.change,pulse=this.v.reduce?0:Math.max(0,1-age/.88);
    u.gaze.value.set(.51+a.sector*.06+.001*t,-.28);
    u.high.value=.54;u.haze.value=.14;
    u.planet.value.set(.45*v.aspect,.32,.17);
    u.mode.value=duel?4:a.sector%4+1;
    u.sunDir.value.set(-1,.24,.17);v.sky.draw(v.renderer);
    const cam=v.camera(48,.5,.5,.5,340);
    cam.position.set(0,0,60);cam.lookAt(0,0,0);
    let split=false;
    for(let i=0;i<Math.max(team.length,this.squad.length);i++){
      const item=this.ship(i),{hull,shield,ray}=item;
      const m=team[i];
      shield.visible=false;ray(null,null,0,0);hull.visible=!!m;
      if(!m)continue;
      const q=formation(team.length,i,v.w);
      const z=21+Math.sin(.66*t+i)*.44+(q.split&&!q.back?-4:0);
      const bh=2*Math.tan(cam.fov*Math.PI/360)*(60-z);
      const x=(q.x-.5)*v.aspect*bh,y=(.5-q.y)*bh+.21*Math.cos(t+i);
      const scale=Math.min(.445,v.aspect/q.count*1.48,q.split?.237:.44);
      hull.scale.setScalar(scale);
      hull.position.set(x,y,z);
      hull.rotation.set(.6+.053*Math.sin(t+i),Math.atan2(x,z+1),.19*Math.cos(.61*t+i),'YXZ');
      hull.run(t+i,.53+.16*Math.cos(t+i));
      item.id=m.id;split=q.split;
      const self=m.id===g.me.id;
      shield.position.copy(hull.position);shield.scale.setScalar(9.82*scale);
      if(!duel&&m.role==='link'||duel&&self&&g.orders.move==='guard'){
        shield.visible=true;shield.values.time.value=t;shield.values.force.value=1.21;
      }
    }
    const bossScale=Math.min(1.13,v.aspect*1.56)*(split?.735:1),y=split?9.15:5.4;
    const centre=duel?this.pod:monster;
    if(this.enemy!==monster){this.enemy?.removeFromParent();this.enemy=monster;this.scene.add(monster)}
    if(monster.parent!==this.scene)this.scene.add(monster);
    this.pod.visible=duel;monster.visible=!duel;
    centre.scale.setScalar(bossScale*(1-.15*pulse));
    centre.position.set(0,y,-4);
    centre.run(t);
    centrePoint.y=y;
    const color=duel?0xf15d2d:[0xcd5fff,0x35baff,0xe65cff,0xf59d47][a.sector%4];
    this.glow.material.color.set(color);
    this.glow.material.opacity=.68+Math.sin(t*1.9)*.072+.26*pulse;
    this.shield.visible=!duel;
    this.shield.position.copy(centre.position);
    this.shield.scale.setScalar(bossScale*(14.2+.5*a.boss+.19*Math.sin(2.11*t)));
    this.shield.values.time.value=t;
    this.shield.values.force.value=.59+.21*a.boss+.45*pulse;
    this.shield.values.tint.value.set(a.sector%4===0?0xe39fff:0x74d5ff);
    this.heart.color.set(color);
    this.heart.intensity=785+223*Math.sin(t*2.42)+1746*pulse;
    this.swarm.rotation.z=t*.007;
    const previous=a.resolved;
    for(let i=0;i<team.length;i++){
      const m=team[i],item=this.squad[i],past=previous?.find(q=>q.id===m.id);
      if(past?.target&&age<1.17){
        const aim=this.squad.find(q=>q.id===past.target&&q.hull.visible);
        if(aim)item.ray(item.hull.position,aim.hull.position,0xff6732,Math.sin(age*2.67));
      }else if(!duel&&m.role){
        const color=m.role==='fire'?0xff7642:m.role==='aid'?0x5bffac:0x4ecfff;
        const glow=m.role==='fire'?Math.pow(.5+.5*Math.sin((t+i)*9),2):.71+.16*Math.sin(t*5+i);
        item.ray(item.hull.position,centrePoint,color,glow);
      }
    }
    v.foreground(this.scene);
  }
}
