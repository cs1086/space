import * as T from 'three';
import {COLOURS,clamp} from '../core/world.js';
import {mesh,cyl,oval,lit,material,TAU} from './kit.js';

// The pilot plants a telescoping mast and unfurls the expedition badge.
// Local wind deforms the actual cloth, leaving the hoist edge on the mast.
export function expeditionFlag(scene,id){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=288;
  const ink=canvas.getContext('2d');
  ink.fillStyle='#102742';ink.fillRect(0,0,512,288);
  ink.fillStyle='#f3a642';ink.fillRect(0,0,512,14);
  ink.fillStyle=new T.Color(COLOURS[id]).getStyle();ink.fillRect(0,261,512,27);
  ink.fillStyle='#ffbd5f';ink.beginPath();ink.arc(256,141,72,0,TAU);ink.fill();
  ink.fillStyle='#102742';ink.beginPath();ink.arc(256,141,51,0,TAU);ink.fill();
  ink.strokeStyle='#f4fbff';ink.lineWidth=11;ink.beginPath();
  ink.ellipse(256,141,163,30,-.45,0,TAU);ink.stroke();
  ink.fillStyle='#ffffff';ink.beginPath();ink.arc(373,70,17,0,TAU);ink.fill();
  const mark=new T.CanvasTexture(canvas);mark.colorSpace=T.SRGBColorSpace;
  const mast=new T.Group(),shaft=material(0x59657a,.36,.51);
  cyl(mast,shaft,0,1.57,0,.039,.063,3.14,10);
  cyl(mast,material(0xb9c3bf),0,.55,0,.074,.126,1.1,10);
  oval(mast,lit(0xffc472),0,3.15,0,.068,.068,.068);
  const geometry=new T.PlaneGeometry(2.2,1.24,30,11);
  const cloth=mesh(mast,geometry,new T.MeshLambertMaterial({side:T.DoubleSide,map:mark,emissive:0xffffff,emissiveMap:mark,emissiveIntensity:.37}),0,3.08,0,0,Math.PI*.5);
  cloth.castShadow=true;cloth.receiveShadow=true;
  scene.add(mast);
  const pos=geometry.getAttribute('position'),uv=geometry.getAttribute('uv');
  return (t,start,x,z)=>{
    const hold=clamp((start-10.7)/.52,0,1);
    mast.visible=hold>0;
    if(!mast.visible)return;
    const high=clamp((start-11.26)/1.04,0,1),deploy=clamp((start-11.56)/1.32,0,1);
    mast.position.set(x-.348,Math.max(0,1.-hold)*.32,z-.85);
    mast.scale.y=.413+.587*high*high*(3.-2.*high);
    cloth.visible=deploy>0;
    if(!cloth.visible)return;
    const roll=deploy*deploy*(3-2*deploy);
    for(let i=0;i<pos.count;i++){
      const s=uv.getX(i),h=1.-uv.getY(i);
      const wave=5.3*s-2.26*t+.31*h;
      const flutter=.146*Math.sin(wave)+.052*Math.sin(wave*2.16+h*.78)+.021*Math.sin(16*s-4.2*t);
      pos.setXYZ(i,s*(.06+2.15*roll),-h*1.22-.23*s*s+.056*s*Math.sin(wave+.39),flutter*s*roll);
    }
    pos.needsUpdate=true;geometry.computeVertexNormals();
  };
}
