// One shared *local* save slot per browser. A tab that cannot acquire the
// lock may still run any number of independent in-memory exercises.
// Keep the original key so pilots can resume saves created before the rename.
const key='last-window/space/single/v1';
export function failure(explain){
  return Object.assign(new Error(explain),{explain});
}
export async function exclusive(channel){
  if(!navigator.locks)throw failure('瀏覽器未提供分頁存檔保護。請換新版瀏覽器或先進行單人演習。');
  await new Promise((resolve,reject)=>{
    navigator.locks.request(key,{ifAvailable:true},lock=>{
      if(!lock){reject(failure('另一個分頁正在使用這艘船。請關閉原分頁再試，或先玩單人演習。'));return}
      if(channel.readyState>1){resolve();return}
      return new Promise(release=>{channel.release=release;resolve()});
    }).catch(reject);
  });
}
export async function openSlot(){
  const db=await new Promise((resolve,reject)=>{
    const req=indexedDB.open(key,1);
    req.onupgradeneeded=()=>req.result.createObjectStore('world');
    req.onerror=()=>reject(req.error);
    req.onsuccess=()=>resolve(req.result);
    req.onblocked=()=>reject(failure('請先關閉舊版遠征分頁，再開啟個人世界。'));
  });
  function access(write,data,flight){
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('world',write?'readwrite':'readonly'),store=tx.objectStore('world');
      if(write){
        // A completed moon landing and removal of its checkpoint must commit
        // together so that a reload cannot pay out the same trip twice.
        try{
          if(flight)store.put(flight,'flight');else store.delete('flight');
          if(data)store.put(data,'captain');
        }catch(e){tx.abort();reject(e);return}
        tx.oncomplete=()=>resolve();
      }else{
        const saved=store.get('captain'),checkpoint=store.get('flight');
        tx.oncomplete=()=>resolve({bytes:saved.result,flight:checkpoint.result});
      }
      tx.onabort=()=>reject(tx.error||new Error('Save aborted'));
    });
  }
  const {bytes,flight}=await access(false).catch(error=>{db.close();throw error});
  if(bytes!==undefined&&(!(bytes instanceof Uint8Array)||!bytes.byteLength)){
    db.close();throw failure('無法讀取舊存檔。原始資料仍保留在這台裝置。');
  }
  return {bytes,flight,write:(data,checkpoint)=>access(true,data,checkpoint),close:()=>db.close()};
}
