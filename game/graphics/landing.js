import * as T from 'three';
import {meadow,ranges,alpineColour} from './meadow.js';
import {arrayPanel} from './outpost.js';
import {H,TAU,mesh,glow,box,ring,oval,beam,bevel,batch,cyl,material,lit,decal,fakeShadow} from './kit.js';
import {makeShip} from './ship.js';
import {stone} from './debris.js';
import {ocean} from './weather.js';
import {project} from './earth.js';
import {NODE,clamp,rand,norm,mix,approach} from '../core/world.js';
import {terrainLevel,roughLand,PAD_RADIUS} from '../core/course.js';

const white=material(0xc5cbcb,.63,.27),dark=material(0x222a33,.62,.46),metal=material(0x626e7a,.51,.54);
const ochre=material(0xda8333,.51,.22),gold=lit(0xffb752,2.93),strip=lit(0x89edff,2.1);
function localTerrain(lunar,data,scene,compact){
  const rng=rand(lunar?49365:3477);
  const craters=[];
  for(let j=0;j<67;j++){
    const x=rng()*790-395,z=rng()*840-420;
    const r=7+rng()*40;
    if(norm(x,z)>174+r)craters.push([x,z,r]);
  }
  function ground(x,z){
    let y=roughLand(x,z,lunar);
    const d=norm(x,z);
    if(d<166)return y;
    const k=clamp((d-166)/290,0,1);
    const hill=1.24*Math.sin(x*.0088)*Math.sin(z*.0061-.3)+.56*Math.cos(z*.013+x*.007)+.31*Math.sin(x*.018-z*.022);
    const low=clamp((d-370)/1150,0,1);
    y+=k*(hill*10+3.82*Math.sin(z*.018+x*.041)+Math.sin(x*.21-z*.31)*2.63);
    y+=low*(1.32+.64*Math.sin(x*.004)*Math.sin(z*.006)+.59*hill)*(lunar?51:103);
    if(lunar&&d<655){
      for(const [cx,cz,r] of craters){
        if(Math.abs(cx-x)>r*1.29||Math.abs(cz-z)>r*1.29)continue;
        const a=norm(cx-x,cz-z)/r;
        if(a<1.29)y+=r*.225*(.83*Math.exp(-((a-.88)**2)*58)-clamp(1-(a/.86)**2,0,1));
      }
    }
    if(!lunar)y+=ranges(x,z,d)-12*clamp((d-177)/120,0,1);
    return y;
  }
  const coords=[0];
  for(let i=1;i<110;i++)coords.push(i*1.75);
  for(let i=0;i<44;i++)coords.push(192.5+5.35*i);
  if(lunar||compact)for(let i=0;i<53;i++)coords.push(430+6.5*i+.74*i*i);
  else for(let i=0;i<110;i++)coords.push(430+4.41*i+.147*i*i);
  const list=coords.slice(1).reverse().map(v=>-v).concat(coords),n=list.length;
  const verts=new Float32Array(n*n*3),cols=new Float32Array(verts.length),uv=new Float32Array(n*n*2),ix=[];
  const color=new T.Color();
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const k=j*n+i;
    let x=list[i],z=list[j];
    if(!lunar){
      // Equalize the transverse density on distant ridges. A regular
      // nonuniform Cartesian grid produces steep stripes down mountain faces.
      const mid=coords.length-1,r=Math.max(Math.abs(x),Math.abs(z));
      if(r>215){
        const beta=clamp((r-215)/312,0,1);
        const unit=r/Math.max(Math.abs(i-mid),Math.abs(j-mid));
        x=mix(x,(i-mid)*unit,beta);z=mix(z,(j-mid)*unit,beta);
      }
    }
    const y=ground(x,z),d=norm(x,z);
    verts.set([x,y,z],k*3);uv.set([x*.076,z*.076],k*2);
    const grain=rng()*.17+.827;
    if(lunar)color.setRGB(.71,.721,.78).multiplyScalar(grain*(.92+.047*Math.sin(x*.23+z*.14)));
    else{
      const shade=Math.sin(x*.086)*Math.sin(z*.053)+.68*Math.cos(x*.146+z*.086);
      color.setRGB(.060,.125,.036).lerp(new T.Color(.23,.223,.081),clamp(shade*.67,0,1));
      color.lerp(new T.Color(.28,.245,.21),clamp((y-22)/35,0,1));
      if(y>82)color.lerp(new T.Color(.82,.92,.97),clamp((y-82)/47,0,1));
      color.multiplyScalar(grain);
    }
    cols.set([color.r,color.g,color.b],k*3);
    if(i<n-1&&j<n-1)ix.push(k,k+n,k+1,k+n,k+n+1,k+1);
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(verts,3));
  geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setAttribute('color',new T.BufferAttribute(cols,3));
  geo.setIndex(ix);geo.computeVertexNormals();
  if(!lunar)alpineColour(geo);
  const soil=new T.MeshStandardMaterial({vertexColors:true,map:data.gravel,roughness:1,metalness:0});
  soil.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 terrainPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nterrainPoint=position;');
    shader.fragmentShader='varying vec3 terrainPoint;\n'+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      vec3 fine=texture2D(map,vMapUv*1.78).rgb;
      vec3 grain=texture2D(map,vMapUv*.227).rgb;
      float n=dot(fine,vec3(.28,.55,.17))+.40*dot(grain,vec3(.33));
      if(terrainPoint.y>21.){
        vec2 ridge=vec2(terrainPoint.x*.77+terrainPoint.z*.86,terrainPoint.y+terrainPoint.x*.26);
        vec3 stratum=texture2D(map,ridge*.0087).rgb;
        vec3 detail=texture2D(map,ridge*.036).rgb;
        n=mix(n,.124+dot(stratum+detail*.64,vec3(.37)),smoothstep(21.,48.,terrainPoint.y));
      }
      diffuseColor.rgb*=${lunar?'(n*.87+.057)':'(.32+n*1.06)'};
    `);
  };
  soil.customProgramCacheKey=()=>lunar?'ice':'grass';
  const land=mesh(scene,geo,soil);land.receiveShadow=true;
  const scatter=stone(lunar?562:91,2);
  const rocks=new T.InstancedMesh(scatter,new T.MeshLambertMaterial({color:lunar?0x888a8d:0x686757}),lunar?970:492);
  const o=new T.Object3D();
  for(let i=0;i<rocks.count;i++){
    const a=rng()*TAU,d=14+452*rng()**1.45,x=d*Math.sin(a),z=d*Math.cos(a);
    const y=ground(x,z),r=.15+rng()**4*(d>164?6.5:1.1);
    o.position.set(x,y+.18*r,z);o.scale.set(r*1.13,r*.81,r);
    o.rotation.set(rng()*.49,rng()*6,rng()*.59);o.updateMatrix();
    rocks.setMatrixAt(i,o.matrix);
  }
  rocks.castShadow=true;rocks.receiveShadow=true;scene.add(rocks);
  if(!lunar){forest(scene,ground);return meadow(scene,ground,compact)}
}
import {forest} from './grove.js';
function landingDeck(g,d,moon){
  const y=moon?1.205:.05;
  if(moon){
    cyl(g,metal,0,.55,0,11.42,12.57,1.1,32);
    cyl(g,dark,0,1.13,0,11.32,11.33,.143,32);
  }
  const m=moon?gold:strip;
  ring(g,m,0,y+.08,0,PAD_RADIUS,.093,H,0,0,64);
  ring(g,moon?white:strip,0,y+.07,0,9.47,.055,H,0,0,60);
  for(let j=0;j<32;j++){
    const a=j*TAU/32,x=Math.sin(a),z=Math.cos(a);
    if(j%4===0){
      box(g,dark,x*11,y+.14,z*11,.94,.31,.42,0,a);
      box(g,strip,x*11,y+.41,z*11,.83,.28,.29,0,a);
      glow(d,0x61dafa,4.84,x*11,y+.58,z*11,.76);
    }
    box(g,j%4===0?m:moon?white:strip,x*8.51,y+.06,z*8.51,.153,.091,j%4===0?1.57:.54,0,a);
  }
  if(moon){
    for(const x of [-1,1])box(g,white,x*1.7,y+.065,0,.34,.071,6);
    box(g,white,0,y+.066,0,3.61,.076,.39);
    decal(d,'LUNA   07','#ded8bd',null,0,y+.09,5.78,5.42,1.62,-H);
  }
  for(const s of [-1,1]){
    const x=s*15.5,z=-11;
    const h=roughLand(x,z,moon);
    cyl(g,metal,x,h+3,z,.134,.21,6.4,9);
    cyl(g,ochre,x,h+4,z,.196,.19,1.64,10);
    oval(g,gold,x,h+6.25,z,.21,.25,.21);
    glow(d,0xffbf64,4.25,x,h+6.25,z,.67);
  }
}
function lunarBase(g,d){
  for(let i=0;i<4;i++){
    const x=-32+i*12.5,z=-54.5;
    const h=roughLand(x,z,true);
    cyl(g,metal,x,h+1.82,z,.31,.68,5.1,9);
    arrayPanel(g,x,h+4.3,z,11.43,6.5,-.56,-.34);
    beam(g,white,[x-3,h+4,z],[x,h+1,z],.15);
  }
  for(const [x,z] of [[32,-13],[37,-24],[23,-30],[-33,-18]]){
    const h=roughLand(x,z,true);
    cyl(g,metal,x,h+1.4,z,4.6,5.47,4.1,12);
    cyl(g,white,x,h+5.74,z,4.44,4.63,5.2,16);
    oval(g,white,x,h+8.12,z,4.46,2.26,4.46);
    for(const m of [3,7])ring(g,m===3?ochre:dark,x,h+m,z,4.61,.29,H);
    for(let i=0;i<8;i++){
      const a=i/8*TAU;
      box(g,dark,x+Math.sin(a)*4.51,h+6,z+Math.cos(a)*4.51,2.54,1.19,.48,0,a);
      box(g,strip,x+Math.sin(a)*4.75,h+6,z+Math.cos(a)*4.75,1.63,.41,.082,0,a);
    }
    cyl(g,metal,x,h+10.8,z,.36,.38,1.44,8);
    oval(g,gold,x,h+11.61,z,.17,.31,.17);
  }
  for(const [x,z] of [[-22,4],[19,20]]){
    const h=roughLand(x,z,true);
    for(let i=0;i<4;i++){
      const px=x+i*1.52;
      cyl(g,i%3?white:metal,px,h+1.43,z,.68,.68,4.73,12);
      oval(g,white,px,h+3.8,z,.68,.55,.68);
      ring(g,ochre,px,h+2.83,z,.68,.093,H);
    }
    beam(g,metal,[x,h+3.85,z],[x+5.48,h+3.86,z],.19);
    beam(g,dark,[x+2.3,h+1.6,z],[x*.5,1,z*.5],.18);
  }
  for(const [x,z] of [[24,-24],[-48,-39]]){
    const h=roughLand(x,z,true);
    cyl(g,dark,x,h+9,z,.25,.64,19.7,10);
    cyl(g,white,x,h+19,z,3.58,.37,1.6,28,1.06);
    beam(g,metal,[x,h+19,z],[x,h+21,z+3.22],.11);
    oval(g,gold,x,h+21,z+3.22,.24,.24,.24);
    for(const a of [-1,1])beam(g,metal,[x,h+13,z],[x+a*6,h-.37,z],.057);
  }
  const loader=new T.Group();g.add(loader);
  loader.position.set(-17.81,roughLand(-17.81,-9,true),-9);loader.rotation.y=.72;
  bevel(loader,ochre,0,1.29,0,3.14,1.44,5.3,.14);
  bevel(loader,white,0,2.44,.97,2.8,2.46,2.7,.25);
  box(loader,dark,0,2.8,2.32,2.57,1.17,.22);
  for(const a of [-1,1])for(let i=0;i<3;i++)cyl(loader,dark,a*1.6,.62,-2+2*i,.74,.74,.87,14,0,0,H);
  beam(loader,ochre,[0,1.87,-1],[.52,4.35,-3.31],.35);
  beam(loader,metal,[.52,4.35,-3.31],[.55,2.13,-5.1],.23);
  box(loader,metal,.55,1.91,-5.3,2.16,1.4,1.29);
}
export class Landing{
  constructor(v,moon,shore=v.shore){
    this.shore=shore;
    this.screen=v;this.moon=moon;
    const scene=this.scene=new T.Scene();
    scene.environment=v.env;scene.environmentIntensity=moon?.31:.67;
    scene.fog=new T.FogExp2(moon?0x09121b:0x92b8d2,moon?.00038:.000828);
    const hemi=new T.HemisphereLight(moon?0x9aa5c0:0xd1e7ff,moon?0x6e717a:0x81b16d,moon?.51:1.32);
    const key=this.key=new T.DirectionalLight(moon?0xfff4d9:0xffefcd,moon?5.45:3.61);
    key.position.set(-66,moon?44:82,-26);key.castShadow=true;
    key.shadow.mapSize.setScalar(v.compact?768:1536);
    Object.assign(key.shadow.camera,{left:-64,right:64,bottom:-64,top:64,near:.1,far:196});
    key.shadow.bias=-.00021;key.shadow.normalBias=.026;
    const edge=new T.DirectionalLight(0x9dcafa,moon?.66:.37);edge.position.set(35,17,15);
    scene.add(key,hemi,edge);
    const base=new T.Group(),d=new T.Group();scene.add(base,d);
    this.grass=localTerrain(moon,shore.data,scene,v.compact);landingDeck(base,d,moon);
    if(moon)lunarBase(base,d);else this.water=ocean(scene,true);
    batch(base);
    this.shadow=fakeShadow(scene,0,1.39,0,23,18,.83);
    this.light=new T.PointLight(0x60cfff,145,22);scene.add(this.light);
    this.descenders=[];
    for(const x of [-2.74,2.74]){
      const jet=glow(scene,0x73ddff,5.77,0,0,0,.98);this.descenders.push({x,jet});
    }
    const halo=mesh(scene,new T.CylinderGeometry(10.21,10.21,36,48,1,true),new T.ShaderMaterial({
      vertexShader:`varying vec2 tex;
      void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 tex;
      void main(){gl_FragColor=vec4(.27,.82,1.,.39*pow(1.-tex.y,2.));}`,
      blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,transparent:true
    }),0,moon?19.15:18.0,0);
    this.halo=halo;
  }
  show(state,dt,u,controls){
    const p=state.self,t=this.screen.time,v=this.screen,s=this.scene,r=v.renderer;
    const dock=p.phase!=='land',moon=this.moon,vertical=v.vertical;
    const ground=terrainLevel(p.x,p.z,moon),h=dock?ground:p.h;
    const altitude=Math.max(0,h-ground);
    if(this.id!==p.id){
      if(this.ship)s.remove(this.ship);
      this.ship=makeShip(p.id);s.add(this.ship);this.id=p.id;
    }
    const ship=this.ship;
    ship.position.set(p.x,h+2.13,p.z);
    ship.setParts(p.parts);
    ship.rotation.set(dock?0:p.vz*.009,0,dock?0:-p.vx*.019);
    ship.run(t,dock?0:p.guard?.47:.18,p.guard,clamp(1-altitude/80,.03,1));
    this.halo.visible=!dock&&altitude>10;
    if(this.water)this.water.update(t,-4.38);
    if(this.grass)this.grass(v.reduce?0:t,altitude,!dock);
    this.shadow.position.set(p.x,ground+.19,p.z);
    this.shadow.material.opacity=.69*clamp(1.-altitude/39,0,1);
    this.light.position.set(p.x,h+1.03,p.z);this.light.intensity=dock?0:p.guard?253:109;
    for(const {x,jet} of this.descenders){
      jet.visible=!dock;jet.position.set(p.x+x,h+.38,p.z+1.74);
      jet.material.opacity=(p.guard?1:.42)+.09*Math.sin(t*37+x);
    }
    let c;
    if(controls.ceremony){
      const {sweep,time}=controls.ceremony;
      const pan=1.-(1.-sweep)**2;
      const yaw=.35+1.31*pan+.11*Math.sin(time*.18);
      const d=(vertical?37:26)+(1-pan)*21-7*pan;
      c=v.camera(vertical?60:53,vertical?.5:.595,.52,.18,8700);
      c.position.set(2.6*pan+Math.sin(yaw)*d,h+3.03+14.6*(1.-pan),Math.cos(yaw)*d);
      c.lookAt(p.x+3.1*pan,h+1.7,p.z-1.13*pan);
    }else if(dock){
      const a=.85+.13*Math.sin(t*.28)+(controls.orbit||0);
      c=v.camera(vertical?62:54,vertical?.5:.706,vertical?.247:.591,.32,8700);
      const radius=vertical?24.86/v.aspect:27.6;
      c.position.set(p.x+Math.sin(a)*radius,h+radius*.137+2.87,p.z+Math.cos(a)*radius);
      c.lookAt(p.x,h+1.91,p.z);
    }else{
      const high=clamp((altitude+3)/97,0,1);
      const d=vertical?32/Math.max(.54,v.aspect):31;
      const a=controls.orbit||0;
      c=v.camera(vertical?70:64,.5,.579,.33,8230);
      c.position.set(p.x+Math.sin(a)*d,h+2.7+d*(.38+.79*high),p.z+d*(1.-high*.94)*Math.cos(a));
      c.lookAt(p.x,h+2.14,p.z);
    }
    if(moon){
      c.updateMatrixWorld();
      const ey=clamp(.32+altitude*.011-(dock?.012:.02),.096,1.29);
      u.crisis.value=.78;u.worldPos.value.set(vertical?.10:dock?.351:-.374,ey,dock?.119:.098);
      u.spin.value.set(.335+t*.00043,.32);
      u.high.value=.82;u.gaze.value.set(c.position.x*.0008,c.position.y*.00061);
      v.sky.draw(r);
    }else this.shore.weather.draw(r,c,t,altitude,0,1);
    v.foreground(s);
    v.pad=project(v,0,moon?1.58:.34,0);
  }
}

