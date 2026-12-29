import {useEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,Lock,LockOpen,Check,Upload,ShieldCheck,Download,Image as ImageIcon,ArrowRight} from 'lucide-react';
import {image,url} from '../site';
import {zipSync} from 'fflate';
import {readPhoto,makePDF} from './aml-documents/image-export';
import {allowed,dimensions,type CustomSize,defaultPosition,geometry,photoNotes,photoPresets,renderPhoto,type Preset,type CropMode,type PhotoFormat,type PhotoPosition} from './photo-resizer-engine';

type Photo={file:File;url:string;width:number;height:number;pos:PhotoPosition};
type Output={name:string;url:string;blob:Blob;width:number;height:number;notes:string[]};
const sizeText=(b:number)=>b<1_000_000?Math.ceil(b/1000)+' KB':(b/1_000_000).toFixed(2)+' MB';
const fileStem=(name:string)=>name.replace(/\.[^.]*$/,'').replace(/[^\p{L}\p{N}_ .()-]/gu,'_').slice(0,90)||'photo';

export default function PhotoResizer(){
 const [preset,setPreset]=useState<Preset>('meal');
 useEffect(()=>{
  const initial=new URLSearchParams(window.location.search).get('preset');
  if(initial==='cover'||initial==='custom')setPreset(initial);
 },[]);
 const [mode,setMode]=useState<CropMode>('crop');
 const [custom,setCustom]=useState<CustomSize>({width:1600,height:1200,locked:true,by:'percent',value:100});
 const [format,setFormat]=useState<PhotoFormat>('jpeg');
 const [photos,setPhotos]=useState<Photo[]>([]);
 const [active,setActive]=useState(0);
 const [outputs,setOutputs]=useState<Output[]>([]);
 const [zip,setZip]=useState('');
 const [busy,setBusy]=useState(false);
 const [status,setStatus]=useState('');
 const [error,setError]=useState('');
 const [uploadError,setUploadError]=useState('');
 const [reading,setReading]=useState(false);
 const [dragging,setDragging]=useState(false);
 const sourceUrls=useRef<string[]>([]);
 const resultUrls=useRef<string[]>([]);
 const input=useRef<HTMLInputElement>(null);
 const resultSection=useRef<HTMLDivElement>(null);
 const target=preset==='custom'?null:photoPresets[preset];
 const current=photos[active];
 const source=current||{width:1600,height:1200};
 const size=dimensions(source.width,source.height,custom);
 const valid=!!target||(allowed(size)&&(!custom.locked||(Number.isInteger(custom.value)&&custom.value>0))&&photos.every(p=>allowed(dimensions(p.width,p.height,custom))));
 const g=current&&valid?geometry(current.width,current.height,preset,mode,custom,current.pos):null;
 const autoCrop=(!!target||!custom.locked)&&mode==='crop';
 const scale=custom.by==='percent'?custom.value:Math.round(100*size.width/source.width);
 function resize(by:CustomSize['by'],value:number){
  clearResults();
  if(by==='percent'||by==='longest')setCustom({...custom,by,value,locked:true});
  else setCustom({...custom,...size,by,value,[by]:value});
 }
 function lock(){
  clearResults();
  setCustom({...custom,...size,locked:!custom.locked,by:'width',value:size.width});
 }
 const outFormat=target?'jpeg':format;
 useEffect(()=>()=>{[...sourceUrls.current,...resultUrls.current].forEach(u=>URL.revokeObjectURL(u))},[]);
 useEffect(()=>{if(outputs.length)resultSection.current?.scrollIntoView({behavior:'smooth',block:'nearest'})},[outputs]);
 function clearResults(){
  resultUrls.current.forEach(u=>URL.revokeObjectURL(u));resultUrls.current=[];
  setOutputs([]);setZip('');setStatus('');setError('');
 }
 function choosePreset(p:Preset){
  if(p===preset)return;
  clearResults();setPreset(p);
  const here=new URL(window.location.href);
  if(here.searchParams.has('preset')){
   here.searchParams.set('preset',p);
   window.history.replaceState(window.history.state,'',here);
  }
 }
 function chooseMode(m:CropMode){if(m!==mode){clearResults();setMode(m)}}
 function changePos(key:keyof PhotoPosition,value:number){clearResults();setPhotos(old=>old.map((p,i)=>i===active?{...p,pos:{...p.pos,[key]:value}}:p))}
 async function selectFiles(list:FileList|null){
  if(!list?.length||busy)return;
  const files=Array.from(list);
  setUploadError('');
  if(input.current)input.current.value='';
  if(files.length>10||files.some(f=>!f.size||f.size>15_000_000)||files.reduce((n,f)=>n+f.size,0)>60_000_000){
   setUploadError('一次最多 10 張照片，每張 15 MB、合計 60 MB。請分批處理。');return;
  }
  const newPhotos:Photo[]=[];
  setBusy(true);setReading(true);
  try{
   for(const file of files){
    const img=await readPhoto(file).catch(()=>{
     throw Error('無法讀取「'+file.name+'」。請先將照片另存為 JPG、PNG 或 WebP，再重新選擇。');
    });
    try{
     if(img.naturalWidth*img.naturalHeight>40_000_000)throw Error('單張照片最多支援 4,000 萬像素，請先縮小 '+file.name+'。');
     const url=URL.createObjectURL(file);
     newPhotos.push({file,url,width:img.naturalWidth,height:img.naturalHeight,pos:{...defaultPosition}});
    }finally{img.removeAttribute('src')}
   }
   clearResults();
   sourceUrls.current.forEach(u=>URL.revokeObjectURL(u));
   sourceUrls.current=newPhotos.map(p=>p.url);
   setPhotos(newPhotos);setActive(0);setStatus('');
  }catch(e){newPhotos.forEach(p=>URL.revokeObjectURL(p.url));setStatus('');setUploadError(e instanceof Error?e.message:'無法讀取照片。')}
  finally{setReading(false);setBusy(false)}
 }
 function resetPhotos(){
  setUploadError('');clearResults();sourceUrls.current.forEach(u=>URL.revokeObjectURL(u));sourceUrls.current=[];setPhotos([]);setActive(0);
 }
 async function convert(){
  if(!photos.length||busy||!valid)return;
  setBusy(true);clearResults();
  const results:Output[]=[],used=new Set<string>();
  try{
   for(const [i,p] of photos.entries()){
    setStatus('處理第 '+(i+1)+' / '+photos.length+' 張照片…');
    const crop=geometry(p.width,p.height,preset,mode,custom,p.pos);
    const img=await readPhoto(p.file);
    let data:Blob;
    try{data=await renderPhoto(img,crop,outFormat,!!target)}
    finally{img.removeAttribute('src')}
    if(outFormat==='pdf')data=makePDF([{width:crop.width,height:crop.height,data}]);
    const ext=outFormat==='jpeg'?'jpg':outFormat,stem=fileStem(p.file.name);
    let name=stem+'.'+ext,n=2;
    while(used.has(name))name=stem+'-'+(n++)+'.'+ext;
    used.add(name);
    const url=URL.createObjectURL(data);
    resultUrls.current.push(url);
    results.push({name,url,blob:data,width:crop.width,height:crop.height,notes:photoNotes(crop,preset)});
   }
   setOutputs(results);setStatus('已完成 '+results.length+' 張照片。');
  }catch(e){clearResults();setError(e instanceof Error?e.message:'照片處理失敗，請分批重試。')}
  finally{setBusy(false)}
 }
 async function pack(){
  setBusy(true);setError('');
  try{
   const files:Record<string,Uint8Array>={};
   for(const output of outputs)files[output.name]=new Uint8Array(await output.blob.arrayBuffer());
   const blob=new Blob([new Uint8Array(zipSync(files,{level:0}))],{type:'application/zip'});
   const url=URL.createObjectURL(blob);resultUrls.current.push(url);setZip(url);
  }catch{setError('無法打包，請逐張下載。')}finally{setBusy(false)}
 }
 return <div className="photo-resizer">
  <div className="pr-upload-panel pr-panel">
   <div className="pr-step-heading"><span className="pr-step-num">1</span><h2>選擇照片</h2>{photos.length>0&&<span className="pr-count">已選 {photos.length} 張</span>}</div>
   <div className="pr-destination" role="status"><span>{target?target.label+' · '+target.width+' × '+target.height+' px':'自訂尺寸與轉檔'}</span><a href="#size-options">變更用途 ↓</a></div>
   <div className={'pr-drop'+(dragging?' is-dragging':'')+(photos.length?' has-photos':'')} onDragOver={e=>{e.preventDefault();if(!busy)setDragging(true)}} onDragLeave={()=>setDragging(false)} onDrop={e=>{e.preventDefault();setDragging(false);void selectFiles(e.dataTransfer.files)}}>
    <input ref={input} hidden disabled={busy} type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={e=>void selectFiles(e.target.files)}/>
    <div className="pr-upload-icon"><Upload size={25} aria-hidden="true"/></div>
    <div className="pr-drop-copy"><strong>{photos.length?'照片已加入':'加入你要調整的照片'}</strong><p>{photos.length?'同批套用相同設定，可逐張微調裁切。':'JPG、PNG、WebP，可多選。'}</p></div>
    <button className="pr-pick" type="button" disabled={busy} onClick={()=>input.current?.click()}>{photos.length?'重新選擇照片':'選擇照片'}</button>
    {photos.length===0&&<span className="pr-drag-hint">或將照片拖曳到此處</span>}
   </div>
   <div className="pr-upload-meta"><span>最多 10 張，每張 15 MB，合計 60 MB</span><span><ShieldCheck size={16} aria-hidden="true"/>本機處理，不會上傳</span></div>
   {reading&&<p role="status" className="pr-status">正在讀取照片…</p>}
   {uploadError&&<p role="alert" className="pr-warning">{uploadError}{photos.length>0&&' 仍保留上一批照片。'}</p>}
   {photos.length>0&&<div className="pr-file-list"><div className="pr-list" aria-label="選擇預覽的照片">{photos.map((p,i)=><button type="button" key={p.url} disabled={busy} aria-pressed={active===i} onClick={()=>setActive(i)} title={p.file.name}><ImageIcon size={16} aria-hidden="true"/><span>{i+1}. {p.file.name}</span>{active===i&&<Check size={15} aria-hidden="true"/>}</button>)}</div><button className="pr-link" type="button" disabled={busy} onClick={resetPhotos}>清空</button></div>}
   {current&&valid&&<a className="pr-to-preview" href="#preview">預覽{target?.label||'照片'}與下載 ↓</a>}
  </div>

  <div className="pr-workspace">
   <div className="pr-panel pr-settings" id="size-options">
    <div className="pr-step-heading"><span className="pr-step-num">2</span><h2>設定照片尺寸</h2></div>
    <h3>照片用途</h3>
    <div className="pr-options" role="group" aria-label="照片用途">
     {(['meal','cover','custom'] as const).map(id=><button key={id} type="button" disabled={busy} aria-pressed={preset===id} onClick={()=>choosePreset(id)}><div className="pr-choice-title"><strong>{id==='custom'?'自訂尺寸與轉檔':photoPresets[id].label}</strong><span className="pr-check">{preset===id&&<Check size={15} aria-hidden="true"/>}</span></div>
      <span className="pr-choice-size">{id==='custom'?'輸入寬高、放大或縮小':photoPresets[id].width+' × '+photoPresets[id].height+' px'}</span></button>)}
    </div>
    {!target&&<div className="pr-custom">
     <div className="pr-axes">
      <label>寬度（px）<input type="number" inputMode="numeric" min="1" max="8192" disabled={busy} value={(custom.locked&&custom.by==='width'?custom.value:size.width)||''} onChange={e=>resize('width',Number(e.target.value))}/></label>
      <button type="button" className="pr-ratio" disabled={busy} onClick={lock} aria-label="鎖定原圖比例" aria-pressed={custom.locked} title={custom.locked?'解除比例鎖定':'鎖定原圖比例'}>{custom.locked?<Lock size={19}/>:<LockOpen size={19}/>}</button>
      <label>高度（px）<input type="number" inputMode="numeric" min="1" max="8192" disabled={busy} value={(custom.locked&&custom.by==='height'?custom.value:size.height)||''} onChange={e=>resize('height',Number(e.target.value))}/></label>
     </div>
     <p className="pr-help">{custom.locked?'已鎖定原圖比例，修改任一邊會自動換算。點鎖頭可分別設定寬高。':'已解除鎖定。可自由輸入寬高，再選擇裁切或補白。'}</p>
     {custom.locked&&<div className="pr-scale">
      <label>等比例縮放 <strong>{scale}%</strong><input aria-label="等比例縮放" type="range" min="1" max="300" step="1" value={Math.min(300,Math.max(1,scale))} disabled={busy} onChange={e=>resize('percent',Number(e.target.value))}/></label>
      <div>{[50,100,150,200].map(v=><button key={v} disabled={busy} type="button" aria-pressed={scale===v} onClick={()=>resize('percent',v)}>{v===100?'原尺寸':v+'%'}</button>)}</div>
     </div>}
     {custom.locked&&<label>最長邊快速設定<select value={custom.by==='longest'?custom.value:''} disabled={busy} onChange={e=>resize('longest',Number(e.target.value))}><option disabled value="">選擇像素</option>{[800,1200,1600,2400,3200].map(n=><option key={n} value={n}>{n} px</option>)}</select></label>}
     <label>輸出格式<select disabled={busy} value={format} onChange={e=>{clearResults();setFormat(e.target.value as PhotoFormat)}}><option value="jpeg">JPG</option><option value="png">PNG</option><option value="webp">WebP</option><option value="pdf">PDF</option></select></label>
     {!valid?<p role="alert" className="pr-warning">每張照片的寬高需為 1 至 8192 的整數，總像素不可超過 1600 萬。請調小尺寸或分批處理。</p>:<p className="pr-help">{!current?'選好照片後，會依原圖換算尺寸。':photos.length>1&&custom.locked?'每張依自身比例換算，請逐張確認尺寸。':'自訂格式不套用 1.9 MB 限制。'}</p>}
    </div>}
    {(target||!custom.locked)&&<><div className="pr-mode-heading"><h3>照片調整方式</h3><span>同一張照片的效果示意</span></div>
     <div className="pr-modes" role="group" aria-label="尺寸調整方式">
      <button type="button" disabled={busy} aria-pressed={mode==='crop'} aria-label={target?'自動裁切（5:4）':'自動裁切'} onClick={()=>chooseMode('crop')}>
       <div className="pr-mode-demo"><div className="pr-demo-crop"><img src={image('dishes/pork-set.webp')} alt="" width={1050} height={700} loading="lazy"/></div></div>
       <div className="pr-choice-title"><strong>自動裁切</strong><span className="pr-check">{mode==='crop'&&<Check size={15} aria-hidden="true"/>}</span></div><span className="pr-mode-label">{target?'5:4':'指定比例'} · 裁掉邊緣</span><span className="pr-mode-help">填滿畫面，可調整位置。</span>
      </button>
      <button type="button" disabled={busy} aria-pressed={mode==='fit'} aria-label="不裁切（保留原比例）" onClick={()=>chooseMode('fit')}>
       <div className="pr-mode-demo"><div className="pr-demo-fit"><img src={image('dishes/pork-set.webp')} alt="" width={1050} height={700} loading="lazy"/></div></div>
       <div className="pr-choice-title"><strong>不裁切</strong><span className="pr-check">{mode==='fit'&&<Check size={15} aria-hidden="true"/>}</span></div><span className="pr-mode-label">原比例 · 保留全圖</span><span className="pr-mode-help">等比例縮放，空白處補白。</span>
      </button>
     </div>
    </>}
    {target&&<div className="pr-format-note"><span><Check size={15} aria-hidden="true"/>JPG</span><span><Check size={15} aria-hidden="true"/>1.9 MB 以內</span><span><Check size={15} aria-hidden="true"/>固定輸出尺寸</span></div>}
   </div>

   <div className="pr-panel pr-preview-panel" id="preview">
    <div className="pr-step-heading"><span className="pr-step-num">3</span><h2>預覽並下載</h2>{current&&<span className="pr-count">{active+1}／{photos.length}</span>}</div>
    {current&&g?<><div className="pr-view">
     {photos.length>1&&<div className="pr-switch">
      <button type="button" aria-label="上一張" disabled={busy||active===0} onClick={()=>setActive(active-1)}><ChevronLeft/></button>
      <span aria-live="polite" title={current.file.name}>{active+1}. {current.file.name}</span>
      <button type="button" aria-label="下一張" disabled={busy||active===photos.length-1} onClick={()=>setActive(active+1)}><ChevronRight/></button>
     </div>}
     <div className="pr-compare">
      <div className="pr-compare-item"><div className="pr-compare-label">原始照片</div><div className="pr-preview-stage"><img className="pr-original" src={current.url} alt={'原始照片：'+current.file.name} style={{aspectRatio:current.width+'/'+current.height,maxWidth:Math.min(360,230*current.width/current.height)+'px'}}/></div><span>{current.width} × {current.height} px</span></div>
      <div className="pr-compare-item pr-compare-output"><div className="pr-compare-label">輸出預覽</div><div className="pr-preview-stage"><div className="pr-frame" style={{aspectRatio:g.width+'/'+g.height,maxWidth:Math.min(360,230*g.width/g.height)+'px'}}>
       <img src={current.url} alt={'照片輸出預覽：'+current.file.name} style={{width:current.width/g.sw*g.dw/g.width*100+'%',height:current.height/g.sh*g.dh/g.height*100+'%',left:(g.dx-g.sx/g.sw*g.dw)/g.width*100+'%',top:(g.dy-g.sy/g.sh*g.dh)/g.height*100+'%'}}/></div></div><span>{g.width} × {g.height} px</span></div>
     </div>
     <p className="pr-dimensions">原圖 {current.width} × {current.height} px <ArrowRight size={15} aria-hidden="true"/> 輸出 <strong>{g.width} × {g.height} px</strong></p>
     {autoCrop&&<div className="pr-adjust">
      <div className="pr-adjust-title"><h3>微調裁切</h3><button type="button" disabled={busy} className="pr-link" onClick={()=>{clearResults();setPhotos(old=>old.map((p,i)=>i===active?{...p,pos:{...defaultPosition}}:p))}}>重設</button></div>
      <label>水平位置 <input aria-label="水平位置" type="range" min="0" max="100" value={current.pos.x} disabled={busy||g.sw>=current.width-.01} onChange={e=>changePos('x',+e.target.value)}/></label>
      <label>垂直位置 <input aria-label="垂直位置" type="range" min="0" max="100" value={current.pos.y} disabled={busy||g.sh>=current.height-.01} onChange={e=>changePos('y',+e.target.value)}/></label>
      <label className="pr-zoom">放大裁切 <span>{current.pos.zoom.toFixed(2)}×</span><input aria-label="放大裁切" type="range" min="1" max="3" step=".05" value={current.pos.zoom} disabled={busy} onChange={e=>changePos('zoom',+e.target.value)}/></label>
     </div>}
     {photoNotes(g,preset).map(note=><p className="pr-warning" key={note}>{note}</p>)}
    </div>
     {photos.length>1&&<p className="pr-batch-help">這批照片會一起處理。請逐張確認構圖，切換照片會保留各自的裁切位置。</p>}
     <button className="pr-process" type="button" disabled={busy} onClick={()=>void convert()}><Download size={19} aria-hidden="true"/>{busy?'處理中…':'處理 '+photos.length+' 張照片'}<ArrowRight size={18} aria-hidden="true"/></button>
    </>:current?<p className="pr-warning">請先修正自訂尺寸，再預覽與下載。</p>:<div className="pr-empty">
      <ImageIcon size={38} strokeWidth={1.4} aria-hidden="true"/><strong>照片預覽區</strong><p>選擇照片後，即可比較原圖與調整後的效果。</p>
      <button type="button" className="pr-link" disabled={busy} onClick={()=>input.current?.click()}>選擇照片開始</button>
    </div>}
    <div role="status" aria-live="polite" className="pr-status">{status}</div>
    {error&&<p role="alert" className="pr-warning">{error}</p>}
   </div>
  </div>

  {outputs.length>0&&<div className="pr-panel pr-results" ref={resultSection}>
   <div className="pr-step-heading"><span className="pr-step-num pr-finished"><Check size={18} aria-hidden="true"/></span><h2>照片已處理完成</h2><span className="pr-count">{outputs.length} 張</span></div>
   {outputs.length>1&&(zip?<a className="pr-zip" href={zip} download="photos.zip"><Download size={20} aria-hidden="true"/>下載全部（ZIP）</a>:<button type="button" className="pr-zip" disabled={busy} onClick={()=>void pack()}><Download size={20} aria-hidden="true"/>打包全部照片（ZIP）</button>)}
   {outputs.map(o=><div className="pr-output" key={o.url}><div className="pr-output-icon"><ImageIcon size={21} aria-hidden="true"/></div><div className="pr-output-info"><strong>{o.name}</strong><span>{o.width} × {o.height} px · {sizeText(o.blob.size)}</span>{o.notes.map(n=><small key={n}>{n}</small>)}</div><a className="pr-small-download" href={o.url} download={o.name}><Download size={17} aria-hidden="true"/>下載</a></div>)}
   {target&&<p className="pr-help">{preset==='cover'?'下載後請將檔名改為「商家名稱_封面照.jpg」。':'已上架的餐點，請使用與菜單相同的完整品名當檔名。新店請看下方的命名範例。'}照片仍需依平台規定審核。</p>}
   {target&&<div className="pr-after">
    <a href={url('photos','requirements')}>規格與檔名範例</a>
    <a href={url('photos',preset==='cover'?'cover-photo':'replace-photo')}>{preset==='cover'?'看封面構圖':'看後台換圖步驟'} →</a>
   </div>}
  </div>}
 </div>
}
