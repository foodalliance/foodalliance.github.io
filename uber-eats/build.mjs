import qrcode from 'qrcode-generator';
import {build} from 'esbuild';
import {mkdir,readFile,writeFile,copyFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {dirname,join} from 'node:path';

process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const require = createRequire(import.meta.url);
process.env.NODE_ENV='production';
const common={bundle:true,write:false,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'}};
const [nodeRender,browser]=await Promise.all([
 build({...common,entryPoints:['src/render.tsx'],platform:'node',format:'cjs',external:['react','react-dom/server']}),
 build({...common,entryPoints:['src/client.tsx'],target:'es2020',platform:'browser',format:'iife',minify:true,legalComments:'none',charset:'utf8'})
]);
const mod={exports:{}};
new Function('module','exports','require',nodeRender.outputFiles[0].text)(mod,mod.exports,require);
const {render,brand,signup,ORIGIN,BASE,OPERATOR,pages,pageKeys,articles,url,image}=mod.exports;
// Build the QR code locally from the same URL as every signup button.
if(!/^https:\/\/(lin\.ee|line\.me)\//.test(signup.line))throw Error('Invalid LINE link');
const qr=qrcode(0,'M');
qr.addData(signup.line);
qr.make();
const qrFile=join('assets/images',signup.qr);
await mkdir(dirname(qrFile),{recursive:true});
await writeFile(qrFile,qr.createSvgTag({cellSize:1,margin:4,scalable:true}));
const cssFiles=['globals','merchant','guide','pages','tutorials'].map(name=>'assets/css/'+name+'.css');
const fingerprint=buf=>createHash('sha256').update(buf).digest('hex').slice(0,10);
const js=browser.outputFiles[0].contents;
await mkdir('assets/js',{recursive:true});
await writeFile('assets/js/site.js',js);

const notices=await Promise.all(['react','react-dom','lucide-react','scheduler'].map(async pkg=>{
 const loc=require.resolve(pkg+'/package.json');
 return pkg+'\n'+(await readFile(join(dirname(loc),'LICENSE'),'utf8')).trim();
}));
// Keep the PDF reader, decoder and CJK font maps on this origin. Load only on demand.
const pdfRoot='node_modules/pdfjs-dist';
const pdfOut='assets/js/pdf-'+JSON.parse(await readFile(pdfRoot+'/package.json','utf8')).version;
await mkdir(pdfOut,{recursive:true});
for(const name of ['pdf','pdf.worker'])await copyFile(pdfRoot+'/legacy/build/'+name+'.min.mjs',pdfOut+'/'+name+'.js');
for(const pkg of ['fflate','pdfjs-dist'])notices.push(pkg+'\n'+await readFile('node_modules/'+pkg+'/LICENSE','utf8'));
for(const dir of ['cmaps','standard_fonts','wasm']){
 const files={};
 for(const file of (await readdir(pdfRoot+'/'+dir)).sort()){
  const path=pdfRoot+'/'+dir+'/'+file;
  if(file.startsWith('LICENSE'))notices.push(dir+'/'+file+'\n'+await readFile(path,'utf8'));
  else if(/\.(bcmap|pfb|ttf|wasm)$/.test(file)&&!file.includes('quickjs'))files[file]=(await readFile(path)).toString('base64');
 }
 await writeFile(pdfOut+'/'+dir+'.js','export default '+JSON.stringify(files)+';');
}
await writeFile('THIRD-PARTY-NOTICES.txt',notices.join('\n\n')+'\n');
const stylesheet=async f=>'<link rel="stylesheet" href="'+BASE+f+'?v='+fingerprint(await readFile(f))+'">';
const styles=(await Promise.all(cssFiles.map(stylesheet))).join('\n');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const siteMap=[];
// On the preview site, exclude only the privacy and site information pages.
// Keep links and the pages themselves working, including on direct visits.
const previewOnly=new Set(['about','privacy']);
const excludeFromSearch=key=>ORIGIN==='https://foodalliance.github.io' && BASE==='/uber-eats/' && previewOnly.has(key);
const home=ORIGIN+url('home');
const publisher={'@type':'Organization','@id':home+'#publisher',name:OPERATOR,url:ORIGIN+url('about')};
const site={'@type':'WebSite','@id':home+'#website',name:brand.name,url:home,inLanguage:'zh-Hant-TW',publisher:{'@id':publisher['@id']}};
function metadata(key,href,post,data,topic){
 const cover=ORIGIN+image(data.cover||brand.defaultCover);
 const section=post?.section ?? (['aml','bankSetup','invoiceSetup'].includes(key)?'join':['frontdesk','operations','backend','twoStep','editing','watermark','converter','tools'].includes(key)?'guides':null);
 const path=['home',...(section?[section]:[]),key];
 if(topic)path.push(key);
 const updated=mod.exports.updatedDates[key];
 const type=post?'Article':key==='about'?'AboutPage':['guides','blog'].includes(key)?'CollectionPage':'WebPage';
 const primary={'@type':type,'@id':href+'#'+(post?'article':'page'),name:data.title,url:href,
   description:data.description,inLanguage:'zh-Hant-TW',isPartOf:{'@id':site['@id']},publisher,image:[cover],
   ...(post?{headline:post.headline,articleSection:post.category,datePublished:post.published,
     ...(updated?{dateModified:updated}:{}),mainEntityOfPage:href,author:publisher}:{})};
 const graph=[primary];
 if(key!=='home'){
   const crumbs={'@type':'BreadcrumbList','@id':href+'#breadcrumbs',itemListElement:path.map((k,i)=>({
     '@type':'ListItem',position:i+1,name:i===path.length-1?data.label:pages[k].label,item:i===path.length-1?href:ORIGIN+url(k)}))};
   if(post?.section==='blog'){
    const trail=crumbs.itemListElement;
    trail.splice(2,0,{'@type':'ListItem',position:3,name:post.category,item:ORIGIN+url('blog',post.topic)});
    trail[3].position=4;
   }
   graph.push(crumbs);
   if(!post)primary.breadcrumb={'@id':crumbs['@id']};
 }
 graph.push(site);
 return [
   '<meta property="og:site_name" content="'+site.name+'">',
   excludeFromSearch(key)?'<meta name="robots" content="noindex, follow">':'<meta name="robots" content="max-image-preview:large">',
   '<meta property="og:type" content="'+(post?'article':'website')+'">',
   ...(post?[
    '<meta property="article:published_time" content="'+post.published+'">',
    ...(updated?['<meta property="article:modified_time" content="'+updated+'">']:[]),
    '<meta property="article:section" content="'+escape(post.category)+'">',
    '<meta property="og:image:width" content="'+post.width+'">',
    '<meta property="og:image:height" content="'+post.height+'">'
   ]:[]),
   '<meta property="og:image:alt" content="'+escape(post?.headline??data.label)+'">',
   '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')+'</script>'
 ];
}
if(new Set(pageKeys.map(k=>pages[k].slug)).size!==pageKeys.length)throw Error('Duplicate route');
const routes=pageKeys.map(page=>({page})).concat(mod.exports.menuTopics.map(topic=>({page:'editing',topic})));
const standalonePages=new Map([
 ['faq',['faq','faq-search']],
 ['join',['guide','shop-examples']],
 ['applicationTime',['progress','stages']],
 ['newBranch',['branch','menu-differences']],
 ['signupContact',['contact','examples']],
 ['operations',['operations','holiday',['operations.js']]],
 ['editing',['manual','hours']]
]);
for(const {page,topic} of routes){
 const data=topic?{...pages.editing,...topic}:pages[page], href=ORIGIN+url(page)+(topic?topic.id+'/':''), post=articles[page];
 // These GitHub preview pages use standalone HTML instead of React.
 // Keep their markup and refresh only their local asset fingerprints.
 // The approved GitHub homepage is maintained directly, with its own navigation and dialogs.
 if(page==='home' && ORIGIN==='https://foodalliance.github.io' && BASE==='/uber-eats/'){
   const entry=await readFile('index.html','utf8');
   if(!entry.includes('id="application-title"') || !entry.includes('assets/merchant-home/page.js')) throw Error('Missing standalone GitHub homepage');
   siteMap.push('  <url><loc>'+href+'</loc></url>');
   continue;
 }
 const standalonePage=topic?undefined:standalonePages.get(page);
 if(standalonePage && ORIGIN==='https://foodalliance.github.io' && BASE==='/uber-eats/'){
   const file=join(data.slug,'index.html');
   let standalone=await readFile(file,'utf8');
   const [assetStem,marker,assetFiles=[assetStem+'.css',assetStem+'.js']]=standalonePage;
   if(!standalone.includes('id="'+marker+'"'))throw Error('Check standalone markup: '+file);
   for(const asset of assetFiles){
     const prefix='./'+asset+'?v=';
     const start=standalone.indexOf(prefix);
     const end=standalone.indexOf('"',start);
     if(start<0||end<0)throw Error('Check standalone asset: '+asset);
     const version=fingerprint(await readFile(join(data.slug,asset)));
     standalone=standalone.slice(0,start)+prefix+version+standalone.slice(end);
   }
   const modified=standalone.match(/<meta property="article:modified_time" content="([0-9]{4}-[0-9]{2}-[0-9]{2})">/)?.[1];
   if(post && !modified)throw Error('Missing modification date: '+file);
   await writeFile(file,standalone);
   siteMap.push('  <url><loc>'+href+'</loc>'+(modified?'<lastmod>'+modified+'</lastmod>':'')+'</url>');
   continue;
 }
 const markup=render(page,topic?.id);
 const preloads=markup.match(/^(?:<link [^>]+\/>)+/)?.[0]||'';
 const title=escape(data.title), description=escape(data.description);
 const head=[
   '<!doctype html>', '<html lang="zh-Hant-TW">', '<head>',
   '<meta charset="utf-8">',
   ...(page==='tools'?[`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'none'; connect-src 'none'; form-action 'none'; script-src 'self'; img-src 'self' blob: data:; style-src 'self' 'unsafe-inline'; font-src 'self'">`]:[]),
   ...(page==='converter'?[`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'none'; connect-src 'none'; form-action 'none'; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self'; img-src 'self' blob: data:; style-src 'self' 'unsafe-inline'; font-src 'self' blob: data:">`]:[]),
   ...(page==='aml'||page==='watermark'?[`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'none'; connect-src 'none'; form-action 'none'; script-src 'self'; img-src 'self' blob: data:; style-src 'self' 'unsafe-inline'; font-src 'self'">`]:[]),
   // Fit the two-column menu handbook on phones and leave pinch zoom unrestricted.
   page==="editing"&&!topic?'<meta name="viewport" content="width=980,user-scalable=yes">':'<meta name="viewport" content="width=device-width,initial-scale=1">',
   '<meta name="format-detection" content="telephone=no">',
   '<meta name="theme-color" content="'+escape(brand.theme)+'">',
   '<meta name="referrer" content="strict-origin-when-cross-origin">',
   '<title>'+title+'</title>',
   '<meta name="description" content="'+description+'">',
   '<link rel="canonical" href="'+href+'">',
   '<link rel="icon" href="'+BASE+escape(brand.icon)+'">',
   '<meta property="og:locale" content="zh_TW">',
   '<meta property="og:title" content="'+title+'">',
   '<meta property="og:description" content="'+description+'">',
   '<meta property="og:url" content="'+href+'">',
   '<meta property="og:image" content="'+ORIGIN+image(data.cover||brand.defaultCover)+'">',
   ...metadata(page,href,post,data,topic),
   '<meta name="twitter:card" content="summary_large_image">',
   preloads,styles,
   await stylesheet('assets/css/navigation.css'),
   await stylesheet('assets/css/site-about.css'),
   ...(page==='guides'?[await stylesheet('assets/css/guide-index.css')]:[]),
   ...(page==='aml'||page==='watermark'?[await stylesheet('assets/css/aml-documents.css')]:[]),
   ...(page==='watermark'?[await stylesheet('assets/css/watermark.css')]:[]),
   ...(page==='converter'?[await stylesheet('assets/css/converter.css')]:[]),
   ...(page==='tools'?[await stylesheet('assets/css/photo-resizer.css')]:[]),
   ...(page==='editing'?[await stylesheet('assets/css/menu-editing.css')]:[]),
   ...(page==='privacy'?[await stylesheet('assets/css/privacy-policy.css')]:[]),
   ...(post||page==='faq'?[await stylesheet('assets/css/articles.css')]:[]),
   ...(page==='guides'||page==='blog'||post?.section==='blog'?[await stylesheet('assets/css/directory.css')]:[]),
   ...(['bankMerger','bankChange','paymentTrace'].includes(page)?[await stylesheet('assets/css/banking.css')]:[]),
   ...(page==='paymentTrace'?[await stylesheet('assets/css/payment-mobile.css')]:[]),
   ...(['bankSetup','invoiceSetup'].includes(page)?[await stylesheet('assets/css/bank-setup.css')]:[]),
   ...(page==='invoiceSetup'?[await stylesheet('assets/css/invoice-setup.css')]:[]),
   ...(page==='twoStep'?[await stylesheet('assets/css/two-step.css')]:[]),
   ...(page==='photos'?[await stylesheet('assets/css/food-photos.css')]:[]),
   ...(['menu','breakfast'].includes(page)?[await stylesheet('assets/css/menu-guide.css')]:[]),
   ...(['menu','combo','teaOptions','luwei','hotpot'].includes(page)?[await stylesheet('assets/css/menu-options.css')]:[]),
   ...(['luwei','hotpot'].includes(page)?[await stylesheet('assets/css/bowl-guide.css')]:[]),
   ...(page==='lunchRush'?[await stylesheet('assets/css/lunch-rush.css')]:[]),
   ...(page==='join'?[await stylesheet('assets/css/join-mobile.css')]:[]),
   ...(page==='home'?[await stylesheet('assets/css/home.css')]:[]),
   ...(['bankSetup','invoiceSetup','aml'].includes(page)?[await stylesheet('assets/css/setup-guide.css')]:[]),
   '<script defer src="'+BASE+'assets/js/site.js?v='+fingerprint(js)+'"></script>',
   '</head>','<body>'].join('\n');
 const dir=data.slug||'.';
 await mkdir(dir,{recursive:true});
 const html=head+'\n<div id="root" data-page="'+page+'"'+(topic?' data-topic="'+topic.id+'"':'')+'>'+markup.slice(preloads.length)+'</div>\n</body>\n</html>\n';
 await writeFile(join(dir,'index.html'),html);
 const last=mod.exports.updatedDates[page]??post?.published;
 if(!excludeFromSearch(page))siteMap.push('  <url><loc>'+href+'</loc>'+(last?'<lastmod>'+last+'</lastmod>':'')+'</url>');
 console.log("Built "+href);
}
// GitHub Pages only. The same path on WordPress serves a separate logo tool.
if(ORIGIN==='https://foodalliance.github.io' && BASE==='/uber-eats/'){
 const target=url('watermark');
 if(target!==BASE+'watermark-tool/')throw Error('Check the legacy watermark destination');
 await mkdir('watermark',{recursive:true});
 await writeFile('watermark/index.html',`<!doctype html>
<html lang="zh-Hant-TW">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,follow">
<meta name="referrer" content="no-referrer">
<link rel="canonical" href="${ORIGIN+target}">
<meta http-equiv="refresh" content="0;url=${target}">
<title>文件浮水印工具已搬移</title>
</head>
<body><p>頁面已搬移，請前往<a href="${target}">文件浮水印工具</a>。</p></body>
</html>
`);
}
const xml=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',...siteMap,'</urlset>',''];
await writeFile('sitemap.xml',xml.join('\n'));
