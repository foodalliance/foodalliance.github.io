import {useEffect, useRef, useState, type PointerEvent} from 'react';
import {ArrowLeft,ArrowRight,Download,FileImage,FileText,ImagePlus,LockKeyhole,RotateCcw,Trash2} from 'lucide-react';
import {defaults,firstText,officialText,paint,prepareFile,readPhoto,maxPages,type Sheet,type Mark} from './image-export';

const ranges=[
 {key:'size',title:'字體大小',min:1.6,max:6,step:.2,unit:'%'},
 {key:'alpha',title:'不透明度',min:20,max:100,step:1,unit:'%'},
 {key:'angle',title:'傾斜角度',min:-60,max:60,step:1,unit:'°'},
 {key:'x',title:'左右位置',min:0,max:100,step:1,unit:'%'},
 {key:'y',title:'上下位置',min:0,max:100,step:1,unit:'%'}
] as const;

const messageOf=(reason:unknown)=>reason instanceof Error?reason.message:'無法處理這張照片，請換一個檔案。';

export function Watermark({standalone=false}:{standalone?:boolean}){
 const Heading=standalone?'h2':'h3';
 const [sheets,setSheets]=useState<Sheet[]>([]);
 const [index,setIndex]=useState(0);
 const [sample,setSample]=useState(defaults);
 const [text,setText]=useState(firstText);
 const [error,setError]=useState('');
 const [busy,setBusy]=useState('');
 const [preview,setPreview]=useState<{file:File;img:HTMLImageElement}|null>(null);
 const [result,setResult]=useState<{name:string;href:string;size:number}|null>(null);
 const input=useRef<HTMLInputElement>(null);
 const canvas=useRef<HTMLCanvasElement>(null);
 const pending=useRef<AbortController|null>(null);
 const current=sheets[index],file=current?.file;
 const mark=current?.mark||sample;
 const ready=!!file&&preview?.file===file;
 const enabled=ready&&!busy&&!!text.trim();
 const clearResult=()=>{setResult(null);setError('')};

 useEffect(()=>{
  if(!file){setPreview(null);return}
  let active=true;
  setPreview(null);
  readPhoto(file).then(img=>{if(active)setPreview({file,img})}).catch(e=>{if(active)setError(messageOf(e))});
  return ()=>{active=false}
 },[file]);
 useEffect(()=>{
  const c=canvas.current;
  if(!c)return;
  if(file&&!ready){c.width=c.height=1;return}
  try{paint(c,preview&&ready?preview.img:null,mark,text.trim(),1200)}
  catch(e){setError(messageOf(e))}
 },[preview,ready,file,mark,text]);
 useEffect(()=>()=>{if(result)URL.revokeObjectURL(result.href)},[result]);
 useEffect(()=>{
  // Don't restore sensitive previews from the browser back/forward cache.
  const discard=()=>{
   pending.current?.abort();
   if(canvas.current)canvas.current.width=canvas.current.height=1;
   setIndex(0);setSheets([]);setPreview(null);setResult(null);
   setBusy('');setText(firstText);setSample({...defaults});setError('');
  };
  window.addEventListener('pagehide',discard);
  return ()=>{pending.current?.abort();window.removeEventListener('pagehide',discard)}
 },[]);

 function update(delta:Partial<Mark>){
  if(busy)return;
  clearResult();
  if(!file)setSample({...mark,...delta});
  else setSheets(list=>list.map((s,i)=>i===index?{...s,mark:{...s.mark,...delta}}:s));
 }
 function position(e:PointerEvent<HTMLCanvasElement>){
  if(busy||!e.isPrimary)return;
  if(e.type==='pointerdown')e.currentTarget.setPointerCapture(e.pointerId);
  else if(!e.currentTarget.hasPointerCapture(e.pointerId))return;
  const rect=e.currentTarget.getBoundingClientRect();
  const percentage=(n:number)=>Math.max(0,Math.min(100,Math.round(n*100)));
  update({x:percentage((e.clientX-rect.left)/rect.width),y:percentage((e.clientY-rect.top)/rect.height)});
 }
 async function add(files:File[]){
  if(busy||!files.length)return;
  clearResult();
  if(sheets.length+files.length>maxPages){setError('每次最多處理 '+maxPages+' 張照片，請只選同一文件的各頁。');return}
  const controller=new AbortController();pending.current=controller;
  setBusy('正在裝置上讀取照片…');
  try{
   for(const f of files){
    controller.signal.throwIfAborted();
    const test=await readPhoto(f);test.removeAttribute('src');
   }
   if(!controller.signal.aborted){
    setIndex(sheets.length);
    setSheets([...sheets,...files.map(f=>({file:f,mark:{...sample}}))])
   }
  }catch(e){if(!controller.signal.aborted)setError(messageOf(e))}
  finally{if(!controller.signal.aborted)setBusy('')}
 }
 function remove(all=false){
  pending.current?.abort();setBusy('');
  clearResult();
  const list=all?[]:sheets.filter((_,i)=>i!==index);
  setSheets(list);setIndex(Math.max(0,Math.min(index,list.length-1)));
  if(!list.length){setPreview(null);setText(firstText);setSample(defaults)}
 }
 function select(i:number){clearResult();setIndex(i)}
 function move(delta:number){
  const next=index+delta;
  if(next<0||next>=sheets.length)return;
  const list=[...sheets];
  [list[index],list[next]]=[list[next],list[index]];
  setSheets(list);select(next);
 }
 async function download(pdf:boolean){
  if(!enabled)return;
  clearResult();
  const controller=new AbortController();pending.current=controller;
  setBusy('正在裝置上製作檔案…');
  try{
   const blob=await prepareFile(pdf?sheets:[current],text,pdf,controller.signal);
   if(controller.signal.aborted)return;
   const href=URL.createObjectURL(blob);
   const name=pdf?'merchant-document.pdf':'merchant-document-'+(index+1)+'.jpg';
   setResult({name,href,size:blob.size});
   const a=document.createElement('a');
   a.href=href;a.download=name;document.body.appendChild(a);a.click();a.remove()
  }catch(e){if(!controller.signal.aborted)setError(messageOf(e))}
  finally{if(!controller.signal.aborted)setBusy('')}
 }
 return <div className="wm-panel">
   <div className="wm-heading">
    <Heading><LockKeyhole size={19}/>{standalone?'選擇照片，加上用途文字':'照片加註工具'}</Heading>
    <span>只在本機處理</span>
   </div>
   <div className="wm-input">
    <input ref={input} hidden type="file" accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" multiple aria-label="選擇要加註的照片" onChange={e=>{
      const files=Array.from(e.currentTarget.files||[]);e.currentTarget.value='';void add(files)
    }}/>
    <button className="wm-pick" type="button" disabled={!!busy||sheets.length===maxPages} onClick={()=>input.current?.click()}>
     <ImagePlus size={20}/>{file?'再加照片':'選擇照片'}
    </button>
    {file&&<button type="button" className="wm-reset" onClick={()=>remove(true)}><Trash2 size={17}/>全部清除</button>}
   </div>
   <p className="wm-hint">可選 JPG、PNG、WebP，一次最多 {maxPages} 張。原圖不會傳到網站。{standalone?'多頁文件可以合併下載為 PDF。':'要處理原有 PDF、TIFF 或 HEIC，請看下方說明。'}</p>
   {file&&<div className="wm-pages">
    <div role="group" aria-label="切換要加註的頁次">{sheets.map((_,i)=><button type="button" key={i} disabled={!!busy} aria-pressed={index===i} onClick={()=>select(i)}>第 {i+1} 頁</button>)}</div>
    <div>
     {sheets.length>1&&<>
      <button type="button" disabled={!!busy||index===0} onClick={()=>move(-1)}><ArrowLeft size={16}/>往前移</button>
      <button type="button" disabled={!!busy||index===sheets.length-1} onClick={()=>move(1)}>往後移<ArrowRight size={16}/></button>
     </>}
     <button type="button" disabled={!!busy} onClick={()=>remove()}>移除此頁</button>
    </div>
   </div>}
   <div className="wm-main">
    <div className="wm-preview">
     <div className="wm-paper">
      <canvas ref={canvas} width={1000} height={640} aria-label={file?'第 '+(index+1)+' 頁浮水印預覽':'未選照片，以下為浮水印位置示範'} onPointerDown={position} onPointerMove={position}/>
     </div>
     <p className="wm-hint"><b>{file?'第 '+(index+1)+' 頁預覽':'示意預覽'}</b>　點一下或拖曳移動文字。每頁可分開調整，請避開照片、文字、印章與條碼。</p>
    </div>
    <div className="wm-controls">
     <label htmlFor="wm-text">用途文字{file&&sheets.length>1?'（套用到每頁）':''}</label>
     <input id="wm-text" type="text" value={text} autoComplete="off" maxLength={38} spellCheck={false} disabled={!!busy} onChange={e=>{setText(e.target.value);clearResult()}}/>
     <div className="wm-options" role="group" aria-label="用途文字範本">
      <button type="button" disabled={!!busy} aria-pressed={text===firstText} onClick={()=>{setText(firstText);clearResult()}}>新店申請用</button>
      <button type="button" disabled={!!busy} aria-pressed={text===officialText} onClick={()=>{setText(officialText);clearResult()}}>身分驗證用</button>
     </div>
     <div className="wm-position" role="group" aria-label="浮水印位置">
      {[[7,'上方'],[50,'中間'],[93,'下方']].map(([n,t])=><button type="button" key={n} aria-pressed={mark.y===n&&mark.x===50} disabled={!!busy} onClick={()=>update({x:50,y:Number(n)})}>{t}</button>)}
     </div>
     <details>
      <summary>字體、顏色和位置微調</summary>
      {ranges.map(({key,title,min,max,step,unit})=><label key={key}>{title}
       <input type="range" min={min} max={max} step={step} value={mark[key]} disabled={!!busy} onChange={e=>update({[key]:Number(e.currentTarget.value)})}/>
       <output>{mark[key]}{unit}</output>
      </label>)}
      <div>
       <label>顏色<input type="color" aria-label="浮水印顏色" value={mark.color} disabled={!!busy} onChange={e=>update({color:e.target.value})}/></label>
       <button type="button" disabled={!!busy} onClick={()=>update(defaults)}><RotateCcw size={15}/>重設樣式</button>
      </div>
     </details>
    </div>
   </div>
   <div className="wm-export">
    <button type="button" disabled={!enabled} onClick={()=>download(false)}><FileImage size={19}/>下載本頁 JPG</button>
    <button type="button" disabled={!enabled} onClick={()=>download(true)}><FileText size={19}/>{sheets.length>1?'合併 '+sheets.length+' 頁並下載 PDF':'下載 PDF'}</button>
   </div>
   {error&&<p role="alert" className="wm-error">{error}</p>}
   <p role="status" className="wm-hint">
    {busy||(result?<><a href={result.href} download={result.name}><Download size={16}/>再次下載 {result.name.endsWith('.pdf')?'PDF':'JPG'}</a>（{Math.ceil(result.size/1000).toLocaleString('en-US')} KB）。請放大檢查字跡與四角，確認後按「全部清除」。</>:file?!text.trim()?'請輸入用途文字。':'只合併同一份文件的各頁，請確認順序和每頁浮水印位置。輸出時可能縮小圖片。':'選好照片即可下載，原檔不會改動。') }
   </p>
 </div>
}
