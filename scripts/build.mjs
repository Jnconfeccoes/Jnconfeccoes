import {cp,mkdir,rm} from 'node:fs/promises';
import {resolve} from 'node:path';
const root=resolve(import.meta.dirname,'..'),dist=resolve(root,'dist');
await rm(dist,{recursive:true,force:true});
await mkdir(dist,{recursive:true});
for(const file of ['index.html','src','assets'])await cp(resolve(root,file),resolve(dist,file),{recursive:true,filter:source=>source!==resolve(root,'src/pages/admin.js')});
console.log('Build concluído: dist/ (HTML, CSS, módulos e imagens).');
