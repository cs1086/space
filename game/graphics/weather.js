import * as T from 'three';
import {quadVertex} from './orbit.js';
import {TAU,mesh,halo,glow} from './kit.js';
import {rand,mix,clamp} from '../core/world.js';

const noise=`
float rnd(vec2 p){
  vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
}
float n2(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+vec2(1)),f.x),f.y);
}
float fbm(vec2 p){
  mat2 m=mat2(.8,.6,-.6,.8);float a=0.,k=.56;
  for(int i=0;i<5;i++){a+=n2(p)*k;p=m*p*2.11+4.7;k*=.49;}
  return a;
}`;
export class Weather{
  constructor(){
    this.scene=new T.Scene();this.camera=new T.Camera();
    this.params={
      inverse:{value:new T.Matrix4()},look:{value:new T.Matrix4()},clock:{value:0},
      altitude:{value:0},storm:{value:.3},blue:{value:0},sun:{value:new T.Vector3(.42,.284,-.793).normalize()}
    };
    const mat=new T.ShaderMaterial({
      uniforms:this.params,depthTest:false,depthWrite:false,toneMapped:false,
      vertexShader:quadVertex,fragmentShader:`
      varying vec2 pos;
      uniform mat4 inverse,look;
      uniform float clock,altitude,storm,blue;
      uniform vec3 sun;
      ${noise}
      // A distant gas giant above the fictional settlement, in a fixed
      // world-space direction. Clouds occlude both the disk and its rings.
      vec3 neighbour(vec3 sky,vec3 ray){
        vec3 center=normalize(vec3(-.947,.242,-.19));
        float eye=dot(center,ray);
        if(eye<.945)return sky;
        vec3 east=normalize(cross(center,vec3(0.,1.,0.))),north=cross(east,center);
        vec2 p=vec2(dot(ray,east),dot(ray,north))/(.119*eye);
        p=mat2(.953,-.303,.303,.953)*p;
        float r=length(p);
        float ring=length(vec2(p.x,p.y*3.91));
        float face=smoothstep(.989,1.008,r);
        float z=sqrt(max(0.,1.-r*r));
        float lat=p.y*.964-z*.267;
        float n=n2(vec2(lat*25.,p.x*1.44))+.44*n2(vec2(lat*105.,p.x*3.));
        vec3 tint=mix(vec3(.56,.54,.53),vec3(1.,.918,.756),smoothstep(.43,.93,n));
        float shine=max(0.,dot(vec3(p,z),normalize(vec3(.46,.76,.14))));
        vec3 body=sky*.63+.66*tint*sqrt(shine)+vec3(.10,.131,.18)*pow(min(r,1.),6.);
        float bands=smoothstep(1.26,1.38,ring)*(1.-smoothstep(2.05,2.22,ring));
        float gap=1.-.91*smoothstep(0.,.022,.043-abs(ring-1.92));
        bands*=gap*(.52+.48*n2(vec2(ring*92.,.8)))*max(face,step(0.,-p.y));
        vec3 col=mix(body,sky,face)+vec3(.49,.39,.27)*bands;
        return mix(sky,col,smoothstep(.04,.29,ray.y)*.94);
      }
      void main(){
        vec3 rd=normalize(mat3(look)*(inverse*vec4(pos*2.-1.,1.,1.)).xyz);
        float e=rd.y;
        float l=max(dot(rd,sun),0.);
        float dusk=storm*(1.-blue);
        vec3 orange=mix(vec3(1.,.658,.398),vec3(.92,.96,1.),blue);
        vec3 top=mix(vec3(.055,.156,.272),vec3(.046,.354,.652),blue);
        vec3 mid=mix(vec3(.46,.55,.60),vec3(.48,.77,.89),blue);
        vec3 hor=mix(vec3(.87,.703,.551),vec3(.96,.91,.80),blue);
        vec3 base=mix(hor,mid,smoothstep(-.03,.19,e));
        base=mix(base,top,clamp(pow(max(0.,e),.46),.0,1.));
        vec3 veryHigh=vec3(.026,.16,.352)*max(.16,1.-e);
        base=mix(base,veryHigh,.91*smoothstep(950.,7900.,altitude));
        base+=orange*(.15*pow(l,4.)+.36*pow(l,19.)+.46*pow(l,100.));
        if(blue>.9&&e>.035)base=neighbour(base,rd);
        if(e>-.047){
          vec2 st=rd.xz*(1.11/max(.105,e+.122));
          vec2 cloud=st+vec2(-.007*clock,.021*clock);
          float h=fbm(cloud*.84+1.3);
          float cloudBase=.40+.138*blue-.049*dusk;
          float sh=fbm(cloud*2.45+vec2(23.62,1.31));
          float density=smoothstep(cloudBase-.036,cloudBase+.184,h+.14*(sh-.48));
          float soft=smoothstep(cloudBase-.014,cloudBase+.29,h+.14*(sh-.48));
          vec3 shadow=mix(vec3(.163,.208,.262),vec3(.58,.725,.827),blue);
          vec3 bright=mix(vec3(.758,.731,.703),vec3(1.),blue);
          vec3 lit=mix(bright,shadow,soft);
          lit+=orange*(1.-soft)*(.31*pow(l,3.)+.72*pow(l,12.));
          lit+=.085*sh-.066;
          float occlusion=density*smoothstep(-.024,.118,e)*(1.-smoothstep(1200.,5000.,altitude));
          base=mix(base,lit,occlusion);
          base+=vec3(1.,.89,.69)*(.73*pow(l,340.)+1.35*smoothstep(.9996,.99985,l))*(1.-occlusion*.87);
          if(dusk>0.){
            float mask=fbm(vec2(rd.x+.74*rd.z+.008*clock,e*.78)*4.+12.);
            float grit=smoothstep(.035,.18,mask*.54-e)*smoothstep(-.23,.19,-rd.x)*dusk;
            base=mix(base,vec3(.664,.469,.306)+.18*mask,grit*.84);
          }
        }
        if(e<.07){
          vec2 st=rd.xz*(1.03/max(.12,abs(e)+.08));
          float farcloud=fbm(st*1.4+clock*.003);
          vec3 haze=mix(vec3(.48,.56,.61),vec3(.84,.84,.77),farcloud);
          base=mix(base,haze,smoothstep(200.,1850.,altitude)*(1.-smoothstep(-.32,.06,e)));
        }
        gl_FragColor=vec4(base+.013*(rnd(gl_FragCoord.xy)-.5),1.);
      }`});
    const quad=mesh(this.scene,new T.PlaneGeometry(2,2),mat);quad.frustumCulled=false;
  }
  draw(r,cam,t,h=0,storm=.4,blue=0){
    const u=this.params;
    cam.updateMatrixWorld();
    u.inverse.value.copy(cam.projectionMatrixInverse);u.look.value.copy(cam.matrixWorld);
    u.clock.value=t;u.altitude.value=h;u.storm.value=storm;u.blue.value=blue;
    r.render(this.scene,this.camera);
  }
}
export function ocean(group,blue=false){
  const material=new T.ShaderMaterial({uniforms:{clock:{value:0},blue:{value:blue?1:0}},
    vertexShader:`varying vec3 wp;
      void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
    fragmentShader:`varying vec3 wp;uniform float clock,blue;
      ${noise}
      void main(){
        vec3 dir=cameraPosition-wp;float dist=length(dir);dir/=dist;
        vec2 p=wp.xz;
        float ripple=1.-.95*smoothstep(65.,970.,dist);
        float a=mix(.5,n2(p*vec2(.22,1.2)-clock*.74),ripple);
        float b=mix(.5,n2(p*vec2(.45,2.2)+vec2(.14,-.73)*clock),ripple);
        float c=mix(.5,n2(p*vec2(.21,.17)+clock*.21),ripple);
        vec3 N=normalize(vec3(.21*(b-.5),1.,(a+c-1.)*.24));
        vec3 rd=reflect(-dir,N),sun=normalize(vec3(.42,.284,-.793));
        float f=pow(1.-clamp(dot(dir,N),0.,1.),3.4);
        float l=max(dot(rd,sun),0.);
        vec3 surf=mix(vec3(.072,.151,.186),vec3(.074,.45,.52),blue);
        vec3 sky=mix(vec3(.69,.602,.477),vec3(.63,.806,.85),blue);
        vec3 col=mix(surf,sky*vec3(.82,.95,1.),.12+.76*f+.17*(a+b-1.));
        col+=vec3(1.,.841,.661)*(.28*pow(l,13.)+.58*pow(l,149.)+1.7*pow(l,712.));
        col+=vec3(.68,.806,.87)*smoothstep(.93,.98,(a*.6+b*.2+c*.2))*.55;
        vec3 reflected=mix(sky,vec3(.41,.56,.64),smoothstep(100.,710.,cameraPosition.y));
        col=mix(col,reflected,1.-exp(-dist*mix(.00073,.00016,smoothstep(85.,745.,cameraPosition.y))));
        col+=.035*(n2(p*.034)+n2(p*.14+clock*.41)-1.);
        col=mix(col,vec3(.80,.695,.59),smoothstep(.76,.98,1.-abs(dir.y))*.77);
        gl_FragColor=vec4(col,1.);
      }`});
  const sea=mesh(group,new T.PlaneGeometry(26000,26000),material,0,0,0,-Math.PI*.5);
  sea.update=(t,level)=>{sea.position.y=level;material.uniforms.clock.value=t};
  return sea;
}
// Each plume consists of independently rolling billows facing the camera.
let soot;
function smokeMap(){
  if(soot)return soot;
  const c=document.createElement('canvas');c.width=c.height=128;
  const ctx=c.getContext('2d'),rng=rand(890);
  for(let i=0;i<280;i++){
    const a=rng()*TAU,d=rng()*45,x=64+Math.cos(a)*d,y=64+Math.sin(a)*d,r=7+rng()*12;
    const grad=ctx.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,'rgba(255,255,255,.27)');grad.addColorStop(.53,'rgba(232,238,242,.16)');grad.addColorStop(1,'rgba(240,247,248,0)');
    ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  soot=new T.CanvasTexture(c);return soot;
}
export function smokeColumn(group,x,y,z,size,fire=false){
  const rng=rand(Math.round(z*321+x*825));
  const glow1=fire?glow(group,0xff5d1e,size*2,x,y,z,1):null;
  const list=[];
  for(let i=0;i<17;i++){
    const m=new T.SpriteMaterial({map:smokeMap(),transparent:true,opacity:.7,depthWrite:false,
      color:fire?0x302c2a:0xc9c1b3,toneMapped:false,fog:true});
    const o=new T.Sprite(m);group.add(o);
    list.push({o,r:rng()*2-1,a:rng()*2-1,k:i/17});
  }
  return (t,amount=1)=>{
    if(glow1)glow1.material.opacity=.81+.22*Math.sin(t*11);
    for(const {o,r,a,k} of list){
      o.visible=amount>.01;if(!o.visible)continue;
      const q=(t*(fire?.07:.31)+k)%1;
      const d=(.38+q*1.39)*size;
      o.position.set(x+size*(q*q*2.3+r*q*.43),y+q*size*(fire?2.53:.86),z+size*a*.32);
      o.scale.setScalar(d);o.material.rotation=a*1.55+q*r;
      o.material.opacity=amount*clamp((1.-q)*1.3,0,.89);
      if(fire)o.material.color.setRGB(.036+Math.exp(-q*16)*.83,.029+.097*Math.exp(-q*22),.027);
    }
  };
}

// Two cloud decks in world coordinates. The camera gets real parallax, while
// a background depth keeps the ship and its engines ahead of the mist. Haze
// thickens over the offshore edge of the local high-resolution survey.
export class CloudDeck{
  constructor(){
    this.scene=new T.Scene();this.camera=new T.Camera();
    const uniforms=this.uniforms={
      eye:{value:new T.Vector3()},inverse:{value:new T.Matrix4()},look:{value:new T.Matrix4()},
      clock:{value:0},layer:{value:0},clipZ:{value:.96}
    };
    const mat=new T.ShaderMaterial({uniforms,depthTest:true,depthWrite:false,transparent:true,toneMapped:false,
      vertexShader:`varying vec2 pos;
        uniform float clipZ;
        void main(){pos=position.xy;gl_Position=vec4(pos,clipZ,1.);}`,
      fragmentShader:`varying vec2 pos;
        uniform mat4 inverse,look;
        uniform vec3 eye;
        uniform float clock,layer;
        ${noise}
        void main(){
          vec3 rd=normalize(mat3(look)*(inverse*vec4(pos,1.,1.)).xyz);
          float elev=max(.022,-rd.y);
          vec2 g=eye.xz+rd.xz*eye.y/elev;
          vec2 farUV=eye.xz+rd.xz*max(55.,eye.y-480.)/elev;
          vec2 nearUV=eye.xz+rd.xz*max(74.,eye.y-1370.)/elev;
          vec2 drift=vec2(.012,-.005)*clock;
          vec2 p=farUV*.0014+drift;
          float a=fbm(p+2.7);
          float high=fbm(p*2.16+a*.48+17.2);
          float w=a*.85+high*.23;
          vec2 edge=min(vec2(3430.,4930.)-g,g+vec2(4150.,1110.));
          float fog=1.-smoothstep(14.,min(1410.,560.+eye.y*.33),min(edge.x,edge.y)+min(0.,(high-.7)*460.));
          fog=max(fog,1.-smoothstep(.03,.24,-rd.y));
          float base=smoothstep(.54,.74,w);
          float density=1.-(1.-fog)*(1.-base*.91);
          vec3 lit=mix(vec3(.40,.51,.62),vec3(.99,.99,.973),smoothstep(.2,.85,w));
          lit+=.11*(high-.5)+.09*dot(rd,vec3(.5,.3,-.8));
          float upper=fbm(nearUV*.00195+drift*1.53+1.77);
          float mist=smoothstep(.50,.82,upper)*smoothstep(1350.,2180.,eye.y);
          float ice=smoothstep(2470.,3620.,eye.y);
          lit=mix(lit,mix(vec3(.46,.6,.72),vec3(1.),clamp(.75*upper+.55*w,0.,1.)),mist);
          density=1.-(1.-density)*(1.-mist*.87)*(1.-ice);
          float horizon=1.-smoothstep(.025,.292,-rd.y);
          vec3 haze=mix(vec3(.58,.708,.806),vec3(.26,.46,.73),smoothstep(.0,.55,rd.y));
          haze+=.28*exp(-12.*abs(rd.y))+.04*fbm(rd.xz*6.8+drift*.16);
          lit=mix(lit,haze,horizon);
          gl_FragColor=vec4(lit+.012*(rnd(gl_FragCoord.xy)-.5),clamp(density,0.,1.)*layer);
        }`
    });
    const quad=mesh(this.scene,new T.PlaneGeometry(2,2),mat);
    quad.frustumCulled=false;
  }
  draw(r,cam,t,h){
    if(h<110)return;
    const u=this.uniforms,m=cam.projectionMatrix.elements;
    u.inverse.value.copy(cam.projectionMatrixInverse);u.look.value.copy(cam.matrixWorld);
    u.clock.value=t;u.eye.value.copy(cam.position);u.layer.value=clamp((h-110)/350,0,1);
    u.clipZ.value=-m[10]+m[14]/Math.max(158,cam.near*12);
    r.render(this.scene,this.camera);
  }
}
