// Narrow refresh for hand-edited pages. Do not replace article markup or previews.
import {build} from 'esbuild';
import {readFile,writeFile,readdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
process.env.NODE_ENV='production';
const {base,origin}=JSON.parse(await readFile('src/settings.json','utf8'));
assert.equal(base,'/uber-eats/');assert.equal(origin,'https://foodalliance.github.io');
const shared={bundle:true,write:false,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'}};
const [server,client]=await Promise.all([
 build({...shared,entryPoints:['src/render.tsx'],platform:'node',format:'cjs',external:['react','react-dom/server']}),
 build({...shared,entryPoints:['src/client.tsx'],target:'es2020',platform:'browser',format:'iife',minify:true,legalComments:'none',charset:'utf8'})
]);
const mod={exports:{}};
new Function('module','exports','require',server.outputFiles[0].text)(mod,mod.exports,createRequire(import.meta.url));
const {render}=mod.exports;
const stamp=buf=>createHash('sha256').update(buf).digest('hex').slice(0,10);
const js=client.outputFiles[0].contents;
const head='<link rel="stylesheet" href="'+base+'assets/css/shared-nav.css?v='+stamp(await readFile('assets/css/shared-nav.css'))+'">\n<script defer src="'+base+'assets/js/shared-nav.js?v='+stamp(await readFile('assets/js/shared-nav.js'))+'"></script>\n';
const nav=/<nav id="nav"[^>]*>[\s\S]*?<\/nav>/;
const fallback=render('home').match(nav)[0].replace(/<svg\b[\s\S]*?<\/svg>/g,'').replaceAll(' aria-current="page"','').replaceAll('class="current"','class=""');
const pages=[];
async function update(dir=''){
 for(const f of await readdir(dir||'.',{withFileTypes:true})){
  if(f.name==='node_modules'||f.name.startsWith('.'))continue;
  if(f.isDirectory()){await update(dir+f.name+'/');continue}
  if(f.name!=='index.html'||dir==='watermark/')continue;
  const path=dir+f.name;
  const before=await readFile(path,'utf8');
  assert.equal((before.match(/<nav id="nav"/g)||[]).length,1,path);
  const key=before.match(/<div id="root" data-page="([^"]+)"/)?.[1];
  const topic=before.match(/<div id="root"[^>]* data-topic="([^"]+)"/)?.[1];
  const menu=key?render(key,topic).match(nav)[0]:fallback;
  assert.equal((menu.match(/<a /g)||[]).length,36,path);
  assert.equal(Boolean(key)&&key!=='operations',before.includes('/assets/js/site.js?'),path);
  const after=before.replace(nav,()=>menu)
    .replace(/(<script [^>]*src="[^"]*\/assets\/js\/site\.js\?v=)[^"]+/,(_,prefix)=>prefix+stamp(js))
    .replace(/<link rel="stylesheet" href="[^"]*\/assets\/css\/shared-nav\.css[^"]*">\s*<script defer src="[^"]*\/assets\/js\/shared-nav\.js[^"]*"><\/script>\s*/g,'')
    .replace('</head>',head+'</head>');
  assert.equal(after.split('</header>').slice(1).join('</header>'),before.split('</header>').slice(1).join('</header>'),path);
  pages.push([path,after]);
 }
}
await update();
assert.ok(pages.length>=54);
for(const [name,data]of pages)await writeFile(name,data);
await writeFile('assets/js/site.js',js);
console.log('Synchronized one navigation source across '+pages.length+' pages.');
