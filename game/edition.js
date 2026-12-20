// The static build runs the single-player world on this device. The regular
// build uses the authoritative host and keeps its existing network protocol.
export const webEdition=typeof __PAGES__!=='undefined'&&__PAGES__;
export const voyageLabel=webEdition?'個人遠征':'常駐遠征';

export function browserChannel(options={}){
  const channel={
    readyState:0,
    close(){this.readyState=3;this.release?.()},
    send(data){if(this.readyState===1)this.receive?.(data)}
  };
  const local=new URL('voyage/local.js',document.baseURI);
  if(typeof __LOCAL_REV__!=='undefined')local.search='v='+__LOCAL_REV__;
  import(local.href).then(m=>m.openWorld(channel,options)).catch(e=>{
    if(channel.readyState>1)return;
    console.warn('Unable to start local game',e);
    channel.close();
    channel.onerror?.({message:e.explain||'無法開啟個人遊戲。請確認可使用網站儲存空間，並重新載入。'});
  });
  return channel;
}
