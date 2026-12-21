import {useEffect,useRef,useState} from 'react';
import {ArrowDown,ArrowUp,ArrowRight,FilePlus2,ShieldCheck,Download,X,FileText,Image as Photo} from 'lucide-react';
import {url} from '../site';
import {archive,convert,formats,type Format,type Output} from './converter-engine';

function bytes(n:number){return n<1000000?Math.ceil(n/1000)+' KB':(n/1000000).toFixed(1)+' MB'}
function DownloadFile({item}:{item:Output}){
 const [href,link]=useState('');
 useEffect(()=>{const path=URL.createObjectURL(item.blob);link(path);return ()=>URL.revokeObjectURL(path)},[item]);
 return <a href={href||undefined} download={item.name}>
  {item.blob.type.startsWith('image/')&&href?<img src={href} loading="lazy" alt=""/>:<FileText size={24}/>}
  <span>{item.name}<small>{bytes(item.blob.size)}</small></span><Download size={19}/>下載
 </a>
}
export default function Converter(){
 const [files,setFiles]=useState<File[]>([]);
 const [format,choose]=useState<Format>('PDF');
 const [quality,adjust]=useState(90);
 const [status,report]=useState('');
 const [error,warn]=useState('');
 const [drag,hover]=useState(false);
 const [results,show]=useState<Output[]>([]);
 const [zip,pack]=useState<Output|null>(null);
 const [busy,work]=useState(false);
 const control=useRef<AbortController|null>(null);
 const input=useRef<HTMLInputElement>(null);
 const downloads=useRef<HTMLDivElement>(null);
 const ready=files.length>0;
 useEffect(()=>()=>control.current?.abort(),[]);
 function clear(){show([]);pack(null);report('');warn('')}
 function update(next:File[]){clear();setFiles(next)}
 function add(list:FileList){
  if(busy||!list.length)return;
  const next=files.concat(Array.from(list));
  if(next.some(f=>!f.size||!(/\.(jpe?g|png|webp|pdf)$/i.test(f.name)||/^(image\/(jpeg|png|webp)|application\/pdf)$/.test(f.type))))return warn('未加入這批檔案。請選擇非空白的 JPG、PNG、WebP 或 PDF。');
  if(next.length>20||next.some(f=>f.size>50000000)||next.reduce((n,f)=>n+f.size,0)>100000000)return warn('未加入這批檔案。最多 20 個檔案，單檔 50 MB，合計 100 MB。');
  update(next);
 }
 function move(i:number,j:number){
  const copy=files.slice();copy.splice(j,0,...copy.splice(i,1));update(copy)
 }
 async function start(){
  if(!ready||busy)return
  const run=new AbortController();control.current=run;
  work(true);clear();
  try{
   const {outputs,count}=await convert(files,format,quality,report,run.signal);
   run.signal.throwIfAborted();show(outputs);
   report('轉檔完成 · '+count+' 頁，共 '+outputs.length+' 個檔案');
   requestAnimationFrame(()=>downloads.current?.scrollIntoView({block:'nearest'}));
  }catch(e){
   report(run.signal.aborted?'已取消轉檔':'');
   if(!run.signal.aborted)warn(e instanceof Error?e.message:'轉檔失敗，請分批再試。');
  }finally{work(false);control.current=null}
 }
 async function bundle(){
  work(true);warn('');
  try{pack({name:'images.zip',blob:await archive(results)})}
  catch{warn('無法打包，請逐張下載。')}finally{work(false)}
 }
 return <article className="wrap cv">
  <div className="crumb"><a href={url('home')}>申辦首頁</a> ／ <a href={url('guides')}>操作教學</a> ／ 商家工具</div>
  <h1>常用檔案互轉器</h1>
  <p>多張菜單照片合成一份 PDF、PDF 逐頁轉成圖片，或批次轉換 JPG、PNG、WebP。</p>
  <div className="cv-panel">
   <section>
    <h2><b>1</b>選擇檔案{ready&&<button disabled={busy} onClick={()=>update([])}>清空全部</button>}</h2>
    <input hidden multiple accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf" type="file" ref={input} disabled={busy} onChange={e=>{if(e.target.files)add(e.target.files);e.target.value=''}}/>
    <button className={'cv-drop'+(drag?' over':'')+(ready?' compact':'')} disabled={busy} onClick={()=>input.current?.click()} onDragOver={e=>{e.preventDefault();hover(true)}} onDragLeave={()=>hover(false)} onDrop={e=>{e.preventDefault();hover(false);add(e.dataTransfer.files)}}>
     <FilePlus2 size={ready?23:38}/><strong>{ready?'繼續加入檔案':'點選檔案或拖曳至此'}</strong>
     {!ready&&<span>JPG、PNG、WebP、PDF，可一次多選</span>}
    </button>
    {ready&&<><p className="cv-size">已選 {files.length} 個 · {bytes(files.reduce((n,f)=>n+f.size,0))}，可用箭頭調整順序</p>
     <ol className="cv-files">{files.map((f,i)=><li key={i}>
      {/pdf$/i.test(f.name)?<FileText/>:<Photo/>}<span>{f.name}<small>{bytes(f.size)}</small></span>
      {files.length>1&&<><button disabled={busy||i===0} aria-label={'上移 '+f.name} onClick={()=>move(i,i-1)}><ArrowUp/></button><button disabled={busy||i===files.length-1} aria-label={'下移 '+f.name} onClick={()=>move(i,i+1)}><ArrowDown/></button></>}
      <button disabled={busy} aria-label={'移除 '+f.name} onClick={()=>update(files.filter((_,j)=>i!==j))}><X/></button>
     </li>)}</ol></>}
    <p className="cv-private"><ShieldCheck size={20}/>檔案只在這台裝置處理，不會上傳。</p>
   </section>
   <section>
    <h2><b>2</b>選擇輸出格式</h2>
    <div className="cv-formats">{formats.map(f=><button key={f} disabled={busy} aria-pressed={format===f} onClick={()=>{clear();choose(f)}}>{f}</button>)}</div>
    <p>{format==='PDF'?'依順序合成一份 PDF，每張圖片各佔一頁。':'每頁各存成一張 '+format+' 圖片，多張可打包下載。'}</p>
    {format!=='PNG'?<label>圖片品質 <strong>{quality}%</strong><input type="range" min="40" max="100" disabled={busy} value={quality} onChange={e=>{clear();adjust(+e.target.value)}}/></label>:<p>PNG 採無損壓縮，圖片可保留透明背景。</p>}
    <button className="btn cv-start" disabled={busy||!ready} onClick={start}>{busy?'處理中…':'開始轉檔'}<ArrowRight size={19}/></button>
    {busy&&control.current&&<button className="cv-cancel" onClick={()=>control.current?.abort()}>取消轉檔</button>}
    <div role="status">{status}</div>
   </section>
   <div className="cv-errors" role="alert">{error}</div>
   {results.length>0&&<div className="cv-download" ref={downloads}>
    <h2><b>3</b>下載檔案</h2>
    {results.length>1&&(zip?<DownloadFile item={zip}/>:<button disabled={busy} onClick={bundle}>打包全部圖片為 ZIP</button>)}
    {results.map(item=><DownloadFile item={item} key={item.name}/>)}
    <p>請先下載再離開頁面，並檢查文字、方向和頁面順序。請保留原始檔案。</p>
   </div>}
  </div>
  <div className="cv-notes">
   <h2>轉檔前先確認</h2>
   <p>每次最多 20 個檔案、共 40 頁。單檔上限 50 MB，輸入及輸出各限 100 MB。手機處理多頁 PDF 時，建議分批轉換。</p>
   <p>長邊超過 4,096 像素或超過 1,200 萬像素會等比例縮小。JPG 和 PDF 使用白底。輸出 PDF 為圖片，無法保留可選取的文字、表單或數位簽章。</p>
   <p>不支援加密 PDF、HEIC 或 Office 文件。若只想改變照片尺寸，請用<a href={url('tools')}>照片大小調整</a>。</p>
   <p>文件需要註明用途？先將 PDF 轉成圖片並下載，再用<a href={url('watermark')}>浮水印工具</a>逐頁調整文字位置，合併成 PDF。</p>
  </div>
 </article>
}
