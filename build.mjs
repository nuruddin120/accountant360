import {cp,mkdir,rm,readFile,readdir,writeFile} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true}); await mkdir('dist');
await cp('index.html','dist/index.html'); await cp('src','dist/src',{recursive:true}); await cp('public','dist',{recursive:true});
const modules=JSON.parse(await readFile('src/data/modules.json','utf8')); let templates=[]; for(const m of modules) templates.push(...JSON.parse(await readFile(`src/data/${m.id}.json`,'utf8')));
if(new Set(templates.map(x=>x.id)).size!==templates.length) throw Error('Duplicate template IDs');
console.log(`Build complete: ${templates.length} checklist items across ${modules.length} modules.`);
