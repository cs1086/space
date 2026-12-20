import {emptyInput,rand} from '../core/world.js';

// Persist only the simulation, never a live peer, its callbacks or held keys.
// IndexedDB clones the course Map along with the rest of this snapshot.
export function captureFlight(wire){
  const job=wire.flights.jobs.get(1);
  if(!job||job.game.ended)return null;
  const {rng,...game}=job.game;
  game.inputs=[emptyInput()];
  return {version:1,game,start:job.start,until:job.until||wire.store.now()+120000};
}

export function restoreFlight(wire,checkpoint){
  if(checkpoint?.version!==1)return false;
  const {game,start,until}=checkpoint,now=wire.store.now();
  if(!Number.isFinite(until)||until<=now||until>now+120000||
     !game||game.ended||game.mode!=='practice'||game.pilots?.length!==1||!(game.courses instanceof Map))return false;
  const v=wire.store,p=v.pilot(1);
  if(!p||p.name!==game.pilots[0].name)return false;
  try{v.beginFlight(1)}catch{return false}
  // Practice courses and controller personalities are fixed at launch.
  game.rng=rand(game.seed^54576);
  wire.flights.jobs.set(1,{id:1,game,start,until,after:0,peer:null});
  wire.dirty=true;
  return true;
}
