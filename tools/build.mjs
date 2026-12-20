import {build} from 'esbuild';
import {existsSync} from 'node:fs';
const common={bundle:true,minify:true,legalComments:'eof',logLevel:'info'};
const jobs=[build({...common,entryPoints:['game/main.js'],outfile:'play/flight.js',platform:'browser',format:'iife',target:'es2021',
  define:{__PREVIEW__:process.argv.includes('--preview')?'true':'false'}})];
jobs.push(build({...common,entryPoints:['game/voyage/main.js'],outfile:'voyage/world.js',platform:'browser',format:'iife',target:'es2021'}));
if(existsSync('game/host/server.mjs'))jobs.push(build({...common,entryPoints:['game/host/server.mjs'],outfile:'play/host.cjs',platform:'node',target:'node22',format:'cjs'}));
await Promise.all(jobs);
