// These files stay on the player's device. A returned badge grants full
// control of this ship. Never include it in a URL, a broadcast or a log.
// This format ID must still match credentials issued before the rename.
const type='last-window.captain.v1';
const valid=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{43}$/.test(s);

export function saveCredential(g){
  if(g.training||!g.auth||!g.me||!valid(g.badge))return;
  const file={type,epoch:g.world.meta.epoch,host:location.host,name:g.me.name,badge:g.badge};
  const url=URL.createObjectURL(new Blob([JSON.stringify(file,null,2)],{type:'application/json'}));
  const a=document.createElement('a');
  a.download='貓哥星滅-'+g.me.name+'-私人憑證.json';
  a.href=url;document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}

export async function loadCredential(g,input){
  const caption=document.getElementById('fileInfo');
  const field=document.getElementById('original');
  const file=input.files[0];
  if(!field||!file)return;
  field.value='';caption.textContent='';
  try{
    if(file.size>2048)throw new Error();
    const card=JSON.parse(await file.text());
    if(card.type!==type||!valid(card.badge)||typeof card.name!=='string'||card.name.length>24)throw new Error();
    if(!field.isConnected||file!==input.files[0])return;
    if(card.epoch!==g.world?.meta.epoch){
      caption.textContent='這份備份來自另一個世界，請確認主機和網址。';return;
    }
    field.value=card.badge;
    caption.textContent='已讀取 '+card.name+' 的憑證。'+(card.host!==location.host?
      '主機網址與備份時不同，請確認這是你認識的主機。':'');
  }catch{
    caption.textContent='無法讀取這份備份，請選擇遊戲匯出的私人憑證檔案。';
  }
}
