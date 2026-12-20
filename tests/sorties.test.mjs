import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Voyage} from '../game/voyage/store.mjs';
import {Sorties} from '../game/voyage/sorties.mjs';
import {atSite} from '../game/core/world.js';

const socket=()=>({socket:{readyState:1,bufferedAmount:0},messages:[]});
function setup(t){
  let now=1800001000000;
  const v=new Voyage({now:()=>now});
  t.after(()=>v.close());
  const w={store:v,checkpoint(){},send(c,msg){c.messages.push(msg)}};
  const flights=new Sorties(w);
  const pilot=v.register('望舒'),crew=socket();
  const fly=(c=crew,badge=pilot.badge)=>flights.start(c,{badge});
  const later=ms=>{now+=ms;flights.step(false)};
  return {v,flights,pilot,crew,fly,later};
}

test('only one authoritative lunar flight per pilot, paused on disconnect, no award from a forged action',t=>{
  const {v,flights:f,crew:a,pilot,fly,later}=setup(t);
  const id=pilot.id;
  assert.throws(()=>fly(a,'x'),/船長/);
  fly();
  assert.equal(v.state(id).sortie,true);
  assert.throws(()=>fly(socket()),/分頁/);
  assert.throws(()=>v.command(id,{cmd:'jump',ref:'retry009'}),/地月飛行/);
  assert.throws(()=>v.completeFlight(id,f.jobs.get(id).game),/尚未/);
  assert.throws(()=>f.abort(id),/分頁/);
  f.packet(a,{type:'act',key:'extract',round:1,amount:999});
  later(100);
  f.detach(a);
  const stamp=f.jobs.get(id).game.tick;
  later(90300);assert.equal(f.jobs.get(id).game.tick,stamp);
  const b=socket();fly(b);assert.equal(f.jobs.get(id).game.tick,stamp);
  f.detach(b);later(120001);
  assert.equal(f.jobs.size,0);assert.equal(v.state(id).sortie,false);
  assert.equal(v.pilot(id).cargo,0);assert.equal(v.pilot(id).site,'home');
  v.command(id,{cmd:'go',to:'moon',ref:'orbital1'});
  assert.throws(()=>fly(),/發射港/);
});
test('real ground to lunar ice through server steering, rejoin in cruise, claim on map; receipt cannot be replayed',t=>{
  const {v,flights:f,crew:a,fly,later}=setup(t);
  fly();
  const id=a.id,g=f.jobs.get(id).game,p=g.pilots[0];
  const run=whileTrue=>{let ticks=0;while(whileTrue()&&++ticks<9400)later(33);assert.ok(ticks<9400)};
  let peer=a;
  const cmd=(key,extra)=>f.packet(peer,{type:'act',key,...extra,round:1});
  cmd('mount');cmd('guide');run(()=>!atSite(p,'launch'));cmd('interact');cmd('launch',{parts:['cell','tank']});
  run(()=>p.phase!=='cruise');
  f.detach(peer);peer=socket();fly(peer);
  assert.ok(peer.messages.at(-1).state.course.length>=2);
  run(()=>p.phase!=='station');cmd('extract');run(()=>!g.ended);
  const state=peer.messages.at(-1).state;
  assert.equal(state.sortie,true);assert.equal(state.receipt.first,true);
  const after=v.pilot(id);
  assert.equal(after.site,'moon');assert.equal(after.cargo,state.receipt.amount);assert.ok(after.cargo>=12&&after.cargo<=36);
  assert.equal(after.core,1);assert.equal(after.lunar,1);assert.ok(after.tasks['0-moon'].mine);
  assert.equal(f.jobs.size,0);assert.throws(()=>v.completeFlight(id,g),/尚未/);
  v.command(id,{cmd:'claim',ref:'lunarlol'});
  assert.equal(v.roster()[0].lands,1);
  assert.throws(()=>fly(),/地球/);
});
