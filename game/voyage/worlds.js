import * as T from 'three';

// Orthographic ray/sphere and ring intersections. Planet surfaces use rotating
// 3-D coordinates: no UV seam or texture sliding when the axial tilt changes.
const vertex=`
varying vec2 disk;
void main(){
  disk=position.xy;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`;
const fragment=`
varying vec2 disk;
uniform float seed;
uniform float time;
uniform float kind;
uniform float rotateY;
uniform float tilt;
uniform sampler2D clouds;
uniform sampler2D rock;
const float tau=6.283185307;
float hash(vec3 p) {
  p=fract(p*.1031);
  p+=dot(p,p.zyx+33.33);
  return fract((p.x+p.y)*p.z);
}
float value(vec3 p){
  vec3 a=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  vec2 low=mix(
    vec2(hash(a),hash(a+vec3(0,1,0))),
    vec2(hash(a+vec3(1,0,0)),hash(a+vec3(1,1,0))),f.x);
  vec2 high=mix(
    vec2(hash(a+vec3(0,0,1)),hash(a+vec3(0,1,1))),
    vec2(hash(a+vec3(1,0,1)),hash(a+vec3(1,1,1))),f.x);
  return mix(mix(low.x,low.y,f.y),mix(high.x,high.y,f.y),f.z);
}
float fBm(vec3 p){
  mat3 m=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
  float total=.5*value(p);p=m*p*2.09;
  total+=.27*value(p);p=m*p*2.14;
  total+=.13*value(p);p=m*p*2.22;
  total+=.07*value(p);p=m*p*2.31;
  return total+.03*value(p);
}
vec2 turn(vec2 p,float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c)*p;}
vec2 uv(vec3 n){return vec2(atan(n.z,n.x)/tau+.5,asin(clamp(n.y,-1.,1.))*2./tau+.5);}
float bands(float d){
  if(d<1.21||d>1.94)return 0.;
  float q=.33+.38*value(vec3(d*31.,seed,seed))+.17*sin(146.*d+seed);
  q*=smoothstep(1.21,1.29,d)*(1.-smoothstep(1.78,1.94,d));
  q*=1.-.92*smoothstep(1.52,1.54,d)*(1.-smoothstep(1.565,1.58,d));
  return q;
}
void main(){
  vec2 p=disk;
  float radius=length(p);
  float alpha=0.;
  float edge=max(.001,fwidth(radius)*.7);
  vec3 colour=vec3(0.);
  vec3 sun=normalize(vec3(-.72,.69,.37+.26*sin(seed*.23)));
  vec3 air=kind<.5?mix(vec3(1.,.64,.3),vec3(.49,.83,1.),step(.5,fract(seed*.61))):
    kind<1.5?vec3(.46,.78,1.):vec3(.23,.68,1.);
  float turnAxis=.45*sin(seed*.47)+tilt;
  float angle=.21+.16*cos(seed*.6);
  vec3 axis=vec3(turn(vec2(0.,cos(angle)),turnAxis),sin(angle));
  bool rings=kind<.5&&mod(seed,3.)>.5;
  float z=sqrt(max(0.,1.-radius*radius));
  if(radius<1.+edge){
    vec3 n=normalize(vec3(p,z));
    vec3 local=n;
    local.xy=turn(local.xy,-turnAxis);
    local.yz=turn(local.yz,-angle);
    local.xz=turn(local.xz,rotateY+time*(kind<.5?.027:.011)+seed);
    float mu=dot(n,sun),rim=1.-z;
    vec3 lit=mix(vec3(.024,.028,.064),vec3(1.14,1.1,1.03),sqrt(max(mu,0.)));
    vec3 terrain=local*3.6+seed*.93;
    float coarse=fBm(terrain);
    float fine=value(terrain*48.);
    if(kind<.5){
      vec3 gas=mix(vec3(.53,.24,.145),vec3(.86,.69,.56),.5+.5*sin(seed*2.52));
      if(fract(seed*.61)>.5)gas=mix(vec3(.14,.31,.74),vec3(.28,.8,.9),.5+.5*sin(seed));
      float flow=local.y*6.9+coarse*.72;
      float wave=value(vec3(flow*2.3,seed,.31))*.4+value(vec3(flow*7.5,1.,seed))*.31;
      wave+=.08*cos(flow*86.+coarse*11.)+.13*fine;
      vec3 cloud=mix(.64*gas,vec3(1.,.97,.83)*(.42+.58*air),smoothstep(.13,.76,wave));
      float eye=length((local.xy-vec2(.315,-.265))*vec2(3.1,7.7));
      if(local.z>0.)cloud=mix(cloud,.69*gas+vec3(.32,.05,.015),smoothstep(1.,1.37,1.88-eye+.2*wave)*.8);
      colour=cloud*lit;
    }else if(kind<1.5){
      float moon=texture2D(rock,uv(local)).r;
      float ridges=abs(fBm(terrain*1.61+coarse)-.43);
      float seam=1.-smoothstep(.003,.021,ridges);
      vec3 glacial=mix(vec3(.14,.34,.55),vec3(.92,.95,1.),smoothstep(.07,.77,coarse+.21*moon));
      colour=glacial*(.61+.52*moon+.18*fine)*lit*(1.-.47*seam);
      colour+=vec3(.1,.52,.87)*seam*.33;
    }else{
      vec2 q=uv(local);
      float altitude=coarse+.062*fine;
      float ocean=.509+.075*sin(seed*.14);
      float soil=smoothstep(ocean-.009,ocean+.009,altitude);
      vec3 deep=mix(vec3(.014,.11,.285),vec3(.032,.46,.56),smoothstep(ocean-.17,ocean,altitude));
      vec3 grass=mix(vec3(.047,.24,.135),vec3(.42,.46,.18),smoothstep(ocean,ocean+.11,altitude));
      grass=mix(grass,vec3(.52,.4,.275),smoothstep(ocean+.10,ocean+.17,altitude));
      vec3 base=mix(deep,grass,soil);
      base=mix(base,vec3(.85,.91,.96),smoothstep(.79,.91,abs(local.y)+.24*coarse-.136));
      float spec=pow(max(0.,dot(n,normalize(sun+vec3(0.,0.,1.)))),33.)*(1.-soil);
      float veil=texture2D(clouds,q+vec2(seed*.033+time*.0007,.0)).r;
      vec3 surf=mix(base,vec3(.94,.97,1.),smoothstep(.12,.88,veil)*.92);
      colour=surf*lit+.72*spec*(1.-veil);
      colour+=vec3(.13,.34,.66)*pow(rim,1.48)*max(.0,mu);
    }
    if(rings){
      float t=-dot(n,axis)/dot(sun,axis);
      if(t>.001)colour*=1.-.83*bands(length(n+sun*t));
    }
    colour+=air*pow(rim,3.5)*(.49+.51*mu);
    colour+=vec3(.94,.38,.15)*exp(-abs(mu)*19.)*(.065+.13*rim);
    alpha=1.-smoothstep(1.-edge,1.+edge,radius);
  }
  if(radius>1.){
    float light=max(.0,.46+.6*dot(normalize(p),sun.xy));
    float haze=light*exp(-max(0.,radius-1.)*25.)*.72;
    colour=mix(air,colour,alpha);
    alpha=max(alpha,haze);
  }
  if(rings){
    float planeZ=-dot(p,axis.xy)/axis.z;
    vec3 point=vec3(p,planeZ);
    float d=length(point);
    if(radius>1.||planeZ>z){
      float k=bands(d);
      if(k>0.){
        float phase=dot(point,sun);
        float eclipse=phase<0.?smoothstep(.92,1.04,length(point-sun*phase)):1.;
        vec3 ice=mix(vec3(.59,.47,.38),vec3(1.,.95,.87),k)*(.24+.89*eclipse);
        float total=k+alpha*(1.-k);
        colour=mix(colour,ice,k/max(total,.001));
        alpha=total;
      }
    }
  }
  if(alpha<.007)discard;
  gl_FragColor=vec4(colour,alpha);
}
`;
export function distantBody(v,kind){
  const uniforms={seed:{value:1},kind:{value:kind},time:{value:0},rotateY:{value:0},tilt:{value:0},clouds:v.sky.u.clouds,rock:v.sky.u.moon};
  const span=kind===0?4:2.45;
  const mesh=new T.Mesh(new T.PlaneGeometry(span,span),new T.ShaderMaterial({
    transparent:true,depthWrite:false,depthTest:false,toneMapped:false,
    vertexShader:vertex,fragmentShader:fragment,uniforms
  }));
  mesh.show=(s,t,yaw=0,tilt=0)=>{
    uniforms.seed.value=s;
    uniforms.time.value=t;uniforms.rotateY.value=yaw;uniforms.tilt.value=tilt;
    mesh.visible=!!s;
  };
  return mesh;
}
