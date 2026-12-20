import * as T from 'three';
import {textures} from './assets.js';
import {clamp,mix} from '../core/world.js';
export const quadVertex=`varying vec2 pos;
void main() {
  pos=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`;
const orbitShader=`
varying vec2 pos;
uniform sampler2D land;
uniform sampler2D night;
uniform sampler2D clouds;
uniform sampler2D starField;
uniform sampler2D moon;
uniform vec2 size;
uniform vec3 worldPos;
uniform vec3 sunDir;
uniform vec3 satellite;
uniform vec3 planet;
uniform vec2 gaze;
uniform vec2 spin;
uniform float clock;
uniform float warp;
uniform float haze;
uniform float latitude;
uniform float crisis;
uniform vec2 moonSpin;
uniform float mode;
uniform float high;
uniform float whiteout;
const float pi=3.14159265;
float hash12(vec2 p){vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float smoothNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+1.),f.x),f.y);
}
float fbm(vec2 p){
 mat2 m=mat2(.8,.6,-.6,.8);
 float v=.54*smoothNoise(p);p=m*p*2.17;
 v+=.26*smoothNoise(p);p=m*p*2.13;
 v+=.13*smoothNoise(p);p=m*p*2.21;
 return v+.07*smoothNoise(p);
}
vec2 turn(vec2 p,float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c)*p;}
vec2 uvSphere(vec3 n){
 return vec2(atan(n.x,n.z)*.15915494+.5,asin(clamp(n.y,-1.,1.))*.31830989+.5);
}
vec3 dust(vec2 uv,float density,float threshold){
 vec2 cell=uv*density;
 vec2 g=floor(cell),f=fract(cell);
 float n=hash12(g);vec2 loc=vec2(hash12(g+4.77),hash12(g-8.32))*.68+.16;
 float d=length(f-loc);
 vec3 colour=mix(vec3(.56,.77,1.),vec3(1.,.8,.6),hash12(g+68.));
 float w=(.073+pow(n,42.)*.039)*max(1.,920./size.y);
 float point=exp(-d*d/(w*w))+.15*exp(-d*6.);
 return colour*point*smoothstep(threshold,1.,n)*(.81+.14*cos(clock*1.7+n*2346.));
}
vec3 stars(vec2 uv){
 vec2 grid=turn(uv+gaze*.32,.42);
 vec2 milky=grid*.26+vec2(.55,.50);
 vec3 gal=texture2D(starField,milky).rgb;
 float n=fbm(grid*4.6+.71);
 float band=exp(-abs(grid.y-.09)*3.7);
 vec3 thin=vec3(.015,.038,.076)*(n+.13);
 vec3 sky=vec3(.008,.014,.025)+thin+.33*gal*vec3(.63,.83,1.13);
 sky+=band*(vec3(.056,.073,.123)*max(0.,n-.25)+vec3(.124,.074,.052)*max(0.,.42-n));
 sky+=dust(uv+gaze*.55,124.,.898)*.86+dust(uv+gaze*.55,63.,.961)+dust(uv+gaze*.55,34.,.979)*1.2;
 return sky*.87;
}
vec3 eruption(vec3 rgb,vec2 uv,vec2 focus,float mag,float light){
  vec2 dp=fract(uv-focus/vec2(360.,180.))-.5;
  dp*=vec2(2.,1.)/mag;
  if(abs(dp.x)>.12||abs(dp.y)>.13)return rgb;
  float d=length(dp);
  float ash=fbm(dp*74.+vec2(-clock*.041,clock*.008));
  float column=length(vec2(dp.x-.023,(dp.y-.009-dp.x*.26)*1.66));
  float smoke=(1.-smoothstep(.009,.066,column+(.51-ash)*.052));
  rgb=mix(rgb,vec3(.146,.126,.13)*(.43+max(0.,light))+.106*ash,smoke*.91);
  float lava=exp(-d*117.)*(.91+.18*sin(clock*3.+focus.x));
  float bursts=(1.-smoothstep(.001,.012,d))*smoothstep(.43,.64,fbm(dp*428.+clock*.2));
  rgb+=vec3(1.,.277,.046)*(lava+bursts*1.66);
  return rgb;
}
vec3 earth(vec3 base,vec2 xy,vec3 sun,float r){
 float h=length(xy)-1.;
 float la=clamp(.38+.8*dot(normalize(vec3(xy,.06)),sun),.07,1.);
 float thickness=.013+min(.05,.016/max(.5,r));
 float outer=max(0.,h);
 vec3 scatter=vec3(.18,.53,1.);
 if(h>0.){
   float blue=exp(-outer/thickness)*.60+.16*exp(-outer/(thickness*4.9));
   float rim=exp(-outer/(thickness*.28));
   return base+la*(scatter*blue+vec3(.58,.76,.98)*rim*.89);
 }
 vec3 n=vec3(xy,sqrt(max(0.,1.-dot(xy,xy))));
 vec3 w=n;
 w.xy=turn(w.xy,spin.y);
 w.yz=turn(w.yz,latitude);
 vec2 uv=uvSphere(w)+vec2(spin.x,0.);
 float light=dot(n,sun);
 vec3 surface=texture2D(land,uv).rgb;
 vec2 cuv=uv+vec2(.004+mod(clock*.000045,1.),.0004);
 float cloud=texture2D(clouds,cuv).r;
 float shade=texture2D(clouds,cuv+vec2(-.0013,.0017)).r;
 float bright=smoothstep(-.12,.61,light);
 float ocean=clamp((surface.b-surface.r)*8.-.025,0.,1.);
 float glint=pow(max(0.,dot(reflect(-sun,n),vec3(0.,0.,1.))),26.);
 float fres=1.-n.z;
 vec3 ground=mix(surface*vec3(1.02,1.08,1.12),surface*vec3(.42,.90,1.19)+vec3(.006,.046,.087),ocean*.92);
 ground*=1.-.29*shade;
 ground+=ocean*(vec3(.95,.86,.76)*glint*.57+vec3(.012,.046,.092));
 ground=mix(ground,vec3(.97,.995,1.03),clamp(cloud*1.21,0.,1.));
 vec3 day=ground*mix(vec3(.86,.91,1.06),vec3(1.16,1.13,1.08),bright)*(.125+1.08*pow(max(.0,light),.53));
 vec3 city=texture2D(night,uv).rgb;
 vec3 dark=(vec3(.008,.017,.039)+ground*vec3(.028,.05,.084))+vec3(1.,.679,.30)*pow(max(city.r-.078,0.),1.55)*2.18*(1.-.65*cloud);
 vec3 col=mix(dark,day,smoothstep(-.132,.13,light));
 col+=vec3(.22,.111,.033)*exp(-abs(light+.01)*20.)*max(.18,fres)*.87;
 if(crisis>.01){
   vec3 damaged=eruption(col,uv,vec2(-19.,63.6),.77,light);
   damaged=eruption(damaged,uv,vec2(-68.,-23.),1.05,light);
   damaged=eruption(damaged,uv,vec2(120.,15.),1.,light);
   damaged=eruption(damaged,uv,vec2(-155.,19.4),.68,light);
   damaged=eruption(damaged,uv,vec2(15.,37.7),.75,light);
   damaged=eruption(damaged,uv,vec2(-104.,19.5),.58,light);
   vec2 st=fract(uv-vec2(.023,.122))-.5;
   float dustCloud=1.-smoothstep(.044,.114,length(st*vec2(1.,1.65))+.081*(.53-fbm(st*53.+clock*.008)));
   damaged=mix(damaged,vec3(.92,.648,.314)*(.051+max(0.,light)),dustCloud*.73);
   col=mix(col,damaged,crisis);
 }
 col=mix(col,vec3(.145,.4,.77),.68*pow(fres,2.)*la);
 col+=la*(scatter*.38*pow(fres,4.)+vec3(.72,.77,.89)*pow(fres,11.));
 return col;
}
vec3 distantMoon(vec3 back,vec2 p,vec3 sun){
 if(dot(p,p)>1.)return back;
 vec3 n=vec3(p,sqrt(1.-dot(p,p)));
 vec3 turnMoon=n;turnMoon.yz=turn(n.yz,moonSpin.y);vec2 uv=uvSphere(turnMoon)+vec2(moonSpin.x,0.);
 vec3 detail=texture2D(moon,uv).rgb;
 float d=max(0.,dot(n,sun));
 return vec3(.025,.038,.058)+detail*vec3(1.26,1.25,1.23)*(.074+1.29*sqrt(d));
}
vec3 otherPlanet(vec3 back,vec2 p,vec3 sun){
 float d=length(p);
 vec3 tint=mode<1.5?vec3(.13,.84,.76):mode<2.5?vec3(.32,.66,.94):mode<3.5?vec3(.63,.83,.57):vec3(1.,.54,.23);
 if(d>1.)return back+tint*exp(-(d-1.)*34.)*.47;
 vec3 n=vec3(p,sqrt(max(0.,1.-d*d)));
 vec2 uv=uvSphere(n);
 float light=dot(n,sun);
 float l=fbm(n.xy*3.+n.z*2.17+mode*14.);
 l+=.25*fbm(n.xy*18.5+mode*61.7);
 float sea=smoothstep(.57,.61,l);
 vec3 soil=tint*vec3(.37,.43,.31)+vec3(.26,.147,.065)*smoothstep(.7,.89,l);
 vec3 ocean=tint*vec3(.14,.25,.5);
 vec3 rock=mix(ocean,soil,sea)+vec3(.13,.125,.086)*smoothstep(.591,.60,l)*(1.-smoothstep(.61,.66,l));
 vec3 surf=mix(rock,vec3(.82,.91,1.),.92*texture2D(clouds,uv+vec2(mode*.217+clock*.00011,0.)).r);
 return surf*(.08+max(light,0.)*1.3)+tint*pow(1.-n.z,3.)*(.32+.78*max(light,0.));
}
void main(){
 float aspect=size.x/size.y;
 vec2 plane=(pos-.5)*vec2(aspect,1.);
 vec3 sun=normalize(sunDir);
 vec3 colour=stars(plane)*(1.-haze);
 if(satellite.z>.0001)colour=distantMoon(colour,(plane-satellite.xy)/satellite.z,sun);
 if(planet.z>.0001)colour=otherPlanet(colour,(plane-planet.xy)/planet.z,sun);
 if(worldPos.z>.0001)colour=earth(colour,(plane-worldPos.xy)/worldPos.z,sun,worldPos.z);
 if(high>.001){
   vec2 delta=plane-vec2(-.215,.24);
   float l=max(length(delta),.00015);
   vec3 sunCol=vec3(1.,.737,.47)*.72+vec3(.1,.14,.2);
   colour+=high*sunCol*(.004/l+.2*exp(-l*10.)+1.3*exp(-l*50.)+.09*exp(-abs(delta.y)*260.-abs(delta.x)*4.));
 }
 if(warp>0.){
   float d=length(plane);
   float ang=atan(plane.y,plane.x);
   float s=pow(hash12(vec2(floor(ang*341.),23.)),7.)*smoothstep(.08,.69,d);
   colour+=vec3(.21,.56,.91)*warp*s*(.61+.42*sin(d*14.-clock*44.+ang*124.));
 }
 colour=mix(colour,vec3(.55,.78,1.),whiteout);
 float noise=(hash12(gl_FragCoord.xy)-.5)*.013;
 gl_FragColor=vec4(colour+noise,1.);
}`;
function uniform(value){return {value}}
export class Orbit{
  constructor(maps){
    this.scene=new T.Scene();this.camera=new T.Camera();
    this.u={
      land:uniform(maps.earth),night:uniform(maps.night16),clouds:uniform(maps.clouds2),starField:uniform(maps.milky),
      size:uniform(new T.Vector2(1280,800)),clock:uniform(0),sunDir:uniform(new T.Vector3(-.84,.62,.25)),
      worldPos:uniform(new T.Vector3(0,0,0)),moon:uniform(maps.earth),satellite:uniform(new T.Vector3(0,0,0)),
      planet:uniform(new T.Vector3()),mode:uniform(1),latitude:uniform(-.36),crisis:uniform(0),moonSpin:uniform(new T.Vector2(.018,0)),gaze:uniform(new T.Vector2()),
      spin:uniform(new T.Vector2(-.25,-.1)),warp:uniform(0),high:uniform(0),whiteout:uniform(0),haze:uniform(0)
    };
    this.maps=maps;
    const mat=new T.ShaderMaterial({vertexShader:quadVertex,fragmentShader:orbitShader,uniforms:this.u,
      depthWrite:false,depthTest:false,toneMapped:false});
    const quad=new T.Mesh(new T.PlaneGeometry(2,2),mat);quad.frustumCulled=false;this.scene.add(quad);
    this.ready=textures('moon').then(x=>{this.u.moon.value=x.moon;this.moon=x.moon});
  }
  async detail(enable){
    this.high=enable;
    if(!enable){this.u.clouds.value=this.maps.clouds2;return}
    const maps=await textures('cloud8k');
    if(this.high)this.u.clouds.value=maps.clouds;
  }
  prepare(renderer,time){
    const u=this.u;
    renderer.getDrawingBufferSize(u.size.value);
    u.clock.value=time;
    for(const k of ['warp','high','whiteout','haze','crisis'])u[k].value=0;
    for(const k of ['worldPos','satellite','planet'])u[k].value.set(0,0,0);
    u.moonSpin.value.set(.018,0);u.gaze.value.set(0,0);u.latitude.value=-.36;
    u.spin.value.set(-.25+.002*Math.sin(time*.07),-.145);
    u.sunDir.value.set(-.76,.54,.31);
    return u;
  }
  draw(renderer){
    renderer.render(this.scene,this.camera);
  }
}

