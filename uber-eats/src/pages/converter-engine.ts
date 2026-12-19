import {zipSync} from 'fflate';
import {BASE} from '../site';
import {makePDF,readPhoto} from './aml-documents/image-export';
import {dependencies} from '../../package.json';

export const formats=['JPG','PNG','WebP','PDF'] as const;
export type Format=typeof formats[number];
export type Output={name:string;blob:Blob};
const root=BASE+'assets/js/pdf-'+dependencies['pdfjs-dist']+'/';
const tables={cMapUrl:'cmaps',standardFontDataUrl:'standard_fonts',wasmUrl:'wasm'};
class LocalData {
 async fetch({kind,filename}:{kind:keyof typeof tables;filename:string}){
  if(!Object.hasOwn(tables,kind))throw Error('Unknown table');
  const data=(await import(root+tables[kind]+'.js')).default;
  if(!Object.hasOwn(data,filename))throw Error('Unsupported PDF resource');
  return Uint8Array.from(atob(data[filename]),c=>c.charCodeAt(0));
 }
}

export async function convert(files:File[],format:Format,quality:number,progress:(s:string)=>void,signal:AbortSignal){
 const pages:Parameters<typeof makePDF>[0]=[];
 const outputs:Output[]=[];
 const type=format==='PDF'||format==='JPG'?'image/jpeg':'image/'+format.toLowerCase();
 const canvas=document.createElement('canvas');
 let count=0,bytes=0;
 function size(w:number,h:number){
  signal.throwIfAborted();
  if(++count>40)throw Error('一次最多處理 40 頁，請分批轉檔。');
  const scale=Math.min(1,4096/Math.max(w,h),Math.sqrt(12000000/(w*h)));
  canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
  const ctx=canvas.getContext('2d');
  if(!ctx)throw Error('記憶體不足，請減少檔案數量。');
  if(type==='image/jpeg'){ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height)}
  return ctx;
 }
 async function save(name:string){
  const data=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?.type===type?resolve(b):reject(Error('此裝置無法輸出 '+format+'，請改選其他格式。')),type,quality/100));
  bytes+=data.size;
  if(bytes>100000000)throw Error('輸出超過 100 MB，請降低品質或分批處理。');
  if(format==='PDF')pages.push({width:canvas.width,height:canvas.height,data});
  else outputs.push({name:String(count).padStart(2,'0')+'-'+name+'.'+format.toLowerCase(),blob:data});
  canvas.width=canvas.height=1;
 }
 try{
  for(const [i,file] of files.entries()){
   const name=file.name.replace(/\.[^.]*$/,'').replace(/[^\p{L}\p{N}_ -]/gu,'_').slice(0,72)||'file';
   const label='第 '+(i+1)+' / '+files.length+' 份';
   progress('正在轉換'+label);
   const header=await file.slice(0,1024).text();
   if(!header.includes('%PDF-')){
    let img;
    try{img=await readPhoto(file)}catch{throw Error(label+'無法讀取，請確認是完整的 JPG、PNG、WebP 或 PDF。')}
    size(img.naturalWidth,img.naturalHeight).drawImage(img,0,0,canvas.width,canvas.height);
    await save(name);continue;
   }
   const pdf=await import(root+'pdf.js').catch(()=>{throw Error('無法載入 PDF 工具，請檢查網路並改用新版瀏覽器。')});
   pdf.GlobalWorkerOptions.workerSrc=root+'pdf.worker.js';
   const task=pdf.getDocument({data:new Uint8Array(await file.arrayBuffer()),BinaryDataFactory:LocalData,useWorkerFetch:false,isEvalSupported:false,stopAtErrors:true,enableXfa:false});
   const cancel=()=>void task.destroy();
   signal.addEventListener('abort',cancel,{once:true});
   try{
    const doc=await task.promise;
    if(count+doc.numPages>40)throw Error('一次最多處理 40 頁，請分批轉檔。');
    for(let n=1;n<=doc.numPages;n++){
     progress(label+' · 第 '+n+' / '+doc.numPages+' 頁');
     const page=await doc.getPage(n);
     const box=page.getViewport({scale:1});
     size(box.width*2,box.height*2);
     await page.render({canvas,viewport:page.getViewport({scale:Math.min(canvas.width/box.width,canvas.height/box.height)}),background:'white'}).promise;
     await save(name+'-p'+n);
     page.cleanup();
    }
   }catch(e){
    if(e instanceof Error&&e.name==='PasswordException')throw Error(label+'有密碼保護，請改選未加密的 PDF。');
    if(e instanceof Error&&/^(一次最多|輸出超過|此裝置|記憶體)/.test(e.message))throw e;
    throw Error(label+'的 PDF 無法讀取，請確認內容完整，或重新另存 PDF 後再試。');
   }finally{signal.removeEventListener('abort',cancel);await task.destroy()}
  }
  signal.throwIfAborted();
  if(format==='PDF')outputs.push({name:'merged-'+count+'p.pdf',blob:makePDF(pages)});
  return {outputs,count};
 }finally{canvas.width=canvas.height=1}
}
export async function archive(outputs:Output[]){
 const entries:Record<string,Uint8Array>={};
 for(const item of outputs)entries[item.name]=new Uint8Array(await item.blob.arrayBuffer());
 return new Blob([new Uint8Array(zipSync(entries,{level:0}))],{type:'application/zip'});
}
