import * as T from 'three';
import {box,bevel,cyl,oval,ring,wing,beam,decal,material,lit,mesh,glow,batch,H,TAU} from './kit.js';
import {COLOURS,rand,clamp} from '../core/world.js';

// Mapping the paint in local space keeps the wear aligned across armour plates.
function enamel(color,rough,metal){
  const mat=material(color,rough,metal).clone();
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 panelPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n panelPos=position;');
    shader.fragmentShader=`varying vec3 panelPos;
      float scramble(vec2 p){
        vec3 u=fract(p.xyx*vec3(.1043,.0972,.1342));
        u+=dot(u,u.yzx+19.9);
        return fract((u.x+u.y)*u.z);
      }
    `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 coord=vec2(panelPos.x*.97-panelPos.y*.72,panelPos.z);
      vec2 p=coord*vec2(1.52,1.08);
      p.y+=.23*floor(p.x);
      vec2 q=abs(fract(p)-.5);
      vec2 fine=fwidth(coord);
      float line=smoothstep(.481,.499,max(q.x,q.y))*.58;
      float grain=scramble(floor(coord*113.));
      float rivet=1.-smoothstep(.004,.017,length(abs(q)-vec2(.448,.465)));
      float weather=.92+.12*scramble(floor(p))+(grain-.54)*.12;
      weather-=max(line,rivet*.57)*(1.-smoothstep(.016,.094,length(fine)));
      diffuseColor.rgb*=weather;
    `);
  };
  return mat;
}
const white=enamel(0xc5cdd3,.50,.42), slat=enamel(0x77818d,.43,.55);
const graphite=material(0x1c252e,.42,.49),dark=material(0x0b131c,.48,.4);
const steel=material(0x49535f,.31,.7),black=material(0x060c12,.41,.4);
const glass=material(0x10293a,.12,.69),lamp=lit(0x9ee6ff,3.2);
const panels=new Map(),hardware=new Map();

// Faceted pressure hull. Each profile is [fore/aft, beam radius, vertical radius, lift].
function hull(g,mat,rows,segments=10){
  const geo=new T.BufferGeometry(),v=[],uv=[],idx=[];
  for(const [i,[z,rx,ry,y]] of rows.entries()){
    for(let k=0;k<=segments;k++){
      const a=(k+.5)*TAU/segments;
      v.push(Math.sin(a)*rx,y+Math.cos(a)*ry,z);
      uv.push(k/segments,(z+9)/16);
      if(i>0&&k<segments){
        const p=(i-1)*(segments+1)+k;
        idx.push(p,p+segments+1,p+1,p+1,p+segments+1,p+segments+2);
      }
    }
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(idx);geo.computeVertexNormals();
  return mesh(g,geo.toNonIndexed(),mat);
}
function hullBody(id){
  if(panels.has(id))return panels.get(id).clone();
  const g=new T.Group(),accent=material(id===0?'#eb812b':COLOURS[id],.33,.37);
  const s=rand(474);
  hull(g,graphite,[[-8.18,.08,.09,.06],[-7.44,.59,.30,.13],[-4.5,1.22,.95,.21],[-2,1.61,1.13,.13],[2.8,1.75,1.22,.03],[5.19,1.49,1.09,.01],[5.80,1.12,.93,.08],[5.83,.03,.03,.06]]);
  hull(g,white,[[-7.84,.30,.18,.12],[-7.26,.67,.37,.18],[-5.11,1.17,.80,.26],[-3.84,1.39,.97,.26],[-3.72,1.39,.94,.26]]);
  hull(g,glass,[[-6.22,.54,.31,.62],[-5.41,.91,.51,.88],[-3.59,1.105,.78,1.11],[-2.59,1.02,.82,1.12],[-2.43,.71,.72,1.13]]);
  hull(g,white,[[-3.21,1.27,.79,.84],[-2.5,1.40,1.05,.92],[-1.61,1.47,1.04,.87],[.57,1.69,.96,.68],[2.23,1.60,.77,.62]]);
  hull(g,steel,[[-.2,1.61,1.17,.28],[2.5,1.78,1.17,.3],[4.73,1.63,1.08,.22],[5.17,1.38,1.02,.07]]);
  hull(g,accent,[[-7.3,.69,.38,.18],[-7.04,.751,.43,.20]]);
  beam(g,slat,[0,.92,-6.03],[0,1.919,-3.28],.044);
  beam(g,white,[0,1.92,-3.28],[0,1.99,-2.50],.047);
  for(const a of [-1,1]){
    beam(g,white,[a*.79,.99,-5.61],[a*1.12,1.29,-3.61],.044);
    beam(g,graphite,[a*1.11,1.30,-3.62],[a*.87,1.78,-3.13],.073);
    for(let i=0;i<5;i++)box(g,graphite,a*(1.3+i*.046),.61,-3.32+i*.16,.11,.25,.09,.08,0,a*-.13);
    bevel(g,white,a*1.537,.17,.41,.46,1.12,4.82,.15,0,-a*.043);
    bevel(g,accent,a*1.76,.47,-1.26,.075,.31,.96,.01);
    wing(g,graphite,[[a*.9,-4.4],[a*2.1,-2.8],[a*4.02,.46],[a*7.74,3.89],[a*7.95,4.93],[a*5.37,4.64],[a*2.15,3.92],[a*.8,3.81]],-.36,.37,.13);
    wing(g,white,[[a*1.1,-4.3],[a*2.08,-2.8],[a*4.29,.75],[a*7.64,3.92],[a*7.83,4.62],[a*2.03,3.31]],-.073,.17,.05);
    wing(g,accent,[[a*4.02,.64],[a*4.56,1.12],[a*6.42,4.22],[a*5.9,4.1]],.048,.031,.01);
    wing(g,steel,[[a*3.52,3.61],[a*7.71,4.71],[a*7.89,4.93],[a*3.57,4.34]],-.133,.11,.025);
    wing(g,graphite,[[a*7.22,3.63],[a*7.74,3.97],[a*7.9,4.66],[a*7.41,4.61]],.11,.13,.03);
    bevel(g,graphite,a*7.65,.25,4.13,.22,.55,2.12,.095);
    bevel(g,white,a*7.68,.23,3.85,.24,.61,1.27,.10);
    box(g,accent,a*7.68,.53,3.91,.17,.04,.42);
    oval(g,lit(a<0?0xff4841:0x3affcf,3),a*7.67,.28,5.18,.095,.1,.09,8);
    beam(g,steel,[a*7.61,.23,3.04],[a*7.61,.23,2.39],.046);
    for(let i=0;i<3;i++){
      const x=3.9+i*.78;
      box(g,slat,a*x,.074,3,.026,.017,1.4-i*.17,0,a*.13);
      for(let j=0;j<4;j++)box(g,steel,a*(x+.105+j*.064),.074,3.46+i*.15,.04,.022,.24,.038);
    }
    const x=a*2.68;
    // Pivoting nacelles with segmented heat shields, intake lips and nozzle petals.
    cyl(g,graphite,x,.1,1.9,1.14,.827,8.02,12,H);
    cyl(g,white,x,.11,-1.27,1.061,.77,1.92,12,H);
    cyl(g,black,x,.11,-2.22,.725,.724,.13,12,H);
    ring(g,slat,x,.11,-2.27,.697,.056,0,0,0,18);
    cyl(g,steel,x,.11,-2.46,.33,.038,.38,9,H);
    cyl(g,white,x,.10,1.85,1.23,1.097,3.81,12,H);
    cyl(g,accent,x,.10,.52,1.14,1.137,.54,12,H);
    for(let j=0;j<3;j++)cyl(g,steel,x,.1,1.06+j*.22,1.144+j*.01,1.144+j*.01,.06,12,H);
    bevel(g,slat,x,.845,2.62,.39,.98,3.17,.095);
    bevel(g,dark,x,1.33,2.6,.42,.12,2.39,.064);
    for(let j=0;j<10;j++)box(g,steel,x,1.41,1.57+j*.227,.35,.079,.119,-.3);
    bevel(g,white,x+a*.806,.77,2.27,.47,.65,3.00,.082);
    for(let j=0;j<5;j++)box(g,graphite,x+a*.78,1.101,2.31+j*.152,.3,.026,.087);
    box(g,lamp,x+a*.78,1.108,1.64,.28,.036,.081);
    cyl(g,graphite,x,.09,4.35,1.17,1.24,1.27,16,H);
    for(const z of [3.84,4.13,4.85,5.27,5.7])cyl(g,slat,x,.09,z,1.16,1.16,.07,16,H);
    for(let j=0;j<16;j++){
      const r=j*TAU/16,y=.09+Math.cos(r)*1.122,xx=x+Math.sin(r)*1.122;
      box(g,j%4===0?white:steel,xx,y,5.45,.35,.092,1.40,0,0,-r);
      box(g,black,xx,y,6.12,.339,.104,.31,0,0,-r);
    }
    cyl(g,dark,x,.09,5.96,1.127,1.03,.49,24,H);
    for(const [r,mat,z] of [[1.12,graphite,6.16],[.98,slat,6.18],[.84,black,6.195],[.71,lamp,6.211],[.55,steel,6.218]]){
      ring(g,mat,x,.09,z,r,r>.9?.074:.043);
    }
    cyl(g,lit(0x4baeff,4),x,.09,6.215,.55,.55,.035,28,H);
    // Canted vertical fins.
    const fin=new T.Group();
    fin.position.set(x+a*.65,.68,2.03);fin.rotation.z=-a*.30;g.add(fin);
    const fmat=[graphite,white,accent,graphite];
    const finShape=[[[-.85,0],[2.52,2.87],[3.73,2.9],[3.2,0]],[[-.64,.12],[2.52,2.74],[3.59,2.75],[3.09,.12]],[[1.86,2.12],[2.49,2.73],[3.55,2.73],[3.46,2.1]],[[1.46,1.0],[2.48,1.87],[3.39,1.91],[3.24,1.0]]];
    for(let i=0;i<4;i++){
      const shape=new T.Shape(finShape[i].map(([u,v])=>new T.Vector2(-u,v)));
      mesh(fin,new T.ExtrudeGeometry(shape,{depth:.12,bevelSegments:1,bevelSize:.015,bevelThickness:.017}),fmat[i],i*.034,0,0,0,H,0);
      if(i>0)mesh(fin,fin.children.at(-1).geometry,fmat[i],-i*.034,0,0,0,H,0);
    }
    for(let j=0;j<7;j++)box(g,j===2?accent:steel,a*(1.27+.1*s()),1.19,1.53+j*.47,.29,.22,.38);
    beam(g,slat,[a*1.42,.17,-3],[a*1.82,-.2,2.79],.079);
    beam(g,steel,[a*1.9,.5,3.64],[a*1.56,.79,5.25],.087);
    for(let j=0;j<14;j++)cyl(g,steel,a*(2.95+.19*s()),1.098,.91+j*.19,.036,.036,.05,5);
  }
  bevel(g,white,0,1.27,2.65,2.14,.69,3.75,.144);
  bevel(g,graphite,0,1.63,2.62,1.81,.15,2.51,.064);
  for(let k=0;k<9;k++)bevel(g,k===1?accent:slat,0,1.737,1.49+k*.287,1.63,.11,.19,.035,.05);
  box(g,accent,0,1.781,.13,.49,.12,1.86,.09);
  cyl(g,dark,0,.035,5.63,1.045,1.032,.96,12,H);
  cyl(g,steel,0,.035,6.038,1.033,.83,.4,20,H);
  cyl(g,black,0,.035,6.24,.92,.92,.078,24,H);
  ring(g,lit(0x70c8ff,3),0,.035,6.289,.73,.082);
  cyl(g,lamp,0,.035,6.287,.625,.625,.057,24,H);
  bevel(g,steel,0,-1.02,.1,1.24,.53,7.23,.16);
  bevel(g,accent,0,.72,4.92,1.69,.36,.63,.08);
  for(let j=0;j<3;j++)box(g,lamp,(j-1)*.35,.971,4.94,.17,.061,.08);
  batch(g);
  decal(g,'MG–0'+(id+1),'#192734',null,5.51,.11,3.297,1.39,.46,-H,0,-.243);
  decal(g,'07','#263345',null,-5.141,.11,3.045,1.1,.6,-H,0,.21);
  panels.set(id,g);
  return g.clone();
}
function equipment(key){
  if(hardware.has(key))return hardware.get(key).clone();
  const g=new T.Group();
  if(key==='tank'){
    cyl(g,slat,0,0,0,.47,.47,3.06,14,H);
    for(let i=-1;i<=1;i++)cyl(g,i===0?0xe19a3e:white,0,0,i*.94,.53,.53,.82,14,H);
    for(const a of [-1,1])oval(g,graphite,0,0,a*1.45,.48,.48,.32);
  }else if(key==='scan'){
    cyl(g,steel,0,.27,0,.08,.24,1.05);
    cyl(g,white,0,1.0,0,.82,.21,.28,20,.37);
    cyl(g,graphite,0,1.14,.04,.76,.59,.02,20,.37);
    beam(g,slat,[0,1.04,0],[0,1.54,.26],.038);
    oval(g,lamp,0,1.55,.27,.1,.1,.1,8);
  }else{
    bevel(g,graphite,0,0,0,.92,.73,2.9,.108);
    for(let i=0;i<4;i++){
      bevel(g,key==='armour'?slat:key==='cell'?0x256177:key==='miner'?0xc17731:white,0,.31,-1.04+i*.68,.89,.54,.57,.054);
      box(g,key==='lab'?lit(0x97eabb,2):key==='cell'?lamp:steel,0,.59,-1.04+i*.68,.65,.034,.087);
    }
  }
  batch(g);hardware.set(key,g);
  return g.clone();
}


const jetMat=()=>new T.ShaderMaterial({
  uniforms:{time:{value:0},heat:{value:0}},
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
  vertexShader:`varying vec2 vUv;
  void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 vUv;
  uniform float time;uniform float heat;
  void main(){
    float q=vUv.y;
    float turb=sin(q*78.+time*31.+vUv.x*29.)*.05+sin(q*57.-time*27.)*.04;
    float shock=pow(max(0.,cos(q*31.-time*2.)),5.)*.3;
    vec3 blue=mix(vec3(.18,.66,1.),vec3(.21,.27,.99),q);
    vec3 fire=mix(blue,vec3(1.,.51,.19),heat);
    gl_FragColor=vec4(mix(vec3(.79,.97,1.),fire,smoothstep(0.,.19,q)),(.51+turb+shock)*pow(1.-q,1.58));
  }`
});
export function makeShip(id=0,details=true){
  const root=new T.Group(),body=hullBody(id);root.add(body);
  const mods=new T.Group();root.add(mods);
  const gear=new T.Group();
  for(const [x,z] of [[0,-4.9],[-2.73,2.71],[2.73,2.71]]){
    beam(gear,graphite,[x,-.65,z+.07],[x,-1.98,z+.49],.15);
    beam(gear,slat,[x,-.62,z-.51],[x,-1.81,z+.43],.087);
    cyl(gear,graphite,x,-1.96,z+.48,.28,.48,.18,8);
  }
  batch(gear);root.add(gear);
  const jets=[],mat=jetMat();
  for(const [x,z] of [[-2.68,6.24],[0,6.38],[2.68,6.24]]){
    const light=glow(root,0x549dff,4.1,x,.09,z+.12,.77);
    if(details){
      const center=glow(root,0xbef0ff,2.69,x,.09,z+.35,1);
      jets.push({light,center,x});
    }else jets.push({light,x});
    const jet=mesh(root,new T.CylinderGeometry(.24,x?.75:.62,1,18,1,true),mat,x,.09,z,H);
    jets.at(-1).jet=jet;jets.at(-1).z=z;
  }
  const exhaust=details?glow(root,0x83c8ff,11,0,.06,6.85,.37):null;
  let current='';
  root.userData.type='ship';
  root.setParts=(parts=[])=>{
    const key=parts.join();
    if(key===current)return;
    current=key;mods.clear();
    parts.forEach((part,i)=>{
      const block=equipment(part);
      block.position.set((i?1:-1)*1.52,1.24,2.58);
      mods.add(block);
    });
  };
  root.run=(time,power=0,brake=false,landing=0)=>{
    const len=Math.max(0,power*(2.7+Math.sin(time*37)*.16+Math.cos(time*26)*.25));
    mat.uniforms.time.value=time;mat.uniforms.heat.value=brake?1:0;
    for(const e of jets){
      e.jet.visible=power>.06;
      const d=len*(e.x?1:1.29);
      e.jet.scale.y=d;e.jet.position.z=e.z+d*.49;
      e.light.material.opacity=.22+Math.min(.78,power*.85);e.light.scale.setScalar(2.5+power*3.55);
      if(e.center)e.center.material.opacity=.53+Math.min(.47,power*.66);
    }
    if(exhaust)exhaust.material.opacity=power*.33;
    gear.visible=landing>.05;gear.scale.y=Math.max(.05,landing);
  };
  root.run(0);return root;
}

