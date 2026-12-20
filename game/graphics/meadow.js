import * as T from 'three';
import {rand,clamp} from '../core/world.js';

// Sharp watershed divides with several frequencies of erosion. Nothing in
// the 166 m landing envelope changes the flight controller's height field.
function ridge(x,z){
  return 1-Math.abs(Math.sin(x+.47*Math.cos(z*.83)+.28*Math.sin(z*1.74-x*.51))*
    Math.cos(z+.37*Math.sin(x*1.43)));
}
export function ranges(x,z,d){
  if(d<320)return 0;
  const wx=x+53*Math.sin(z*.009)+21*Math.sin(x*.017+z*.014);
  const wz=z+72*Math.sin(x*.0067+.13)+11*Math.sin(x*.008-z*.027);
  const height=1.01*ridge(wx*.006,wz*.0057)**2+.51*ridge(wz*.012+.6,wx*.0128)**2+
    .215*ridge(wx*.0253,wz*.0292)**2+.094*ridge(wz*.062,wx*.058)**2;
  const gain=clamp((d-320)/570,0,1);
  return Math.pow(gain,1.6)*(86*height-13);
}
export function alpineColour(geometry){
  const pos=geometry.getAttribute('position'),normal=geometry.getAttribute('normal'),color=geometry.getAttribute('color');
  const basalt=new T.Color(.129,.143,.153),pine=new T.Color(.036,.090,.054);
  const snow=new T.Color(.82,.896,.968),c=new T.Color(),rng=rand(303);
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    if(y<12)continue;
    const slope=clamp(normal.getY(i),0,1);
    const arctic=y-129+34*Math.sin(x*.009-z*.005)+7*Math.cos(z*.049+x*.08)+10*rng();
    const bright=clamp((arctic+(slope-.72)*129)/27,0,1);
    c.copy(pine).lerp(basalt,clamp(.04*(y-35)+1.4*(.7-slope),0,1))
      .lerp(snow,bright*clamp(slope*1.83-.33,0,1)).multiplyScalar(.81+rng()*.33);
    color.setXYZ(i,c.r,c.g,c.b);
  }
}

function blades(rng,flower){
  const positions=[],indices=[],colours=[],normals=[];
  function vertex(x,y,z,r,g,b){
    positions.push(x,y,z);colours.push(r,g,b);normals.push(x*.7,.9,z*.7);
  }
  const total=flower?8:12;
  for(let j=0;j<total;j++){
    const a=j*2.4+.32*rng(),nx=Math.sin(a),nz=Math.cos(a);
    const point=.02+rng()*.16,h=(flower?.22:.20)+rng()*(flower?.18:.38);
    const w=.017+rng()*.026,reach=h*(.24+.42*rng()),x=nx*point,z=nz*point;
    const k=positions.length/3;
    // Narrow curved blades taper along the local tangent, never face-camera.
    for(const side of [-1,1])vertex(x+side*w*nz,-.058,z-side*w*nx,.12,.19,.13);
    for(const side of [-1,1])vertex(x+side*w*.55*nz+nx*reach*.31,h*.71,z-side*w*.55*nx+nz*reach*.31,.65,.76,.45);
    vertex(x+nx*reach,h,z+nz*reach,1.36,1.14,.81);
    indices.push(k,k+1,k+2,k+1,k+3,k+2,k+2,k+3,k+4);
  }
  if(flower){
    for(let i=0;i<3;i++){
      const y=.39+rng()*.28,x=rng()*.31-.15,z=rng()*.29-.14,k=positions.length/3;
      vertex(x-.013,0,z-.008,.31,.27,.22);vertex(x+.013,0,z+.008,.31,.27,.22);
      vertex(x+.007,y,z,.77,.67,.41);vertex(x-.007,y,z,.77,.67,.41);
      indices.push(k,k+1,k+2,k+2,k+3,k);
      for(let l=0;l<5;l++){
        const a=l*1.257+i,n=positions.length/3;
        vertex(x,y-.029,z,1.91,.91,.18);
        for(const s of [-1,1])vertex(x+.087*Math.cos(a+s*.43),y+.042,z+.087*Math.sin(a+s*.43),5.4,2.2,.81);
        indices.push(n,n+1,n+2);
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setIndex(indices);
  g.setAttribute('color',new T.Float32BufferAttribute(colours,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));return g;
}

export function meadow(scene,ground,compact){
  const t={value:0},downwash={value:0},rng=rand(601);
  const m=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
  m.onBeforeCompile=s=>{
    s.uniforms.meadowTime=t;s.uniforms.exhaust=downwash;
    s.vertexShader='uniform float meadowTime, exhaust;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec2 p=instanceMatrix[3].xz;
      float w=sin(meadowTime*1.9-dot(p,vec2(.77,.45)))+
        .53*sin(-meadowTime*3.2+dot(p,vec2(1.8,.62)));
      vec2 wind=(vec2(-.22,-.053)*(.7+w*.56)+
        normalize(p)*exhaust*max(0.,1.-length(p)*.045)*2.1)*max(0.,position.y)*max(0.,position.y);
      transformed.xz+=vec2(dot(instanceMatrix[0].xz,wind),dot(instanceMatrix[2].xz,wind));
    `);
  };
  const o=new T.Object3D(),c=new T.Color();
  for(const flower of [false,true]){
    const count=flower?(compact?360:820):(compact?3750:9250);
    const group=new T.InstancedMesh(blades(rng,flower),m,count);
    let n=0;
    for(let i=0;i<count*4&&n<count;i++){
      const d=11.2+Math.pow(rng(),1.6)*(flower?16:28);
      const a=6.283*rng(),x=d*Math.sin(a),z=d*Math.cos(a);
      const patch=Math.sin(x*.69+.23*z)+Math.cos(z*1.11-x*.19)+.43*Math.cos(x*1.68+z*2.31);
      const threshold=flower?.58:-.93;
      if(patch+.84*(rng()-.5)<threshold&&rng()>.18||d<11.45+rng()*2.6+.23*patch)continue;
      const path=Math.abs(z+3.6-.88*Math.sin(x*.34))<.68&&x>=0;
      if(path&&rng()>.17)continue;
      const y=ground(x,z),h=(.43+rng()*.89)*(.79+.18*patch)*(path?.42:1);
      o.position.set(x,y-.045,z);o.rotation.y=rng()*6.28;
      o.scale.set(h,h,h);o.updateMatrix();group.setMatrixAt(n,o.matrix);
      const l=.74+rng()*.41,warm=.5+.5*Math.sin(x*.31+z*.38);
      c.setRGB(.115+.16*warm,.225+.14*warm,.043+.055*rng()).multiplyScalar(l);
      group.setColorAt(n++,c);
    }
    group.count=n;group.receiveShadow=true;scene.add(group);
  }
  return (time,altitude,landing)=>{
    t.value=time;
    downwash.value=landing?Math.max(0,1-altitude/22):0;
  };
}
