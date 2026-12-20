// A browser game has its own SQLite file. It never contacts a shared server
// and never issues, reads or accepts real login credentials.
export const makeBadge=()=>crypto.randomUUID()+'-device';
export const digest=id=>id;
export function randomInt(min,max){
  if(max===undefined){max=min;min=0}
  return min+Math.floor(Math.random()*(max-min));
}

// SQL.js statements are finalized when exporting a database. Keep only the
// SQL for reusable queries, and finalize every underlying handle before saving.
export function openDatabase({SQL,bytes,changed}){
  const db=new SQL.Database(bytes);
  const execute=(sql,mode,values)=>{
    const s=db.prepare(sql);
    let ret;
    try{
      if(values.length)s.bind(values.map(x=>x??null));
      if(mode==='get')return s.step()?s.getAsObject():undefined;
      if(mode==='all'){
        const rows=[];
        while(s.step())rows.push(s.getAsObject());
        return rows;
      }
      s.step();
      ret={changes:db.getRowsModified()};
    }finally{s.free()}
    if(/^\s*INSERT/i.test(sql))ret.lastInsertRowid=db.exec('SELECT last_insert_rowid()')[0].values[0][0];
    if(ret.changes)changed(sql);
    return ret;
  };
  return {
    exec(sql){db.run(sql)},
    prepare(sql){
      return {
        get:(...values)=>execute(sql,'get',values),
        all:(...values)=>execute(sql,'all',values),
        run:(...values)=>execute(sql,'run',values)
      };
    },
    export:()=>db.export(),
    close:()=>db.close()
  };
}
