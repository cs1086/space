import {createHash,randomBytes} from 'node:crypto';
import {createRequire} from 'node:module';
import {dirname} from 'node:path';
import {mkdirSync} from 'node:fs';
export {randomInt} from 'node:crypto';

const nodeRequire=createRequire(typeof __filename!=='undefined'?__filename:process.cwd()+'/voyage.cjs');
export const digest=badge=>createHash('sha256').update(badge).digest('hex');
export const makeBadge=()=>randomBytes(32).toString('base64url');
export function openDatabase(path){
  const {DatabaseSync}=nodeRequire('node:sqlite');
  if(path!==':memory:')mkdirSync(dirname(path),{recursive:true});
  return new DatabaseSync(path);
}
