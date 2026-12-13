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
const support='tel:00801857210';
const front=base+'frontdesk/',back=base+'backend/',operations=base+'order-management/';
const editing=base+'menu-editing/';
for(const address of [front,back,operations,editing])assert.ok(urls.includes(address),address);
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
   if(path===support){assert.equal(href,front);links.add(path);continue}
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
 if(href===front){
   assert.ok(html.includes('order-management/#availability'));
   assert.ok(links.has(support)&&html.includes('0080-185-7210'));
   for(const tag of ['wifi','login','activate','status','first-order'])assert.ok(files.get(front).ids.includes(tag));
   assert.ok(html.includes('backend/#users')&&html.includes('backend/#setup'));
 }
 if(href===operations){
   for(const id of ['hours','holiday','availability','history','busy','help']){
     assert.ok(files.get(operations).ids.includes(id)&&html.includes('href="#'+id+'"'),id);
   }
   for(const term of ['菜單時段','假日營業時間','全日未營業','已售完','供應中','所有訂單','暫停接受新訂單']){
     assert.ok(html.includes(term),term);
   }
   const holiday=html.match(/<section [^>]*id="holiday"[^>]*>([\s\S]*?)<\/section>/)?.[1];
   assert.ok(holiday,'Missing holiday lesson');
   for(const text of ['全日未營業','全天休息','刪除今天的店休設定','儲存','菜單供應時段'])assert.ok(holiday.includes(text),text);
   assert.doesNotMatch(holiday,/提早打烊|店休時段|不能回填|15:00–20:00/);
   for(const link of ['frontdesk/#login','backend/#features','menu/#menu'])assert.ok(html.includes(link),link);
 }
 if(href===editing){
   const ids=files.get(editing).ids;
   for(const id of ['start','hours','categories','items','prices','photos','modifiers','rules','stock','check','help']){
     assert.ok(ids.includes(id)&&html.includes('href="#'+id+'"'),'Missing guide topic '+id);
   }
   for(const path of ['backend/#login','order-management/#holiday','order-management/#availability','order-management/#busy','food-photos/']){
     assert.ok(html.includes(path),'Missing tutorial link '+path);
   }
   const shots=[...html.matchAll(/<img [^>]*src="[^"]+images\/menu\/[^"]+"[^>]*>/g)].map(m=>m[0]);
   assert.ok(shots.length>=14,'Missing menu screenshots');
   for(const img of shots){
     for(const attr of ['alt','width','height'])assert.ok(new RegExp(attr+'="[^"]+"').test(img),attr+' missing on '+img);
   }
   for(const term of ['價格及販售方式','無法切回','新增至商品','數量下限','全日未營業','送審','不用送出訂單','tw-eats-menu@uber.com']){
     assert.ok(html.includes(term),term);
   }
 }
 if(href===base+'menu/')assert.ok(html.includes('menu-editing/#prices')&&html.includes('menu-editing/#rules'));
 if(href===base+'food-photos/')assert.ok(html.includes('menu-editing/#photos'));
 if(href===operations)assert.ok(html.includes('menu-editing/#hours'));
 if(href===back){
   assert.ok(html.includes('menu-editing/#items')&&html.includes('menu-editing/#modifiers'));
   assert.ok(html.includes('order-management/#history')&&html.includes('order-management/#holiday'));
   assert.ok(html.includes('menu/#menu')&&html.includes('frontdesk/#login')&&html.includes('frontdesk/#activate'));
 }
 for(const url of [...urls,...external])assert.ok(links.has(url),href+' must include '+url);
}
for(const name of ['overview','dish','price','hours','custom'])assert.ok((await stat('assets/images/menu/'+name+'.png')).size);
const script=await readFile('assets/js/site.js','utf8');
assert.doesNotMatch(script,/\/api\/inquiries|\/api\/count|@uber581|tw-delivery\.com|\.chatgpt\.site/);
console.log('Verified '+files.size+' pages, '+anchorCount+' internal links and '+assetCount+' asset references.');
