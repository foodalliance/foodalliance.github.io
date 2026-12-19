import {useEffect,useRef,useState} from 'react';
import {zipSync} from 'fflate';
import {readPhoto,makePDF} from './aml-documents/image-export';
import {defaultPosition,geometry,photoNotes,photoPresets,renderPhoto,type Preset,type CropMode,type PhotoFormat,type PhotoPosition} from './photo-resizer-engine';

type Photo={file:File;url:string;width:number;height:number;pos:PhotoPosition};
type Output={name:string;url:string;blob:Blob;width:number;height:number;notes:string[]};
const sizeText=(b:number)=>b<1_000_000?Math.ceil(b/1000)+' KB':(b/1_000_000).toFixed(2)+' MB';
const fileStem=(name:string)=>name.replace(/\.[^.]*$/,'').replace(/[^\p{L}\p{N}_ .()-]/gu,'_').slice(0,90)||'photo';

export default function PhotoResizer(){
 const [preset,setPreset]=useState<Preset>('meal');
 const [mode,setMode]=useState<CropMode>('crop');
 const [longest,setLongest]=useState(1600);
 const [format,setFormat]=useState<PhotoFormat>('jpeg');
 const [photos,setPhotos]=useState<Photo[]>([]);
 const [active,setActive]=useState(0);
 const [outputs,setOutputs]=useState<Output[]>([]);
 const [zip,setZip]=useState('');
 const [busy,setBusy]=useState(false);
 const [status,setStatus]=useState('');
 const [error,setError]=useState('');
 const sourceUrls=useRef<string[]>([]);
 const resultUrls=useRef<string[]>([]);
 const input=useRef<HTMLInputElement>(null);
 const target=preset==='custom'?null:photoPresets[preset];
 const current=photos[active];
 const g=current?geometry(current.width,current.height,preset,mode,longest,current.pos):null;
 const autoCrop=preset!=='custom'&&mode==='crop';
 const outFormat=target?'jpeg':format;
 useEffect(()=>()=>{[...sourceUrls.current,...resultUrls.current].forEach(u=>URL.revokeObjectURL(u))},[]);
 function clearResults(){
  resultUrls.current.forEach(u=>URL.revokeObjectURL(u));resultUrls.current=[];
  setOutputs([]);setZip('');setStatus('');setError('');
 }
 function choosePreset(p:Preset){if(p!==preset){clearResults();setPreset(p)}}
 function chooseMode(m:CropMode){if(m!==mode){clearResults();setMode(m)}}
 function changePos(key:keyof PhotoPosition,value:number){clearResults();setPhotos(old=>old.map((p,i)=>i===active?{...p,pos:{...p.pos,[key]:value}}:p))}
 async function selectFiles(list:FileList|null){
  if(!list?.length||busy)return;
  const files=Array.from(list);
  if(input.current)input.current.value='';
  if(files.length>10||files.some(f=>!f.size||f.size>15_000_000)||files.reduce((n,f)=>n+f.size,0)>60_000_000){
   setError('一次最多 10 張照片，每張 15 MB、合計 60 MB。請分批處理。');return;
  }
  const newPhotos:Photo[]=[];
  setBusy(true);clearResults();setStatus('正在讀取照片…');
  try{
   for(const file of files){
    const img=await readPhoto(file);
    try{
     if(img.naturalWidth*img.naturalHeight>40_000_000)throw Error('單張照片最多支援 4,000 萬像素，請先縮小 '+file.name+'。');
     const url=URL.createObjectURL(file);
     newPhotos.push({file,url,width:img.naturalWidth,height:img.naturalHeight,pos:{...defaultPosition}});
    }finally{img.removeAttribute('src')}
   }
   sourceUrls.current.forEach(u=>URL.revokeObjectURL(u));
   sourceUrls.current=newPhotos.map(p=>p.url);
   setPhotos(newPhotos);setActive(0);setStatus('');
  }catch(e){newPhotos.forEach(p=>URL.revokeObjectURL(p.url));setStatus('');setError(e instanceof Error?e.message:'無法讀取照片。')}
  finally{setBusy(false)}
 }
 function resetPhotos(){
  clearResults();sourceUrls.current.forEach(u=>URL.revokeObjectURL(u));sourceUrls.current=[];setPhotos([]);setActive(0);
 }
 async function convert(){
  if(!photos.length||busy)return;
  setBusy(true);clearResults();
  const results:Output[]=[],used=new Set<string>();
  try{
   for(const [i,p] of photos.entries()){
    setStatus('處理第 '+(i+1)+' / '+photos.length+' 張照片…');
    const crop=geometry(p.width,p.height,preset,mode,longest,p.pos);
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
  <h2>1. 選擇照片用途</h2>
  <div className="pr-options" role="group" aria-label="照片用途">
   {(['meal','cover','custom'] as const).map(id=><button key={id} type="button" disabled={busy} aria-pressed={preset===id} onClick={()=>choosePreset(id)}>
    <strong>{id==='custom'?'自訂縮圖與轉檔':photoPresets[id].label}</strong>
    <span>{id==='custom'?'自選像素及格式':photoPresets[id].width+' × '+photoPresets[id].height+' px · JPG'}</span></button>)}
  </div>
  {target?<><p className="pr-help">建議比例 5:4，輸出 JPG，單檔自動控制在 1.9 MB 以內。原圖不足時不強制放大。</p>
   <h2>2. 選擇尺寸調整方式</h2>
   <div className="pr-modes" role="group" aria-label="尺寸調整方式">
    <button type="button" disabled={busy} aria-pressed={mode==='crop'} onClick={()=>chooseMode('crop')}><strong>自動裁切（5:4）</strong><span>填滿標準比例，可調整裁切位置。</span></button>
    <button type="button" disabled={busy} aria-pressed={mode==='fit'} onClick={()=>chooseMode('fit')}><strong>不裁切（保留原比例）</strong><span>完整保留畫面，不拉伸、不補白；輸出尺寸可能不同。</span></button>
   </div></>:<div className="pr-custom">
    <label>最長邊（像素）<select disabled={busy} value={longest} onChange={e=>{clearResults();setLongest(+e.target.value)}}>{[800,1200,1600,2400,3200].map(n=><option key={n}>{n}</option>)}</select></label>
    <label>輸出格式<select disabled={busy} value={format} onChange={e=>{clearResults();setFormat(e.target.value as PhotoFormat)}}><option value="jpeg">JPG</option><option value="png">PNG</option><option value="webp">WebP</option><option value="pdf">PDF</option></select></label>
    <p className="pr-help">自訂模式保留原比例，不裁切，不套用 2 MB 的照片上傳限制。</p>
   </div>}
  <h2>{target?'3':'2'}. 選擇照片</h2>
  <div className="pr-file"><input ref={input} hidden disabled={busy} type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={e=>void selectFiles(e.target.files)}/>
   <button className="pr-pick" type="button" disabled={busy} onClick={()=>input.current?.click()}>{photos.length?'重新選擇照片（已選 '+photos.length+' 張）':'選擇照片（可多選）'}</button>
  </div>
  <p className="pr-help">支援 JPG、PNG、WebP。最多 10 張，每張 15 MB，合計 60 MB。圖片只在你的裝置處理，不會上傳。</p>
  {current&&g&&<>
   <div className="pr-list" aria-label="選擇預覽的照片">{photos.map((p,i)=><button type="button" key={p.url} disabled={busy} aria-pressed={active===i} onClick={()=>setActive(i)}>{i+1}. {p.file.name}</button>)}</div>
   <div className="pr-view">
    <div className="pr-frame" style={{aspectRatio:g.width+'/'+g.height,maxWidth:Math.min(400,380*g.width/g.height)+'px'}}>
     <img src={current.url} alt={'照片輸出預覽：'+current.file.name} style={{width:current.width/g.sw*100+'%',height:current.height/g.sh*100+'%',left:-g.sx/g.sw*100+'%',top:-g.sy/g.sh*100+'%'}}/>
    </div>
    <p className="pr-dimensions">原圖 {current.width} × {current.height} px → 輸出 <strong>{g.width} × {g.height} px</strong></p>
    {autoCrop&&<div className="pr-adjust">
     <label>水平位置 <input aria-label="水平位置" type="range" min="0" max="100" value={current.pos.x} disabled={busy||g.sw>=current.width-.01} onChange={e=>changePos('x',+e.target.value)}/></label>
     <label>垂直位置 <input aria-label="垂直位置" type="range" min="0" max="100" value={current.pos.y} disabled={busy||g.sh>=current.height-.01} onChange={e=>changePos('y',+e.target.value)}/></label>
     <label>放大裁切 ({current.pos.zoom.toFixed(1)}×)<input aria-label="放大裁切" type="range" min="1" max="2" step=".05" value={current.pos.zoom} disabled={busy} onChange={e=>changePos('zoom',+e.target.value)}/></label>
     <button type="button" disabled={busy} className="pr-link" onClick={()=>{clearResults();setPhotos(old=>old.map((p,i)=>i===active?{...p,pos:{...defaultPosition}}:p))}}>重設裁切位置</button>
    </div>}
    {photoNotes(g,preset).map(note=><p className="pr-warning" key={note}>{note}</p>)}
   </div>
   <div className="pr-actions"><button className="btn" type="button" disabled={busy} onClick={()=>void convert()}>{busy?'處理中…':'處理 '+photos.length+' 張照片'}</button><button className="pr-link" type="button" disabled={busy} onClick={resetPhotos}>清空照片</button></div>
  </>}
  <div role="status">{status}</div>
  {error&&<p role="alert" className="pr-warning">{error}</p>}
  {outputs.length>0&&<div className="pr-results">
   <h2>下載處理好的照片</h2>
   {outputs.length>1&&(zip?<a className="btn" href={zip} download="photos.zip">下載全部（ZIP）</a>:<button type="button" className="btn" disabled={busy} onClick={()=>void pack()}>打包全部照片（ZIP）</button>)}
   {outputs.map(o=><div className="pr-output" key={o.url}><div><strong>{o.name}</strong><span>{o.width} × {o.height} px · {sizeText(o.blob.size)}</span>{o.notes.map(n=><small key={n}>{n}</small>)}</div><a className="btn" href={o.url} download={o.name}>下載</a></div>)}
   {target&&<p className="pr-help">餐點照的檔名建議與平台餐點名稱一致，封面照可命名為「商家名稱_封面照」。照片內容及審核結果仍須以平台判定為準。</p>}
  </div>}
 </div>
}
