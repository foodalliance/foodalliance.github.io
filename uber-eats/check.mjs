import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const xml=await readFile('sitemap.xml','utf8');
const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.ok(urls.length>1,'No guide pages in sitemap');
const base=urls[0];
const files=new Map();
const external=new Set(['https://lin.ee/BhAYZtu','tel:0921151220']);
const titles=new Set();
let anchorCount=0,assetCount=0;
for(const href of urls){
  assert.ok(href.startsWith(base)&&href.endsWith('/'),href);
  const html=await readFile(href.slice(base.length)+'index.html','utf8');
  assert.equal((html.match(/<h1\b/g)||[]).length,1,'Check the H1 on '+href);
  const title=html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title&&!titles.has(title),'Title: '+href);titles.add(title);
  assert.ok(html.includes('<link rel="canonical" href="'+href+'"'),href);
  assert.doesNotMatch(html,/\/api\/|@uber581|LINE ID|tw-delivery\.com|forms\.gle|docs\.google\.com|www\.uber\.com|\.chatgpt\.site|\/inbox|試算|試改/);
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,'Duplicate ID on '+href);
  files.set(href,{html,ids});
}
for(const [href,{html}] of files){
 const links=new Set();
 for(const [,path] of html.matchAll(/\s(?:href|src|srcSet|imagesrcset)="([^"]+)"/gi)){
   if(external.has(path)){links.add(path);continue}
   const link=new URL(path,href);
   assert.ok(link.href.startsWith(base),'Unexpected path on '+href+' : '+path);
   const target=link.origin+link.pathname;
   if(files.has(target)){
     links.add(target);
     if(link.hash)assert.ok(files.get(target).ids.includes(link.hash.slice(1)),'Unknown anchor '+link.href);
     anchorCount++;
   }else{
     assert.ok((await stat(decodeURIComponent(target.slice(base.length)))).isFile(),target);
     assetCount++;
   }
 }
 for(const url of [...urls,...external])assert.ok(links.has(url),href+' must include '+url);
}
for(const name of ['overview','dish','price','hours','custom'])assert.ok((await stat('assets/images/menu/'+name+'.png')).size);
const script=await readFile('assets/js/site.js','utf8');
assert.doesNotMatch(script,/\/api\/inquiries|\/api\/count|@uber581|tw-delivery\.com|\.chatgpt\.site/);
console.log('Verified '+files.size+' pages, '+anchorCount+' internal links and '+assetCount+' asset references.');
