import * as T from 'three';
import {quadVertex} from './orbit.js';
import {mesh} from './kit.js';
// The same null-ray integration as the orbit study. Cache the expensive ray pass.
const fragment=`  uniform vec2 size;

  const float PI=3.14159265;
  float hash(vec2 v){
    vec3 p=fract(vec3(v.xyx)*vec3(.1031,.1030,.0973));
    p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float noise(vec2 v){
    vec2 c=floor(v),w=fract(v);
    w=w*w*(3.-2.*w);
    return mix(mix(hash(c),hash(c+vec2(1,0)),w.x),mix(hash(c+vec2(0,1)),hash(c+1.),w.x),w.y);
  }
  float grains(vec2 v){
    return .5*noise(v)+.26*noise(v*2.27)+.15*noise(v*4.8)+.09*noise(v*10.7);
  }
  vec3 disk(float r,vec2 bearing,float pass){
    float a=atan(bearing.y,bearing.x);
    float k=log(r)*6.7;
    float swirl=grains(vec2(a*2.+1.3*k,k));
    float gas=grains(vec2(k*6.+(swirl-.5)*1.6,sin(a)*2.+k*.4));
    float fleck=grains(vec2(k*13.+swirl*2.,cos(a+k)*5.));
    float cloud=.21+.97*gas*gas+.78*swirl+.42*fleck;
    float fade=smoothstep(2.94,3.45,r)*(1.-smoothstep(7.4,11.6,r));
    float temperature=clamp(3.15/r,.0,1.);
    float beam=pow(max(.37,1.-.43*bearing.x*sqrt(3.1/r)),-2.5);
    float emission=fade*pow(temperature,1.95)*beam*cloud*cloud*1.46;
    vec3 tint=mix(vec3(1.27,.21,.035),vec3(1.24,.78,.42),temperature*temperature);
    return tint*emission*pass;
  }
  float stars(vec2 point){
    vec2 cell=point*10.5;
    float id=hash(floor(cell)),d=length(fract(cell)-.5);
    return smoothstep(.963,.999,id)*exp(-d*d*55.);
  }
  float force(float u){return 1.5*u*u-u;}
  void main(){
    vec2 screen=gl_FragCoord.xy/size;
    float unit=min(size.x/22.,size.y/15.8);
    vec2 xy=(gl_FragCoord.xy-vec2(.5,.583)*size)/unit;
    vec2 p=mat2(.974,.2266,-.2266,.974)*xy;
    float b=max(length(p),.0001);
    vec2 dir=p/b;
    float plane=.188;
    float next=atan(sin(plane),-dir.y*cos(plane));
    float density=1.,u=0.,v=1./b,dt=.0475,phi=0.;
    vec3 light=vec3(0);
    // Fourth-order radial integration. Interpolate radius at the disk plane.
    for(int j=0;j<216;j++){
      float h=.5*dt;
      float a1=force(u),v2=v+h*a1,a2=force(u+h*v);
      float v3=v+h*a2,a3=force(u+h*v2);
      float v4=v+dt*a3,a4=force(u+dt*v3);
      float un=u+(v+2.*v2+2.*v3+v4)*(dt/6.);
      v+=(a1+2.*a2+2.*a3+a4)*(dt/6.);
      if(phi+dt>next){
        float inv=mix(u,un,clamp((next-phi)/dt,0.,1.));
        if(inv>.081&&inv<.35){
          vec2 bearing=vec2(dir.x*sin(next),cos(next)/cos(plane));
          light+=disk(1./inv,bearing,density);
          float depth=smoothstep(2.94,3.45,1./inv)*(1.-smoothstep(7.4,11.6,1./inv));
          density*=1.-.86*depth;
        }
        next+=PI;
      }
      phi+=dt;u=un;
      if(un>=1.||un<=0.||density<.05)break;
    }
    float outside=smoothstep(2.55,2.64,b);
    float edge=abs(b-2.59808);
    float shine=exp(-edge*33.)*.82+.35*exp(-edge*6.9)+.043*exp(-edge*1.1);
    light+=vec3(1.,.46,.19)*shine*(.57-.38*dir.x);
    float halo=exp(-abs(p.y)*1.7)*smoothstep(2.4,3.8,b)*(1.-smoothstep(7.,13.,b));
    light+=vec3(.145,.041,.016)*halo;
    vec2 bent=dir*(b-5.55/max(b-1.,.01));
    vec3 field=vec3(.0017,.0035,.007)+vec3(.18,.24,.36)*stars(bent);
    vec3 rgb=pow(1.-exp(-(light+field*outside)),vec3(.55));
    float border=smoothstep(0.,.13,min(screen.x,1.-screen.x))*smoothstep(.18,.34,screen.y)*(1.-smoothstep(.84,1.,screen.y));
    gl_FragColor=vec4(rgb,border);
  }`;
export class Lensing{
  constructor(renderer,high=true){
    const w=high?1410:870,h=high?1010:624;
    const rt=this.target=new T.WebGLRenderTarget(w,h,{depthBuffer:false,stencilBuffer:false});
    const pass=new T.Scene(),camera=new T.Camera();
    const mat=new T.ShaderMaterial({vertexShader:quadVertex,fragmentShader:fragment,uniforms:{size:{value:new T.Vector2(w,h)}},depthWrite:false,depthTest:false,toneMapped:false});
    const quad=mesh(pass,new T.PlaneGeometry(2,2),mat);quad.frustumCulled=false;
    const prev=renderer.getRenderTarget();
    renderer.setRenderTarget(rt);
    renderer.render(pass,camera);
    renderer.setRenderTarget(prev);quad.geometry.dispose();mat.dispose();
    this.scene=new T.Scene();this.camera=camera;
    const field=new T.ShaderMaterial({vertexShader:quadVertex,fragmentShader:`varying vec2 pos;
      uniform sampler2D renderMap;uniform vec4 region;
      uniform float time;
      void main(){
        vec2 uv=(pos-region.xy)/region.zw+.5;uv.y+=.083;
        vec4 c=texture2D(renderMap,uv);
        float a=atan(uv.y-.583,uv.x-.5);
        float d=length(uv-vec2(.5,.583));
        c.rgb*=.988+.035*sin(a*4.-time*.77+d*59.);
        gl_FragColor=c;
      }`,uniforms:{renderMap:{value:rt.texture},region:{value:new T.Vector4()},time:{value:0}},transparent:true,depthWrite:false,depthTest:false,toneMapped:false});
    this.u=field.uniforms;
    mesh(this.scene,new T.PlaneGeometry(2,2),field).frustumCulled=false;
  }
  draw(screen,t,x,y,height){
    this.u.region.value.set(x,y,height*1.392/screen.aspect,height);
    this.u.time.value=t;
    screen.renderer.render(this.scene,this.camera);
  }
}
