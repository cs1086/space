import * as T from 'three';
const requests=new Map(),data=new Map(),decoded=new Map();
let limit=8192;
export function textureBudget(width){limit=Math.min(8192,width)}
globalThis.flightAssets=(id,value)=>{data.set(id,value)};
export function loadAsset(id){
  if(!requests.has(id)){
    requests.set(id,new Promise((resolve,reject)=>{
      const s=document.createElement('script');
      s.src='play/assets/'+id+'.js';
      s.onload=()=>{s.remove();requests.delete(id);const raw=data.get(id);data.delete(id);if(raw)resolve(raw);else reject(new Error('缺少資料 '+id))};
      s.onerror=()=>{s.remove();requests.delete(id);reject(new Error('無法讀取 '+id))};
      document.head.appendChild(s);
    }));
  }
  return requests.get(id);
}
export function bytesFromBase64(base64){
  if(Uint8Array.fromBase64)return Uint8Array.fromBase64(base64);
  const raw=atob(base64),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  return bytes;
}
export async function decodeImage(source,mime='image/jpeg'){
  const bytes=typeof source==='string'?bytesFromBase64(source):source;
  const blob=new Blob([bytes],{type:mime}),url=URL.createObjectURL(blob);
  try{
    const image=new Image();image.src=url;
    await image.decode();
    // Keep the original data files intact. Fit large NASA maps to mobile VRAM
    // before the first GL upload, including maps inside the planet GLBs.
    const ratio=limit/Math.max(image.naturalWidth,image.naturalHeight);
    if(ratio>=1)return image;
    const target=document.createElement('canvas');
    target.width=Math.max(1,Math.round(image.naturalWidth*ratio));
    target.height=Math.max(1,Math.round(image.naturalHeight*ratio));
    const ctx=target.getContext('2d');
    ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    ctx.drawImage(image,0,0,target.width,target.height);
    return target;
  }finally{URL.revokeObjectURL(url)}
}
export function texture(img,color=false,repeat=true){
  const t=new T.Texture(img);
  t.colorSpace=color?T.SRGBColorSpace:T.NoColorSpace;
  if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;
  t.anisotropy=limit<=2048?2:4;t.needsUpdate=true;
  return t;
}
export function textures(id,color=false){
  const key=id+color;
  if(!decoded.has(key)){
    decoded.set(key,loadAsset(id).then(async src=>{
      const maps={};
      await Promise.all(Object.entries(src).map(async([name,raw])=>maps[name]=texture(await decodeImage(raw),color)));
      return maps;
    }));
  }
  return decoded.get(key);
}
export async function getShore(){
  const [dem,photo,tiles,relief]=await Promise.all([loadAsset('coast'),loadAsset('naip'),textures('surface',true),
    limit>2048?textures('relief'):null]);
  const buffer=bytesFromBase64(dem);
  return {heights:new Int16Array(buffer.buffer,buffer.byteOffset,buffer.byteLength/2),aerial:texture(await decodeImage(photo),true,false),...tiles,...relief};
}
export function readGLB(name){
  if(!decoded.has('glb'+name)){
    decoded.set('glb'+name,loadAsset(name).then(async value=>{
      const bytes=bytesFromBase64(value),v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
      const len=v.getUint32(12,true),json=JSON.parse(new TextDecoder().decode(bytes.subarray(20,20+len)));
      const start=len+28;
      const images=await Promise.all(json.images.map(async image=>{
        const view=json.bufferViews[image.bufferView],offset=start+(view.byteOffset||0);
        const pic=await decodeImage(bytes.subarray(offset,offset+view.byteLength),image.mimeType);
        const t=texture(pic,true,false);t.flipY=false;
        return t;
      }));
      const accessor=(i)=>{
        const a=json.accessors[i],view=json.bufferViews[a.bufferView];
        const Typed=({5126:Float32Array,5123:Uint16Array,5125:Uint32Array})[a.componentType];
        return new Typed(bytes.buffer,bytes.byteOffset+start+(view.byteOffset||0)+(a.byteOffset||0),a.count*({VEC3:3,VEC2:2,SCALAR:1})[a.type]).slice();
      };
      const group=new T.Group();
      json.meshes.forEach((m,mi)=>{
        if(mi>1)return;
        for(const prim of m.primitives){
          const geom=new T.BufferGeometry();
          const pos=accessor(prim.attributes.POSITION);
          for(let k=0;k<pos.length;k++)pos[k]*=.002;
          geom.setAttribute('position',new T.BufferAttribute(pos,3));
          geom.setAttribute('uv',new T.BufferAttribute(accessor(prim.attributes.TEXCOORD_0),2));
          geom.setIndex(new T.BufferAttribute(accessor(prim.indices),1));
          if(typeof prim.attributes.NORMAL==='number')geom.setAttribute('normal',new T.BufferAttribute(accessor(prim.attributes.NORMAL),3));
          else geom.computeVertexNormals();
          const mat=json.materials[prim.material],base=json.textures[mat.pbrMetallicRoughness.baseColorTexture.index].source;
          const material=new T.MeshStandardMaterial({map:images[base],roughness:1,metalness:0,
            side:mi?T.DoubleSide:T.FrontSide,transparent:!!mi,depthWrite:!mi});
          if(mat.normalTexture){
            const normal=images[json.textures[mat.normalTexture.index].source];
            normal.colorSpace=T.NoColorSpace;material.normalMap=normal;
          }
          group.add(new T.Mesh(geom,material));
        }
      });
      return group;
    }));
  }
  return decoded.get('glb'+name);
}

