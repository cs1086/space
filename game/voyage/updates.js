// World updates travel over an ordered WebSocket. A newly connected peer gets
// a full roster before the first patch, including on reconnect. IDs live for
// the whole expedition, so an omitted captain still exists.
export function diffWorld(world,previous){
  const next={rows:new Map()},changed=[],times=[];
  const patch={type:'update',now:world.now,meta:world.meta,players:changed,times};
  for(const p of world.players){
    const {played,...row}=p,body=JSON.stringify(row);
    next.rows.set(p.id,{body,played});
    const last=previous?.rows.get(p.id);
    if(!last||last.body!==body)changed.push(p);
    else if(last.played!==played)times.push([p.id,played]);
  }
  for(const key of ['estates','activity','box']){
    next[key]=JSON.stringify(world[key]);
    if(!previous||previous[key]!==next[key])patch[key]=world[key];
  }
  return {patch,next};
}
export function mergeWorld(previous,patch){
  const {times,players,...rest}=patch;
  let list=previous.players;
  if(players.length||times.length){
    const index=new Map(list.map(p=>[p.id,p]));
    for(const row of players)index.set(row.id,row);
    for(const [id,played] of times){
      const p=index.get(id);
      if(p)index.set(id,{...p,played});
    }
    list=[...index.values()];
    if(players.length)list.sort((a,b)=>b.sector-a.sector||a.id-b.id);
  }
  return {...previous,...rest,players:list,type:'world'};
}
