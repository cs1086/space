// Manual, local snapshot. The server can stay up. Never overwrite an existing
// save or expose the result through the game host's static routes.
import {DatabaseSync} from 'node:sqlite';
import {mkdirSync,mkdtempSync,chmodSync,renameSync,rmSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

export function backupWorld(source,destination){
  const live=new DatabaseSync(source,{readOnly:true});
  let dir;
  try{
    live.exec('PRAGMA busy_timeout=5000');
    if(!live.prepare('SELECT 1 FROM universe WHERE id=1').get())throw new Error('沒有可備份的世界');
    mkdirSync(destination,{recursive:true,mode:0o700});
    const stamp=new Date().toISOString().replace(/[:.]/g,'-');
    dir=mkdtempSync(join(destination,stamp+'-'));
    const tmp=join(dir,'writing.sqlite'),target=join(dir,'world.sqlite');
    live.prepare('VACUUM main INTO ?').run(tmp);
    chmodSync(tmp,0o600);
    const check=new DatabaseSync(tmp);
    let info;
    try{
      check.exec('PRAGMA journal_mode=DELETE');
      if(check.prepare('PRAGMA integrity_check').get().integrity_check!=='ok')throw new Error('無法驗證備份完整性');
      info=check.prepare(`SELECT epoch,period,frontier,winner,(SELECT count(*) FROM pilots) AS players,
        (SELECT count(*) FROM events) AS events,(SELECT count(*) FROM holdings) AS holdings FROM universe WHERE id=1`).get();
    }finally{check.close()}
    renameSync(tmp,target);
    return {path:target,...info};
  }catch(err){
    if(dir)rmSync(dir,{recursive:true,force:true});
    throw err;
  }finally{live.close()}
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const args=process.argv.slice(2),base=resolve(dirname(fileURLToPath(import.meta.url)),'..','.universe');
  const trial=args.includes('--trial');
  const path=process.env.VOYAGE_DB||join(base,trial?'trial.sqlite':'world.sqlite');
  const out=args.find(x=>x.startsWith('--out='))?.slice(6);
  try{
    const info=backupWorld(resolve(path),resolve(out||join(base,'backups')));
    console.log('世界備份已通過檢查　'+info.path);
    console.log((info.period===120000?'測試世界':'常駐世界')+'　船長 '+info.players+' 位　領地 '+info.holdings+' 座　事件 '+info.events+' 筆');
    console.log('請將這份檔案另外存放。備份不包含瀏覽器的個人登入憑證。');
  }catch(e){
    console.error('備份失敗，請確認已啟動過這個世界、存檔位置與寫入權限。\n'+resolve(path)+'\n'+e.message);
    process.exitCode=1;
  }
}
