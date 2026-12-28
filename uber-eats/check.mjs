import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile,stat,readdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const xml=await readFile('sitemap.xml','utf8');
const listed=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const files=new Map();
const {signup,brand,support:desk,base:prefix,origin}=JSON.parse(await readFile('src/settings.json','utf8'));
const base=new URL(prefix,origin).href;
const preview=base==='https://foodalliance.github.io/uber-eats/';
const hidden=new Set((preview?['about','privacy-policy']:[]).map(slug=>base+slug+'/'));
assert.ok(listed.length>1 && listed.includes(base));
assert.equal(new Set(listed).size,listed.length,'Duplicate sitemap URL');
async function htmlInventory(dir=''){
 const found=[];
 for(const item of await readdir(dir||'.',{withFileTypes:true})){
  if(item.name.startsWith('.')||item.name==='node_modules')continue;
  if(item.isDirectory())found.push(...await htmlInventory(dir+item.name+'/'));
  else if(item.name.endsWith('.html')){
   assert.equal(item.name,'index.html','Unreviewed public HTML: '+dir+item.name);
   found.push(base+dir);
  }
 }
 return found;
}
const inventory=await htmlInventory();
const legacy=base+'watermark/';
const urls=inventory.filter(url=>!preview||url!==legacy);
if(preview){
 const target=prefix+'watermark-tool/';
 assert.ok(inventory.includes(legacy) && listed.includes(origin+target));
 const redirect=await readFile('watermark/index.html','utf8');
 assert.ok(redirect.includes('<meta name="robots" content="noindex,follow">'));
 assert.ok(redirect.includes('<link rel="canonical" href="'+origin+target+'">'));
 assert.ok(redirect.includes('<meta http-equiv="refresh" content="0;url='+target+'">'));
 assert.ok(redirect.includes('<a href="'+target+'">'));
 assert.doesNotMatch(redirect,/<(?:script|form|base)\b/i);
}
assert.deepEqual(new Set(listed),new Set(urls.filter(url=>!hidden.has(url))),'Sitemap must match indexable pages');
for(const url of hidden)assert.ok(urls.includes(url),url);
if(preview){
 const robots=await readFile('../robots.txt','utf8');
 assert.ok(robots.split(/\r?\n/).includes('Sitemap: '+base+'sitemap.xml'));
 assert.match(robots,/User-agent: \*\s+Allow: \/\s/);
}
console.log('Search coverage:',urls.length,'pages,',listed.length,'listed,',hidden.size,'noindex');
const phoneLink=value=>'tel:'+value.replace(/[^0-9+]/g,'');
const websiteForm='https://forms.gle/Rm3iXWisgww64oft7';
const formPages=new Set([base,base+'getting-started/',base+'blog/new-branch/']);
const bankNotices=new Set(['https://bank.sinopac.com/sinopacBT/merge/merge/notice/announcement.html', 'https://bank.sinopac.com/sinopacBT/merge/merge/personal/personal-deposit.html', 'https://bank.sinopac.com/sinopacBT/merge/merge/corporate-customer/corporate-deposit.html', 'https://mkp.taishinbank.com.tw/s/2026/merger/index.html', 'https://mkp.taishinbank.com.tw/s/2026/merger/rights/rights-item2.html']);
const external=new Set([signup.line,phoneLink(signup.phone)]);
const support=phoneLink(desk.phone);
assert.equal(base, new URL(prefix,origin).href);
assert.ok((await stat('assets/images/'+signup.qr)).size);
assert.ok((await stat(brand.icon)).size);
const front=base+'frontdesk/',back=base+'backend/',operations=base+'order-management/';
const editing=base+'menu-editing/';
const invoiceSetup=base+'invoice-setup/';
const taxLookup='https://www.etax.nat.gov.tw/etwmain/online-service/publicity-inquiry/taxation-registration';
const bankSetup=base+'bank-setup/';
const bankLookupTools=new Set(['https://www.cbc.gov.tw/tw/sp-bank-qform-1.html','https://www.boca.gov.tw/sp-natr-singleform-1.html','https://www.post.gov.tw/post/internet/SearchZone/index.jsp?ID=130112']);
const aml=base+'aml-documents/';
const privacy=base+'privacy-policy/';
const hub=base+'guides/', blog=base+'blog/', faq=base+'faq/';
const posts=urls.filter(path=>path.startsWith(base+'articles/')||(path.startsWith(blog)&&path!==blog));
const graph=new Map();
const menuOrder=base+'articles/menu-order/';
assert.ok(posts.includes(menuOrder),'Missing menu order article');

for(const address of [front,back,operations,editing,aml,privacy])assert.ok(urls.includes(address),address);
const titles=new Set();
let anchorCount=0,assetCount=0;
for(const href of urls){
  assert.ok(href.startsWith(base)&&href.endsWith('/'),href);
  const html=await readFile(href.slice(base.length)+'index.html','utf8');
  if(preview)assert.ok(!html.includes(prefix+'watermark/'),'Legacy tool link on '+href);
  const nav=html.split('id="nav"')[1].split('</nav>')[0];
  const joinNav=nav.split('<summary>操作教學')[0];
  assert.doesNotMatch(nav,/forms[.]gle|docs[.]google[.]com\/forms/);
  assert.deepEqual([...joinNav.matchAll(/<summary>([^<]+)/g)].map(m=>m[1]),['申辦指南','上架資料準備','上線前設定'],href);
  assert.deepEqual([...joinNav.matchAll(/<a href="([^"]+)"/g)].map(m=>m[1]),[
    '','faq/#new-shop','getting-started/#process','getting-started/#application','blog/new-branch/',
    'getting-started/#prepare','food-photos/','bank-setup/','invoice-setup/',
    'aml-documents/','blog/application-time/','blog/merchant-signup-contact/'
  ].map(path=>prefix+path),href);
  assert.ok(joinNav.includes('blog/new-branch/')&&joinNav.includes('faq/#new-shop')&&joinNav.includes('聯絡申辦專員'),href);
  assert.doesNotMatch(nav,/店家回饋|#feedback|store-takeover|頂讓|申辦條件與設備/);
  const guideNav=nav.split('<summary>操作教學')[1].split('<summary>商家專欄')[0];
  assert.deepEqual([...guideNav.matchAll(/<summary>([^<]+)/g)].map(m=>m[1]),['菜單設定','常用工具']);
  assert.ok(guideNav.includes('操作問題排解')&&guideNav.indexOf('操作問題排解')<guideNav.indexOf('常用工具'),href);
  const menuLinks=guideNav.split('<summary>菜單設定')[1].split('</details>')[0];
  assert.deepEqual([...menuLinks.matchAll(/<a href="([^"]+)"/g)].map(m=>m[1]),['menu-editing/','guides/#menu-lessons','menu-editing/help/'].map(p=>new URL(base+p).pathname+new URL(base+p).hash),href);
  const toolsMenu=html.match(/<details class="utility-menu" name="guide-sections">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(toolsMenu?.includes('<summary>常用工具'),href);
  assert.deepEqual([...toolsMenu.matchAll(/<a href="([^"]+)"[^>]*>(.*?)<\/a>/g)].map(m=>[m[1],m[2].replace(/<[^>]+>/g,'')]),
    [['tools','照片大小調整'],['watermark-tool','浮水印工具'],['file-converter','轉檔工具']].map(([path,label])=>[new URL(path+'/',base).pathname,label]),href);
  if(href===aml||href===base+'watermark-tool/'){
    assert.ok(html.includes("connect-src 'none'")&&html.includes("form-action 'none'"),href);
    assert.equal((html.match(/id="wm-text"/g)||[]).length,1,href);
    assert.deepEqual([...html.matchAll(/<input type="(?:range|color)"[^>]*?value="([^"]+)"/g)].map(m=>m[1]),['5','30','-20','50','50','#ff0000'],href);
  }
  assert.equal((html.match(/<h1\b/g)||[]).length,1,'Check the H1 on '+href);
  assert.ok(html.includes('property="og:site_name" content="'+brand.name+'"'),href);
  assert.ok(html.includes('aria-label="'+brand.logo+' '+brand.accent+' '+brand.role+'首頁"'),href);
  assert.ok(html.includes('href="'+signup.line+'"'),href);
  const title=html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title&&!titles.has(title),'Title: '+href);titles.add(title);
  assert.ok(html.includes('<link rel="canonical" href="'+href+'"'),href);
  const description=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(description && html.includes('property="og:description" content="'+description+'"'),href);
  assert.ok(html.includes('property="og:title" content="'+title+'"'),href);
  assert.ok(html.includes('property="og:url" content="'+href+'"'),href);
  const footer=html.match(/<footer id="footer">([\s\S]*?)<\/footer>/)?.[1];
  assert.ok(footer,'Missing footer on '+href);
  const legalText=footer.replace(/<[^>]+>/g,'').replace(/\s+/g,'');
  assert.equal(legalText,('©'+brand.copyright+brand.operator+brand.rights+brand.partner+'網站說明隱私權政策').replace(/\s+/g,''));
  assert.ok(footer.includes('href="'+new URL(base+'about/').pathname+'"'));
  assert.ok(html.includes('href="'+new URL(base+'tools/').pathname+'"'));
  assert.doesNotMatch(html,/forminator|1174_shortcode/i);
  const policyLink='href="'+new URL(privacy).pathname+'"';
  assert.equal(footer.split(policyLink).length-1,1,'Privacy link in footer on '+href);
  assert.match(footer,/<a [^>]*>隱私權政策<\/a>/);
  assert.ok(!html.split('<footer')[0].includes(policyLink),'Keep privacy out of the main navigation on '+href);
  if(href===privacy){
    const article=html.match(/<article class="policy-text"[^>]*>([\s\S]*?)<\/article>/)?.[1];
    assert.ok(article&&article.includes('隱私權政策</h1>'));
    const copy=article.replace(/<[^>]+>/g,'').replace(/\s+/g,'');
    assert.equal(createHash('sha256').update(copy).digest('hex'),
      '6985b29606278abfc678476f39836d123e4f4e5cd5c1094a43431b5cd2043ee8','Original privacy text changed');
    const topics=['scope','inquiries','tools','external','sharing','cookies','updates'];
    assert.deepEqual([...article.matchAll(/<section id="([^"]+)"/g)].map(m=>m[1]),topics);
    for(const id of ['contact','rights','browsing','handling'])assert.ok(article.includes('id="'+id+'"'),id);
    const lists=[...article.matchAll(/<(ol|ul)(?: start="(\d+)")?>([\s\S]*?)<\/\1>/g)];
    assert.deepEqual(lists.map(([,tag,start,items])=>[tag,start||'',(items.match(/<li\b/g)||[]).length]),
      [['ol','',3],['ul','',3],['ol','4',2],['ul','',5]]);
    assert.doesNotMatch(article,/<(?:a|time|nav|form|script|iframe)\b/);
    assert.ok(!html.includes('id="line"'),'Keep the policy free of the promotional banner');
  }
  const checked=href===privacy?html.replace('LINE ID（或顯示名稱）',''):html;
  const copy=formPages.has(href) ? checked.replace('href="'+websiteForm+'"','') : checked;
  assert.doesNotMatch(html,/mailto:|merchants\.ubereats\.com|開啟草稿/);
  assert.doesNotMatch(copy,/\/api\/|@uber581|LINE ID|tw-delivery\.com|forms\.gle|docs\.google\.com|www\.uber\.com|\.chatgpt\.site|\/inbox|試算|試改/);
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,'Duplicate ID on '+href);
  files.set(href,{html,ids});
}
for(const [href,{html}] of files){
 const links=new Set();
 for(const [,path] of html.matchAll(/\s(?:href|src|srcSet|imagesrcset)="([^"]+)"/gi)){
   if(href===blog+'merchant-support/'&&path===phoneLink(desk.device))continue;
   if(href===back&&path==='https://restaurant.uber.com')continue;
   if(path===support){assert.ok(href===front||href===blog+'merchant-support/');links.add(path);continue}
   if(formPages.has(href)&&path===websiteForm){links.add(path);continue}
   if(href===blog+'bank-merger-2027/'&&bankNotices.has(path))continue;
   if(href===bankSetup&&bankLookupTools.has(path))continue;
   if(href===invoiceSetup&&path===taxLookup)continue;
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
 if(href===base+'two-step-verification/'){
   const guide=html.split('<article class="ts wrap">')[1].split('</article>')[0];
   for(const id of ['manager','passkey','verification','help','authenticator'])
     assert.ok(guide.includes('id="'+id+'"') && guide.includes('href="#'+id+'"'),id);
   assert.equal((guide.match(/<img /g)||[]).length,15);
   assert.doesNotMatch(guide,/<(?:form|input|iframe|video)\b|otpauth:|\b\d{4}-\d{4}\b|[.](?:pdf|mp4)/i);
   for(const path of ['backend/#sign-in','blog/merchant-support/','backend/#users'])assert.ok(guide.includes(path),path);
 }
 if(href===front){
   assert.ok(html.includes('order-management/#availability'));
   assert.ok(links.has(support)&&html.includes(desk.phone));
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
 if(href===aml){
   for(const id of ['checklist','lookup','invoice','bank','identity','registration','ownership','watermark','upload','review','help']){
     assert.ok(files.get(href).ids.includes(id)&&html.includes('href="#'+id+'"'),'Missing AML guide topic '+id);
   }
   for(const word of ['無統編','僅有稅籍','獨資商號','合夥商號','公司','分公司','實質受益人聲明書','25%','PDF','JPG','TIFF','5 MB','僅供申請加入UberEats商家','僅供 Uber Eats 驗證使用']){
     assert.ok(html.includes(word),'AML missing '+word);
   }
   for(const value of ['backend/#login','backend/#sign-in','frontdesk/#activate','backend/#setup'])assert.ok(html.includes(value),value);
   const images=[...html.matchAll(/<img [^>]*src="[^"]+images\/aml\/[^"]+"[^>]*>/g)].map(m=>m[0]);
   assert.equal(images.length,16);
   for(const img of images){
     for(const attr of ['alt','width','height'])assert.ok(new RegExp(attr+'="[^"]+"').test(img),attr+' missing on '+img);
   }
   assert.ok(html.includes("connect-src 'none'")&&html.includes("form-action 'none'"));
   assert.equal((html.match(/type="file"/g)||[]).length,1,'Only the local tool selects files');
   for(const file of ['image-export.ts','watermark.tsx']){
    const tool=await readFile('src/pages/aml-documents/'+file,'utf8');
    assert.doesNotMatch(tool,/\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|indexedDB)\b/);
   }
 }
 if(href===base+'getting-started/')assert.ok(html.includes('aml-documents/#checklist')&&html.includes('aml-documents/#upload'));
 if(href===bankSetup){
   for(const tool of bankLookupTools)assert.ok(html.includes('href="'+tool+'" target="_blank" rel="noopener noreferrer"'),tool);
   const guideText=html.split('<article class="bs wrap">')[1].split('</article>')[0].replace(/<[^>]+>/g,'');
   for(const term of ['可以用誰的帳戶？','無統編','獨資行號','合夥行號','公司或組織','自動帶入店名','本人身分證字號','公司統一編號','不能用公司戶','護照或信用卡','請直接聯繫申辦專員','WANG HSIAO MING','No 15-1','7 碼'])assert.ok(guideText.includes(term),term);
   for(const term of ['bank-fields.png','manager/bank.png','examples/account.png','blog/bank-change/','aml-documents/#upload'])assert.ok(html.includes(term),term);
   assert.doesNotMatch(html.split('<article class="bs wrap">')[1].split('</article>')[0],/<(?:input|form|textarea)\b/);
 }
 if([back,aml,base+'getting-started/',faq,blog+'bank-change/',blog+'missing-payment/'].includes(href)){
   const main=html.split('<main id="primary">')[1].split('</main>')[0];
   assert.ok(main.includes('href="'+prefix+'bank-setup/"'),href);
 }
 if(href===back)assert.ok(html.includes('aml-documents/#upload'));
 if(href===invoiceSetup){
   const lesson=html.split('<article class="bs wrap invoice-guide">')[1].split('</article>')[0];
   assert.ok(lesson.includes('href="'+taxLookup+'" target="_blank" rel="noopener noreferrer"'));
   assert.equal((lesson.split('<tbody>')[1].split('</tbody>')[0].match(/<tr>/g)||[]).length,3);
   for(const term of ['平台服務費發票','無統編','免用發票','使用發票','8 碼統編','更新收據資訊','免責聲明','個人戶','身分證字號','聯繫申辦專員','manager/invoice.png','manager/invoice-fields.png','aml-documents/#upload'])assert.ok(lesson.includes(term),term);
   assert.doesNotMatch(lesson,/<(?:input|form|textarea)\b|[0-9]\s*萬元/);
 }
 if([back,aml,base+'getting-started/',faq,bankSetup,hub].includes(href)){
   const main=html.split('<main id="primary">')[1].split('</main>')[0];
   assert.ok(main.includes('href="'+prefix+'invoice-setup/"'),href);
 }
 if(href===base+'faq/')assert.ok(html.includes('aml-documents/#watermark'));
 if(href===editing){
   const ids=files.get(editing).ids;
   const lessonText=id=>html.split('<section class="lesson" id="'+id+'"')[1].split('</section>')[0];
   assert.doesNotMatch(lessonText('categories'),/餐點|item-category/);
   assert.match(lessonText('categories'),/categories\.webp/);
   assert.match(lessonText('items'),/brunch\/item\.webp/);
   assert.doesNotMatch(html,/item-category|19008|option-lab|試試設為售完|menu\/editing\//);
   const hierarchy=['hours','categories','items','modifiers','options'];
   for(const [n,id] of hierarchy.entries()){
     assert.ok(lessonText(id).includes('aria-hidden="true">0'+(n+1)+'</span>'));
     assert.ok(lessonText('start').includes('href="#'+id+'"'));
   }
   for(const id of ['check','start','help','extras'])assert.doesNotMatch(lessonText(id),/<h2[^>]*><span/);
   for(const term of ['名稱和價格','單點品項要選類別','只供加購，需要選類別嗎'])assert.ok(lessonText('items').includes(term));
   for(const term of ['一般','價格','預設數量','brunch/price.webp','荷包蛋'])assert.ok(lessonText('options').includes(term));
   for(const label of ['自訂項目（群組）','自訂項目（選項）'])assert.ok(lessonText('start').includes(label));
   assert.ok(lessonText('extras').includes('正常冰、少冰、微冰、去冰'));
   for(const id of ['start','hours','categories','items','prices','photos','modifiers','options','rules','stock','check','help']){
     assert.ok(ids.includes(id)&&html.includes('href="#'+id+'"'),'Missing guide topic '+id);
   }
   for(const path of ['backend/#login','order-management/#holiday','order-management/#availability','order-management/#busy','food-photos/']){
     assert.ok(html.includes(path),'Missing tutorial link '+path);
   }
   const shots=[...html.matchAll(/<img [^>]*src="[^"]+images\/menu\/[^"]+"[^>]*>/g)].map(m=>m[0]);
   assert.ok(shots.every(img=>img.includes('images/menu/brunch/'))&&shots.length>=14,'Missing menu screenshots');
   for(const img of shots){
     for(const attr of ['alt','width','height'])assert.ok(new RegExp(attr+'="[^"]+"').test(img),attr+' missing on '+img);
   }
   for(const term of ['價格及販售方式','漢堡加購','新增至商品','數量下限','全日未營業','送審','不用送出訂單','寄 Email 請菜單客服協助']){
     assert.ok(html.includes(term),term);
   }
 }
 if(href===base+'menu/')assert.ok(html.includes('menu-editing/#prices')&&html.includes('menu-editing/#rules'));
 if(href===base+'food-photos/'){
   assert.ok(html.includes('menu-editing/#photos'));
   for(const id of ['booking','ai-photo','replace-photo','requirements','examples']){
     assert.ok(html.includes('id="'+id+'"')&&html.includes('href="#'+id+'"'),id);
   }
   const guide=html.split('class="food-guide wrap"')[1].split('</article>')[0];
   assert.doesNotMatch(guide,/24\s*小時|碗緣變形|兩款招牌飲品|bubble-tea.webp/);
   const specs=guide.split('id="requirements"')[1].split('<details>')[0];
   for(const text of ['550 × 440','2880 × 2304','320 × 320','JPG 或 PNG','2 MB'])assert.ok(specs.includes(text),text);
   for(const text of ['務必提前幾天告知申辦專員','原圖不用先裁切','至少 3 款','drinks-cover.webp','原圖或修過的照片都可以','自備照片申請 AI 修圖' ,'至少 5 樣','額外審核','5 張餐點照＋1 張封面合照','data-line="photos"'])assert.ok(html.includes(text),text);
   assert.ok(links.has(base+'tools/')&&html.includes('getting-started/#photo-options'));
 }
 if(href===operations)assert.ok(html.includes('menu-editing/#hours'));
 if(href===back){
   assert.ok(html.includes('menu-editing/#items')&&html.includes('menu-editing/#modifiers'));
   assert.ok(html.includes('order-management/#history')&&html.includes('order-management/#holiday'));
   assert.ok(html.includes('menu/#menu')&&html.includes('frontdesk/#login')&&html.includes('frontdesk/#activate'));
 }
 graph.set(href,links);
 for(const url of [base,hub,blog,faq,privacy,...external])assert.ok(links.has(url),href+' must include '+url);
 const nav=html.match(/<nav id="nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
 assert.ok(nav&&nav.includes('聯絡客服')&&nav.includes('申辦指南')&&nav.includes('操作教學')&&nav.includes('商家專欄')&&nav.includes('常見問題'));
 assert.ok(nav.match(/<a href="([^"]+)"/)?.[1]===new URL(base).pathname&&nav.includes('申辦總覽（首頁）'),'Missing overview: '+href);
 assert.doesNotMatch(html,/商家短篇教學/);
 if(href===faq)assert.ok(html.includes('操作問題排解')&&html.includes('id="progress"')&&links.has(menuOrder));
 if(href===hub||href===blog)for(const post of posts){
   if(href===(post.startsWith(blog)?blog:hub))assert.ok(links.has(post),'Article missing from index '+post);
 }
 if([base,base+'menu/',base+'food-photos/',base+'getting-started/',aml,faq].includes(href)){
   const main=html.split('<main id="primary">')[1].split('</main>')[0];
   assert.ok(main.includes('href="'+new URL(blog).pathname+'application-time/')&&main.includes('href="#apply"'));
   assert.ok(main.split('id="line"')[0].includes('data-line='),'No contextual LINE CTA on '+href);
   for(const [tag] of main.matchAll(/<a [^>]*data-line="[^"]+"[^>]*>/g))assert.ok(tag.includes('href="'+signup.line+'"')&&tag.includes('rel="noopener noreferrer"'),tag);
 }
 if([base,base+'menu/',editing,back].includes(href))assert.ok(links.has(menuOrder),'Missing menu order link on '+href);
 if(posts.includes(href)){
   const json=html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
   assert.ok(json,'Missing article schema on '+href);
   const [post,crumbs]=JSON.parse(json)['@graph'];
   assert.equal(post['@type'],'Article');
   assert.equal(post.mainEntityOfPage,href);
   assert.ok(html.includes('<h1>'+post.headline+'</h1>')&&html.includes('dateTime="'+(post.dateModified??post.datePublished)+'"'));
   assert.equal(crumbs['@type'],'BreadcrumbList');
   const trail=crumbs.itemListElement;
   if(href.startsWith(blog)){
    const category=trail[2].item;
    assert.ok(category.startsWith(blog+'#')&&files.get(blog).ids.includes(category.split('#')[1]));
    assert.deepEqual(trail.map(x=>x.item),[base,blog,category,href]);
    assert.deepEqual(trail.map(x=>x.position),[1,2,3,4]);
    assert.equal(trail[2].name,post.articleSection);
    const article=html.split('<article')[1].split('</article>')[0];
    assert.ok(article.split('href="'+category.slice(origin.length)+'"').length>=3,href);
    const group=files.get(blog).html.split('id="'+category.split('#')[1]+'"')[1].split('</section>')[0];
    assert.ok(group.includes('href="'+href.slice(origin.length)+'"'),href);
    const next=html.split('aria-label="相關主題"')[1].split('</div></div>')[0];
    const targets=[...next.matchAll(/<a href="([^"]+)"/g)].map(m=>m[1]);
    assert.ok(targets.length>=2&&targets.length<=3&&!targets.includes(href.slice(origin.length)),href);
   }else assert.deepEqual(trail.map(x=>x.item),[base,hub,href]);
   assert.ok(html.includes('property="og:image" content="'+post.image[0]+'"'));
   assert.ok(post.image[0].startsWith(base)&&(await stat(post.image[0].slice(base.length))).size);
 }
 if(href===menuOrder){
   assert.ok(html.includes('自動將菜單調整至最佳狀態')&&html.includes('訂單設定'));
   for(const name of ['manager','customer','settings']){
     const tag=[...html.matchAll(/<img [^>]+>/g)].find(m=>m[0].includes('articles/menu-order/'+name+'.webp'))?.[0];
     assert.ok(tag&&/alt="[^"]+"/.test(tag)&&tag.includes('width=')&&tag.includes('height='),name);
   }
   for(const path of ['menu-editing/#categories','backend/#login','menu-editing/#help'])assert.ok(html.includes(path),path);
 }
}
const reached=new Set([base]);
for(const path of reached)for(const other of graph.get(path))if(files.has(other))reached.add(other);
for(const path of urls)assert.ok(reached.has(path),'Page not reachable from home: '+path);
for(const name of ['overview','dish','price','hours','custom'])assert.ok((await stat('assets/images/menu/'+name+'.png')).size);
const script=await readFile('assets/js/site.js','utf8');
assert.doesNotMatch(script,/\/api\/inquiries|\/api\/count|@uber581|tw-delivery\.com|\.chatgpt\.site/);
// The public preview must never report production traffic. Check HTML and the
// hydrated bundle separately because either may contain stale destinations.
if(preview){
  const tracking=/googletagmanager\.com|google-analytics\.com|googleadservices\.com|pixel\.openai\.com|\bGTM-[A-Z0-9]{6,}\b|\bAW-\d{6,}\b|\bG-[A-Z0-9]{10}\b|forminator_home_form_submit|home_form_submit/;
  const formUrls=text=>text.match(/https?:\/\/(?:forms\.gle\/|docs\.google\.com\/forms\/)[^"'\s<>]+/gi)??[];
  assert.ok(!tracking.test(script),'Production tracking in preview JS');
  assert.deepEqual(formUrls(script),[websiteForm],'Unexpected form in preview JS');
  for(const key of ['steps','fees','apply','line']){
    assert.equal(files.get(base).ids.filter(id=>id===key).length,1,'Landing anchor #'+key);
  }
  // Header and footer links must not mask a missing signup route in the homepage hero.
  const intro=files.get(base).html.split('<section class="hero"')[1].split('<section class="benefits"')[0];
  const contactRow=intro.split('class="actions hero-actions"')[1].split('</div>')[0];
  for(const dest of [signup.line,phoneLink(signup.phone)]){
    assert.ok(contactRow.includes('href="'+dest+'"'),'Missing homepage consultation link: '+dest);
  }
  assert.ok(intro.includes('href="'+websiteForm+'"'),'Missing homepage full application');
  assert.ok(intro.includes('class="hero-paths"') && intro.includes('class="trust"'),'Missing homepage shortcuts or proof');
  const counts=new Map([signup.line,phoneLink(signup.phone),support,phoneLink(desk.device)].map(u=>[u,0]));
  for(const [address,{html}] of files){
    assert.ok(!tracking.test(html),'Production tracking on '+address);
    assert.deepEqual(formUrls(html),formPages.has(address)?[websiteForm]:[],'Form routing on '+address);
    if(formPages.has(address)){
      const matches=[...html.matchAll(/<a\b[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].filter(m=>m[1]===websiteForm);
      assert.equal(matches.length,1,'Application anchor on '+address);
      assert.doesNotMatch(html,/Google 表單需填寫負責人身分證字號|只想先了解費用|先填(?:分店)?申請表，再[加用] LINE/);
      assert.ok(matches[0][2].includes('填寫申請表單'),address);
      if(address===base)assert.ok(matches[0][2].includes('直接填寫完整資料'));
      const options=html.split('class="apply-options"')[1].split('</div></div>')[0];
      assert.deepEqual([...options.matchAll(/<a [^>]*href="([^"]+)"/g)].map(m=>m[1]),[websiteForm,signup.line],address);
      for(const term of ['想加快申請進度？','想先了解申請流程？','加 LINE 諮詢'])assert.ok(options.includes(term),address);
    }
    for(const [tag,dest] of html.matchAll(/<a\b[^>]*?\shref=["']([^"']+)["'][^>]*>/gi)){
      if(dest===websiteForm){
        assert.ok(tag.includes('target="_blank"')&&tag.includes('rel="noopener noreferrer"'),'Unsafe form link');
      }
      if(!/^(tel:|https?:\/\/(?:lin\.ee|line\.me)\/)/i.test(dest))continue;
      assert.ok(counts.has(dest),'Unreviewed contact link on '+address);
      counts.set(dest,counts.get(dest)+1);
    }
  }
  for(const count of counts.values())assert.ok(count>0,'One contact channel has disappeared');
  for(const key of ['click_line','click_phone','support_phone'])assert.ok(script.includes('"'+key+'"'),'Missing event '+key);
  console.log('Preview routing verified: LINE, signup, support, equipment = '+[...counts.values()].join(', '));
}
console.log('Verified '+files.size+' pages, '+anchorCount+' internal links and '+assetCount+' asset references.');

const descriptions=new Set();
assert.equal(files.size,urls.length,'Duplicate sitemap URL');
for(const [href,{html}] of files){
 const blocks=[...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)];
 assert.equal(blocks.length,1,href);
 const nodes=JSON.parse(blocks[0][1])['@graph'];
 const primary=nodes[0];
 assert.equal(primary.url,href);
 assert.equal(primary.publisher.name,brand.operator);
 assert.equal(nodes.find(n=>n['@type']==='WebSite').url,base);
 assert.ok(primary.description && !descriptions.has(primary.description),href);
 descriptions.add(primary.description);
 assert.ok((await stat(new URL(primary.image[0]).href.slice(base.length))).size);
 if(href!==base){
  const trail=nodes.find(n=>n['@type']==='BreadcrumbList').itemListElement;
  assert.equal(trail[0].item,base);assert.equal(trail.at(-1).item,href);
  trail.forEach((x,i)=>assert.ok(x.position===i+1 && x.name && (files.has(x.item)||x.item.startsWith(blog+"#")&&files.get(blog).ids.includes(x.item.slice(blog.length+1))),href));
 }
 if(primary.datePublished){
  assert.equal(primary.author.name,primary.publisher.name);
  assert.equal(primary.author.url,base+'about/');
  const article=html.split('<article class="wrap short-article">')[1].split('</article>')[0];
  assert.ok(!article.includes(primary.author.name),href);
  assert.equal((article.match(/<time /g)||[]).length,1,href);
  const last=primary.dateModified??primary.datePublished;
  for(const d of [last,primary.datePublished]){
   assert.match(d,/^\d{4}-\d{2}-\d{2}$/);
   assert.equal(new Date(d).toISOString().slice(0,10),d);
  }
  assert.ok(last>=primary.datePublished && html.includes('dateTime="'+last+'"'));
  if(!hidden.has(href))assert.ok(xml.includes('<loc>'+href+'</loc><lastmod>'+last+'</lastmod>'));
 }
}
console.log('Checked JSON-LD, share images, dates, breadcrumbs and unique descriptions.');
const progressArticle=blog+'application-time/';
for(const source of [base,blog,faq,base+'getting-started/']){
 assert.ok(graph.get(source).has(progressArticle),'Missing progress link on '+source);
}
for(const path of [faq,base+'getting-started/',progressArticle])assert.ok(files.get(path).html.includes('本站無法即時查件'),path);
assert.equal((files.get(progressArticle).html.match(/複製詢問範本/g)||[]).length,4);
for(const {html} of files.values())assert.doesNotMatch(html,/data-line="progress"|href="[^"]*faq\/#progress"/);
for(const [href,{html}] of files){
 for(const [tag] of html.matchAll(/<img\s[^>]*>/g))assert.match(tag,/\salt="/,href);
 const directives=[...html.matchAll(/<meta name="robots" content="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(directives,[hidden.has(href)?'noindex, follow':'max-image-preview:large'],href);
}

const recruitment=files.get(base).html.split('<main id="primary">')[1].split('</main>')[0];
assert.doesNotMatch(recruitment,/href="[^"]*(?:aml-documents|getting-started\/#prepare)/);
for(const term of ['申辦圖解','沒有統編','本日售完','暫停接單'])assert.ok(recruitment.includes(term),term);
const feedback=recruitment.split('id="feedback"')[1].split("</section>")[0];
const voiceImages=[...feedback.matchAll(/src="([^"]+proof\/[^"]+\.(?:png|webp))"/g)].map(m=>m[1]);
assert.ok(voiceImages.length>=6);
assert.equal(new Set(voiceImages).size,voiceImages.length);
assert.equal((feedback.match(/<blockquote>/g)||[]).length,voiceImages.length);
assert.doesNotMatch(recruitment,/store-review\.jpg/);
assert.ok(feedback.includes("merchant-signup-contact/#refer"));
assert.ok(files.get(base+'getting-started/').html.includes('id="process"'));
{
  const joinPage=files.get(base+'getting-started/').html;
  assert.equal(joinPage.split('class="process-stage"').length-1,4);
  assert.deepEqual([...joinPage.matchAll(/<section id="([^"]+)" class="join-step"[^>]*><h4[^>]*><span>([0-9]+)<\/span>/g)].map(m=>m.slice(1)),
    ['consult','application','contract','prepare','photo-options','payment-setup','invoice-setup','documents'].map((id,i)=>[id,'0'+(i+1)]));
  const preparation=joinPage.split('id="prepare"')[1].split('</section>')[0];
  assert.ok(preparation.includes('店內價目表')&&preparation.includes('專員')&&!preparation.includes('href='));
  assert.equal((joinPage.match(/class="stage-name"><svg/g)||[]).length,4);
  const choice=joinPage.split('id="application"')[1].split('</section>')[0];
  assert.ok(choice.includes(websiteForm)&&choice.includes(signup.line)&&choice.includes('不用重填'));
  const next=joinPage.split('class="next-routes"')[1].split('</section>')[0];
  assert.deepEqual([...next.matchAll(/<a href="([^"]+)"/g)].map(m=>m[1]),['blog/application-time/#stages','frontdesk/','order-management/'].map(path=>prefix+path));
}
assert.equal((recruitment.match(/<b>店家<\/b>/g)||[]).length,3);
assert.equal((recruitment.match(/<b>專員<\/b>/g)||[]).length,3);
assert.equal((recruitment.match(/id="question-\d+"[^>]*>[\s\S]*?<a class="text-link" href=/g)||[]).length,7);
const checklist=files.get(aml).html.split('id="checklist"')[1];
assert.ok(checklist.includes('data-line="documents"') && checklist.indexOf('data-line="documents"')<checklist.indexOf('class="store-types"'));
for (const [path,count] of [[base,7],[faq,39]]) {
 const markup=files.get(path).html;
 const ids=[...markup.matchAll(/id="question-(\d+)"/g)].map(m=>Number(m[1]));
 assert.equal(ids.length,count);
 assert.equal(new Set(ids).size,count);
 if(path===faq){
  for(let n=1;n<=count;n++)assert.ok(ids.includes(n));
  assert.match(markup,/type="search"/);
  for(const [item] of markup.matchAll(/<details[^>]*id="question-\d+"[\s\S]*?<\/details>/g))
   assert.ok(item.includes('href="'+new URL(base).pathname),item);
 }else assert.ok(markup.includes('查看全部問題'));
}
const helpArticle=files.get(blog+'merchant-support/').html;
assert.doesNotMatch(helpArticle,/mail-template|複製整封信/);
assert.ok(helpArticle.includes('一般客服信箱</b><span>'+desk.general));
assert.ok(helpArticle.includes(desk.payment)&&helpArticle.includes(phoneLink(desk.device)));
assert.doesNotMatch(helpArticle.split('<article')[1].split('</article>')[0],/地址|負責人/);
assert.ok(graph.get(blog+'merchant-support/').has(support));
assert.ok(graph.get(faq).has(blog+'merchant-support/'));
assert.ok(files.get(faq).html.includes('backend/#sign-in'));
assert.ok(files.get(back).html.includes('href="https://restaurant.uber.com"'));
const recentList=files.get(blog).html.split('id="latest"')[1].split('</section>')[0];
const issueDates=[...recentList.matchAll(/<a href="([^"]+)" class="post-row"><time dateTime="([^"]+)"/g)].map(([,path,date])=>{
 assert.ok(files.get(origin+path).html.includes('"datePublished":"'+date+'"'));
 return date;
});
assert.ok(issueDates.length>0&&issueDates.every((d,i)=>!i||d<issueDates[i-1]));
for(const anchor of ['featured','latest','service','stores'])assert.ok(files.get(blog).ids.includes(anchor));
for(const slug of ['menu-update','bank-change','store-info','missing-payment','general-email']){
 const href=blog+slug+'/';
 assert.equal(graph.get(blog+'merchant-support/').has(href),slug!=='store-info');
 assert.match(files.get(href).html,/<pre>主旨：/);
}
assert.doesNotMatch(files.get(editing).html,/mail-template|複製整封信/);
assert.ok(!files.get(editing).html.includes(desk.menu));
assert.ok(graph.get(editing).has(blog+'menu-update/'));
{
 const address=blog+'menu-update/';
 for(const id of ['draft','try','verify','menu-email'])assert.ok(files.get(address).ids.includes(id));
 assert.ok(files.get(address).html.includes(desk.menu));
 for(const term of ['平台完整店名','申請時的電話','申請時的 Email','蜂蜜檸檬','紅茶 +10 元','豆干小菜 +10 元','海帶 +20 元','加辣 +0 元']){
  assert.ok(files.get(address).html.includes(term),term);
 }
}
for(const term of ['主旨：修改銀行帳號','國際匯款代碼','末兩碼','新銀行帳戶存摺封面','平台註冊的商家電話','方便聯繫時間'])assert.ok(files.get(blog+'bank-change/').html.includes(term));

const contactPage=blog+'merchant-signup-contact/';
const branchPage=blog+'new-branch/';
for(const from of [base,faq,blog,contactPage,base+'getting-started/'])assert.ok(graph.get(from).has(branchPage),'Missing branch link on '+from);
for(const id of ['branch','refer'])assert.ok(files.get(contactPage).ids.includes(id));
for(const dest of [blog+'application-time/',contactPage,phoneLink(signup.phone)])assert.ok(graph.get(branchPage).has(dest),dest);
const transfer=files.get(blog+'store-takeover/').html;
const takeoverBody=transfer.split('<article')[1].split('</article>')[0];
assert.match(takeoverBody,/麥當當/);
assert.match(takeoverBody,/burger-handover\.webp/);
assert.match(takeoverBody,/阿禾食堂/);
assert.match(takeoverBody,/門牌還是 28 號/);
assert.doesNotMatch(takeoverBody,/同樣賣漢堡|阿禾手作漢堡|同樣是漢堡店/);
assert.match(takeoverBody,/<details[^>]+id="payment"/);
assert.doesNotMatch(transfer,/阿禾滷肉飯|滷肉飯店/);
assert.doesNotMatch(takeoverBody,/平板|設備|沿用|麥當勞|當月|一定能重簽/);
for(const anchor of ['reapply','confirm','owner','payment'])assert.ok(transfer.includes('id="'+anchor+'"'));
assert.doesNotMatch(transfer,/30,000|12,000 元|18,000 元|雙週拆帳/);
for(const tool of ['tools/','watermark-tool/','file-converter/']){
 const main=files.get(base+tool).html.split('<main')[1].split('</main>')[0];
 for(const peer of ['tools/','watermark-tool/','file-converter/'])if(peer!==tool)assert.ok(main.includes('href="'+new URL(base+peer).pathname+'"'),tool+' to '+peer);
}
const merger=files.get(blog+'bank-merger-2027/').html;
for(const notice of bankNotices)assert.ok(merger.includes('href="'+notice+'" target="_blank" rel="noopener noreferrer"'));
const tracePage=blog+'missing-payment/';
for(const path of ['new-store','existing','pin','mobile','chat','email','device'])assert.ok(files.get(blog+'merchant-support/').ids.includes(path));
for(const path of ['missing','sent','returned','draft'])assert.ok(files.get(tracePage).ids.includes(path));
for(const href of [base,contactPage,blog+'merchant-support/',base+'getting-started/']){
 assert.ok(graph.get(href).has(phoneLink(signup.phone)));
 assert.ok(graph.get(href).has(contactPage));
}
for(const href of [tracePage,blog+'general-email/',blog+'menu-update/',blog+'bank-change/',blog+'store-info/']){
 const body=files.get(href).html.split('</noscript>').at(-1);
 assert.ok(!body.includes(phoneLink(signup.phone)),href);
 assert.ok(body.includes('聯絡商家客服'),href);
}

// 文件上傳可請專員協助或自行操作，申辦文案不指定或禁止透過 LINE 傳文件。
for (const [href,{html}] of files) {
 const copy=html.replace(/<[^>]+>/g,'');
 assert.doesNotMatch(copy,/(?:請勿|不要|不用|免附|不需要|請透過|請用)(?:將|傳|透過|附上)?[^。！？]{0,23}(?:證件|存摺|銀行資料|個資)[^。！？]{0,12}LINE|(?:請勿透過|請透過|請用)申辦 LINE[^。！？]{0,30}(?:文件|銀行資料|證件)/i,href);
}
assert.ok(files.get(contactPage).html.includes('圖文教學自行上傳'));

// Every menu lesson keeps its standalone URL, original anchor and directory path.
const standalone=urls.filter(href=>href.startsWith(editing)&&href!==editing);
assert.equal(standalone.length,15);
for(const href of standalone){
 const slug=href.slice(editing.length,-1);
 assert.ok(graph.get(hub).has(href)&&graph.get(editing).has(href),href);
 const page=files.get(href).html;
 assert.ok(page.includes('menu-editing/#'+slug+'"')&&page.includes('guides/#menu-lessons'),slug);
 assert.ok(page.includes('class="story-entry"')&&page.includes('class="walk-entry"'),slug);
 const related=page.split('class="topic-next"')[1].split('</nav>')[0];
 assert.equal(standalone.filter(other=>other!==href&&related.includes(new URL(other).pathname+'"')).length,2);
}

for(const {html} of files.values())assert.doesNotMatch(html,/copy-lesson|複製連結|複製網址/);
for(const path of standalone){
 const doc=files.get(path).html;
 assert.ok((doc.match(/class="walk-step"/g)||[]).length>=3,path);
 assert.ok((doc.match(/location-map walk-map/g)||[]).length>=2,path);
 assert.ok(doc.includes('walk-result')&&doc.includes('walk-fix'),path);
}
assert.ok(files.get(editing+'prices/').html.includes('/maps/edit.svg'));

const branchHtml=files.get(branchPage).html;
for(const term of ['接單帳號','複製原店菜單','至少預留一週','暫時下線','返還適用的借用設備'])assert.ok(branchHtml.includes(term),term);
const referHtml=files.get(contactPage).html.split('id="refer"')[1].split('</article>')[0];
for(const term of ['1,000 元','推薦店名','負責人','雲端廚房','次月審核','貨款'])assert.ok(referHtml.includes(term),term);
assert.doesNotMatch(referHtml.replace(/<[^>]+>/g,''),/github\.io|https?:\/\//);

const branchSteps=branchHtml.split('id="owner"')[1].split('id="menu-differences"')[0];
assert.deepEqual([...branchSteps.split('class="apply-options"')[1].split('</div></div>')[0].matchAll(/<a [^>]*href="([^"]+)"/g)].map(m=>m[1]),[websiteForm,signup.line]);
const infoPage=blog+'store-info/';
for(const from of [branchPage,infoPage])assert.ok(files.get(from).html.includes('merchant-signup-contact/#relocation'));
assert.ok(files.get(contactPage).ids.includes('relocation'));
assert.ok(!graph.get(branchPage).has(infoPage));
for(const term of ['部分連鎖品牌','無法由業務','最終以公司審核結果為準'])assert.ok(referHtml.includes(term),term);
for(const {html} of files.values())assert.doesNotMatch(html,/原地址、新地址|變更營業地址|地址修改範本|改店名教學|更改店名教學/);

const referralPage=blog+'merchant-referral-bonus/';
for(const from of [faq,blog,contactPage,branchPage,base+'getting-started/'])assert.ok(graph.get(from).has(referralPage),from);
assert.ok(files.get(base+'getting-started/').html.includes('朋友介紹我申請，要先告訴專員嗎？'));
assert.ok(files.get(base+'getting-started/').html.includes('merchant-signup-contact/#refer'));
for(const id of ['eligibility','register','payout'])assert.ok(files.get(referralPage).ids.includes(id));
const converterPage=base+'file-converter/';
const converterHtml=files.get(converterPage).html;
for(const label of ['常用檔案互轉器','JPG','PNG','WebP','PDF',"connect-src 'none'","worker-src 'self'",'multiple=""'])assert.ok(converterHtml.includes(label),label);
for(const from of [base,base+'tools/',base+'guides/'])assert.ok(graph.get(from).has(converterPage));
const version=JSON.parse(await readFile('package.json','utf8')).dependencies['pdfjs-dist'];
for(const file of ['pdf','pdf.worker','cmaps','standard_fonts','wasm'])assert.ok((await stat('assets/js/pdf-'+version+'/'+file+'.js')).size>0);

// Photo presets preserve the existing tools URL and work entirely on-device.
const photoTool=files.get(base+'tools/').html;
for(const label of ['餐點照片尺寸調整','550 × 440','2880 × 2304','自動裁切（5:4）','不裁切（保留原比例）','1.9 MB',"connect-src 'none'",'multiple=""','photo-resizer.css']){
 assert.ok(photoTool.includes(label),label);
}

const {transform:transformPhoto}=await import('esbuild');
const {code:photoCode}=await transformPhoto(await readFile('src/pages/photo-resizer-engine.ts','utf8'),{loader:'ts',format:'esm'});
const {geometry:photoGeometry,photoNotes:photoWarnings,defaultPosition:photoCenter}=await import('data:text/javascript;base64,'+Buffer.from(photoCode).toString('base64'));
const cropMeal=photoGeometry(1200,700,'meal','crop',{},photoCenter);
assert.deepEqual([cropMeal.width,cropMeal.height],[550,440]);
assert.equal(cropMeal.sw/cropMeal.sh,5/4);
const keepMeal=photoGeometry(1200,700,'meal','fit',{},photoCenter);
assert.deepEqual([keepMeal.sx,keepMeal.sy,keepMeal.sw,keepMeal.sh,keepMeal.width,keepMeal.height],[0,0,1200,700,550,440]);
const cropCover=photoGeometry(4000,3000,'cover','crop',{},photoCenter);
assert.deepEqual([cropCover.width,cropCover.height],[2880,2304]);
const smallCover=photoGeometry(1000,800,'cover','crop',{},photoCenter);
assert.deepEqual([smallCover.width,smallCover.height],[2880,2304]);
assert.ok(photoWarnings(smallCover,'cover').length);
assert.ok(photoWarnings(keepMeal,'meal').some(note=>note.includes('補白')));
assert.deepEqual([keepMeal.dw,keepMeal.dh],[550,321]);
assert.equal(photoGeometry(1200,700,'meal','crop',{},{x:0,y:50,zoom:1}).sx,0);
for(const [preset,w,h] of [['meal',550,440],['cover',2880,2304]]){
 for(const [x,y] of [[w,h-1],[w-1,h],[400,800],[4000,3000],[w,h]]){
  for(const mode of ['crop','fit']){
   const g=photoGeometry(x,y,preset,mode,{},photoCenter);
   assert.deepEqual([g.width,g.height],[w,h]);
   assert.ok(g.dx>=0&&g.dy>=0&&g.dx+g.dw<=w&&g.dy+g.dh<=h);
   if(mode==='fit')assert.deepEqual([g.sw,g.sh],[x,y]);
   else assert.deepEqual([g.dw,g.dh],[w,h]);
  }
 }
}
for(const [by,value,w,h] of [['width',900,900,600],['height',300,450,300],['percent',150,1800,1200],['longest',600,600,400]]){
 const g=photoGeometry(1200,800,'custom','fit',{locked:true,by,value},photoCenter);
 assert.deepEqual([g.width,g.height],[w,h]);
}
for(const mode of ['crop','fit']){
 const g=photoGeometry(1200,800,'custom',mode,{locked:false,width:701,height:403},photoCenter);
 assert.deepEqual([g.width,g.height],[701,403]);
}
assert.throws(()=>photoGeometry(100,100,'custom','fit',{locked:false,width:6000,height:6000},photoCenter));
console.log('Verified exact preset pixels, padded fit, custom width, height, zoom and crop.');
