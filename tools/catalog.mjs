import {readFile,writeFile} from 'node:fs/promises';
for(const [name,varName] of [['nearby','hostData'],['galaxies','galaxyData']]){
  const raw=await readFile('design/data/'+name+'.js','utf8');
  const list=JSON.parse(raw.split('const '+varName+'=')[1].replace(/;\s*$/,''));
  await writeFile('play/assets/'+name+'.js','globalThis.flightAssets("'+name+'",'+JSON.stringify(list)+');\n');
  console.log(name,list.length);
}
for(const name of ['mercury','venus','jupiter','uranus','neptune','proxima']){
  const raw=await readFile('design/data/'+name+'.js','utf8');
  const source=raw.match(/receivePlanet\("[^"]+","([^"]+)"\)/)[1];
  const b=Buffer.from(source,'base64');
  const json=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
  const first=json.meshes[0].primitives[0];
  console.log(name,Math.max(...json.accessors[first.attributes.POSITION].max),json.images.length,first.attributes.TEXCOORD_0,json.materials[0].pbrMetallicRoughness.baseColorTexture?.index,json.materials[0].normalTexture?.index);
  await writeFile('play/assets/'+name+'.js','globalThis.flightAssets("'+name+'","'+source+'");\n');
}
