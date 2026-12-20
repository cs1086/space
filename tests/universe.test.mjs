import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {anchors} from '../game/voyage/anchors.js';
import {distanceMpc,horizonGly,cmbGly,mpcToGly,lookbackGyr} from '../game/cosmos.js';
import {GOAL,sites,transferPlan,site} from '../game/voyage/shared.js';
function load(id){
  const raw=readFileSync(new URL('../play/assets/'+id+'.js',import.meta.url),'utf8');
  return JSON.parse(raw.slice(raw.indexOf('['),raw.lastIndexOf(']')+1));
}
test('all 383 observing directions are distinct catalogue objects with physically ordered scales',()=>{
  const groups=[load('nearby'),load('galaxies'),load('quasars')];
  assert.deepEqual(groups.map(g=>g.length),[816,42729,41106]);
  assert.equal(groups[0].flatMap(g=>g[5]).length,1249);
  const byName=Object.fromEntries(['star','galaxy','quasar'].map((k,i)=>[k,new Map(groups[i].map(a=>[a[0],a]))]));
  assert.equal(anchors.length,GOAL);
  const unique=new Set();let prev=0;
  for(const [kind,id,ra,dec,r,z] of anchors.slice(1)){
    const row=byName[kind].get(id);
    assert.ok(row);assert.equal(row[1],ra);assert.equal(row[2],dec);
    assert.ok(ra>=0&&ra<=360&&Math.abs(dec)<=90);
    const radius=kind==='star'?r:kind==='galaxy'?r*mpcToGly*1e9:r*1e9;
    if(z)assert.ok(Math.abs(distanceMpc(row[3])*mpcToGly-r)<.001);
    unique.add(id);assert.ok(radius>=prev);prev=radius;
  }
  assert.equal(unique.size,GOAL-1);
  assert.equal(distanceMpc(0),0);
  assert.ok(Math.abs(distanceMpc(1)-3401)<4);
  assert.ok(horizonGly>46&&horizonGly<47&&cmbGly<horizonGly);
  assert.ok(lookbackGyr(Infinity)>13.7&&lookbackGyr(Infinity)<13.9);
});
test('the full sector map keeps projected ships inside the chart and prices each new sector higher',()=>{
  for(let i=0;i<=GOAL;i++){
    for(const n of sites(i)){
      const x=.5+n.x/177+n.z/500*.33,y=.48-(n.y+4-((i*17)%21))*.0097-n.z/500*.34;
      assert.ok(x>.079&&x<.921&&y>.064&&y<.87,[n.sector,n.id,x,y].join(' '));
      if(!n.safe||i<1)continue;
      const p=site(0,'home'),cost=transferPlan(p,n).cost;
      assert.ok(cost>transferPlan(p,site(i-1,n.id)).cost);
    }
  }
});
