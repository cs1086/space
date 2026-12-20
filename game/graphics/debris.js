import * as T from 'three';
import {TAU,H,box,cyl,mesh,material,lit,ring,glow,batch,halo} from './kit.js';
import {clamp,norm,rand} from '../core/world.js';

export const GATE={slip:['引力加速','#ffcd7e'],charge:['電力','#80e5ff'],fuel:['燃料','#82f8ba']};
const dark=material(0x4d5562,.37,.63),chrome=material(0x8b9ba4,.42,.68);
function ringAssembly(key){
  const g=new T.Group(),rigid=new T.Group(),color=GATE[key][1],beam=lit(color,2.36);
  g.add(rigid);
  ring(rigid,dark,0,0,0,8.96,.31,0,0,0,64);
  ring(rigid,beam,0,0,.144,8.62,.135,0,0,0,64);
  ring(rigid,beam,0,0,.16,9.27,.061,0,0,0,64);
  for(let i=0;i<32;i++){
    const a=i*TAU/32,x=Math.sin(a),y=Math.cos(a);
    if(i%4===0){
      box(rigid,dark,x*9.33,y*9.33,0,1.53,1.99,.93,0,0,-a);
      box(rigid,chrome,x*9.54,y*9.54,0,1.77,1.37,.985,0,0,-a);
      box(rigid,beam,x*9.18,y*9.18,.55,.81,1.5,.138,0,0,-a);
      glow(g,color,5.8,x*9.4,y*9.4,.95,.73);
    }else{
      box(rigid,i%2===0?chrome:dark,x*8.97,y*8.97,.028,1.29,.57,.72,0,0,-a);
      box(rigid,beam,x*8.98,y*8.98,.399,1.19,.24,.087,0,0,-a);
    }
  }
  batch(rigid,false);
  const spill=new T.ShaderMaterial({
    uniforms:{ink:{value:new T.Color(color)},time:{value:0}},
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
    vertexShader:`varying vec2 v;
    void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform vec3 ink;uniform float time;
    void main(){
      float r=length(v)*3.2;
      float glow=.59*exp(-abs(r-1.)*8.);
      float band=1.-abs(fract(r*4.-time*1.3)*2.-1.);
      float ripple=(.09+.18*pow(band,10.))*smoothstep(.2,1.,r)*(1.-smoothstep(.9,1.,r));
      gl_FragColor=vec4(ink,glow+ripple);
    }`});
  mesh(g,new T.PlaneGeometry(28,28),spill,0,0,-.35);
  g.userData.field=spill.uniforms;
  return g;
}
export function stone(seed,detail=7){
  const rng=rand(seed),geo=new T.IcosahedronGeometry(1,detail);
  const p=geo.attributes.position,shade=[];
  const k=16*rng(),j=rng()*14,sy=.78+rng()*.29,sz=.81+rng()*.35;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    let r=.935+.113*Math.sin(z*4.6+k)*Math.cos(4*x+1.9*y-j)+.082*Math.cos(z*2.8-3.18*y+k);
    r+=Math.sin(x*8.9-y*4.8+k)*Math.cos(z*9.1+2.5*y+j)*.079;
    r+=Math.cos(19*x-z*12+j)*Math.sin(8*z+13*y+k)*.041;
    r+=Math.sin(x*51+y*43+z*81)*.019;
    p.setXYZ(i,x*r,y*sy*r,z*sz*r);
    const k1=.57+.53*clamp((r-.73)*2.84,0,1);
    shade.push(k1,k1,k1);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(shade,3));
  geo.computeVertexNormals();
  const normal=geo.attributes.normal,v=new T.Vector3(),face=new T.Vector3();
  for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i).normalize();face.fromBufferAttribute(normal,i);
    face.lerp(v,.47).normalize();normal.setXYZ(i,face.x,face.y,face.z);
  }
  return geo;
}
function asteroidMaterial(tex){
  return new T.ShaderMaterial({
    uniforms:{rock:{value:tex}},vertexColors:true,
    vertexShader:`varying vec3 p,n,wall;
    varying float tone;
    void main(){
      p=position;wall=normal;tone=color.r;
      vec4 v=vec4(position,1.);
      vec3 localN=normal;
      #ifdef USE_INSTANCING
        v=instanceMatrix*v;localN=normalize(mat3(instanceMatrix)*localN);tone*=.59;
      #endif
      n=normalize(mat3(modelMatrix)*localN);
      gl_Position=projectionMatrix*modelViewMatrix*v;
    }`,
    fragmentShader:`varying vec3 p,n,wall;
    varying float tone;
    uniform sampler2D rock;
    vec3 albedo(vec2 u){return texture2D(rock,u*.98).rgb*(.65+texture2D(rock,u*5.31).rgb*.98);}
    void main(){
      vec3 mat=abs(normalize(wall));mat=pow(mat,vec3(6.));mat/=dot(mat,vec3(1.));
      vec3 a=albedo(p.zy)*mat.x+albedo(p.xz)*mat.y+albedo(p.xy)*mat.z;
      float sun=dot(n,normalize(vec3(-.614,.80,.218)));
      float bounce=max(0.,dot(n,normalize(vec3(.53,-.32,-.51))));
      float edge=pow(max(0.,1.-abs(n.z)),3.);
      a=mix(a,vec3(dot(a,vec3(.24,.64,.12))),.67);
      vec3 col=(a*vec3(.61,.65,.71)*tone);
      col*=vec3(.096,.118,.19)+vec3(.31,.5,.86)*bounce+vec3(1.38,1.19,1.03)*max(0.,sun);
      col+=edge*vec3(.038,.047,.067);
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
  });
}
export class Lanes{
  constructor(scene,data){
    this.group=new T.Group();scene.add(this.group);
    this.stones=Array.from({length:6},(_,k)=>stone(1587+k*315,13));
    const mat=this.mat=asteroidMaterial(data.gravel);
    this.objects=Array.from({length:5},()=>{
      const g=new T.Group();this.group.add(g);
      const rocks=Array.from({length:9},(_,i)=>mesh(g,this.stones[i%6],mat));
      const holder=new T.Group();g.add(holder);
      return {g,rocks,holder,key:''};
    });
    this.rings=Object.fromEntries(Object.keys(GATE).map(k=>[k,ringAssembly(k)]));
    const r=rand(32336),v=[],col=[];
    for(let i=0;i<530;i++){
      const x=185*(r()-.5),y=105*(r()-.5),z=r()*350,c=.29+.56*r();
      v.push(x,y,-z);col.push(c*.67,c*.81,c);
    }
    const dustGeo=new T.BufferGeometry();dustGeo.setAttribute('position',new T.Float32BufferAttribute(v,3));
    dustGeo.setAttribute('color',new T.Float32BufferAttribute(col,3));
    const material=new T.ShaderMaterial({
      vertexColors:true,uniforms:{distance:{value:0},boost:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:`uniform float distance,boost;varying vec4 tint;
        void main(){
          vec3 p=position;
          p.z=mod(p.z+distance,350.)-329.;
          vec4 v=modelViewMatrix*vec4(p,1.);
          tint=vec4(color,smoothstep(0.,2.,-v.z)*(1.-smoothstep(100.,326.,-v.z)));
          gl_PointSize=clamp(165./max(-v.z,1.),1.,5.);
          gl_Position=projectionMatrix*v;
        }`,
      fragmentShader:`varying vec4 tint;void main(){gl_FragColor=tint*(1.-smoothstep(.1,.51,distance(gl_PointCoord,vec2(.5))));}`
    });
    this.dust=new T.Points(dustGeo,material);this.dust.frustumCulled=false;this.group.add(this.dust);
    // Far-field debris stays clear of the entire steerable corridor.
    this.field=new T.InstancedMesh(stone(991,5),mat,83);
    const obj=new T.Object3D();
    for(let i=0;i<this.field.count;i++){
      const a=r()*TAU,d=107+r()*200;
      obj.position.set(Math.cos(a)*d,Math.sin(a)*d,-r()*1170);
      obj.rotation.set(r()*6,r()*6,r()*6);obj.scale.setScalar(2+r()**2*15);
      obj.updateMatrix();this.field.setMatrixAt(i,obj.matrix);
    }
    this.group.add(this.field);
  }
  update(t,p,course){
    this.group.visible=true;
    this.dust.material.uniforms.distance.value=p.distance;
    this.field.position.z=p.distance*.029%220;
    this.field.rotation.z=t*.0032;
    for(const r of Object.values(this.rings))r.userData.field.time.value=t;
    let count=0;
    for(let i=Math.max(p.cursor-1,0);i<course.length;i++){
      const data=course[i],z=p.distance-data.distance;
      if(z>47)continue;
      if(z< -1220||count>=this.objects.length)break;
      const {g,rocks,holder}=this.objects[count++];
      g.visible=true;g.position.z=z;
      if(holder.name!==data.kind){
        holder.clear();holder.name=data.kind;
        holder.add(this.rings[data.kind].clone());
      }
      holder.rotation.z=t*.154;holder.position.set(data.x,data.y,0);
      for(const [index,rock] of rocks.entries()){
        const h=data.rocks[index];rock.visible=!!h;
        if(!h)continue;
        rock.geometry=this.stones[h.shape];
        rock.position.set(h.x,h.y,0);rock.scale.setScalar(h.radius);
        rock.rotation.set(h.rot+h.spin*t,h.rot*.69-h.spin*t,h.rot*1.45);
      }
    }
    for(;count<this.objects.length;count++)this.objects[count].g.visible=false;
  }
}
