import {useEffect,useState,type FormEvent} from 'react';
import {OPERATOR,url} from '../site';
import {LineLink,PhoneLink} from '../shared/contact';
import {makePDF,readPhoto} from './aml-documents/image-export';

export function About(){
 return <article className="resources">
  <strong>商家服務</strong><h1>網站說明與聯絡方式</h1>
  <p>{OPERATOR}為 Uber Eats 合作通路夥伴（Channel Partner），提供新店申辦、文件準備、菜單建檔與上架協助。</p>
  <section><h2>想申辦或確認進度？</h2>
   <p>第一次聯絡時，告訴專員店名與所在縣市即可。已經申請過的店家，請先<a href={url('applicationTime')}>看申辦進度說明</a>，避免重複送件。</p>
   <LineLink/> <PhoneLink signup/>
  </section>
  <h2>營業中的訂單需要協助？</h2><p>請依照<a href={url('merchantHelp')}>商家客服聯絡說明</a>尋求支援。申辦專員無法代為處理即時訂單。</p>
  <p>外送平台服務由 Uber Eats 提供。本網站非 Uber Eats 官方網站。Uber Eats 為 Uber Technologies, Inc. 之註冊商標。</p>
 </article>
}

export function Tools(){
 const [busy,setBusy]=useState(false);
 const [status,setStatus]=useState('');
 const [result,setResult]=useState('');
 const [format,setFormat]=useState('jpeg');
 useEffect(()=>()=>{if(result)URL.revokeObjectURL(result)},[result]);
 async function convert(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  const inputs=new FormData(e.currentTarget);
  const file=inputs.get('photo');
  if(!(file instanceof File))return;
  setBusy(true);setResult('');setStatus('處理中…');
  try{
   if(file.size>15000000)throw Error('請選擇 15 MB 以內的圖片。');
   const img=await readPhoto(file);
   const scale=Math.min(1,Number(inputs.get('size'))/Math.max(img.naturalWidth,img.naturalHeight));
   const canvas=document.createElement('canvas');
   const width=canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));
   const height=canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
   const ctx=canvas.getContext('2d');
   if(!ctx)throw Error('請換用支援圖片處理的瀏覽器。');
   const type=format==='pdf'?'image/jpeg':'image/'+format;
   if(type==='image/jpeg'){ctx.fillStyle='white';ctx.fillRect(0,0,width,height)}
   ctx.drawImage(img,0,0,width,height);
   const data=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?.type===type?resolve(b):reject(Error('此裝置無法輸出這個格式，請改選 JPG。')),type,0.9));
   const out=format==='pdf'?makePDF([{width,height,data}]):data;
   setResult(URL.createObjectURL(out));setStatus(width+' × '+height+' 像素 ・ '+Math.ceil(out.size/1000)+' KB');
  }catch(err){setStatus(err instanceof Error?err.message:'處理失敗，請改用較小的圖片。')}
  finally{setBusy(false)}
 }
 return <article className="resources">
  <strong>商家實用工具</strong><h1>餐點照片縮圖與轉檔</h1>
  <p>選一張 JPG、PNG 或 WebP 圖片，依原比例縮小，尺寸較小的照片會保留原尺寸。圖片只在你的裝置處理，不會上傳。</p>
  <p>要合併多張照片或將 PDF 轉成圖片？請用<a href={url('converter')}>常用檔案互轉器</a>。</p>
  <form onSubmit={convert} onChange={()=>{setResult('');setStatus('')}}>
   <fieldset disabled={busy}>
    <label>選擇照片（上限 15 MB）<input name="photo" required type="file" accept="image/jpeg,image/png,image/webp"/></label>
    <label>最長邊（像素）<select name="size" defaultValue="1600">{[800,1200,1600,2400,3200].map(n=><option key={n}>{n}</option>)}</select></label>
    <label>輸出格式<select value={format} onChange={e=>setFormat(e.target.value)}><option value="jpeg">JPG</option><option value="png">PNG</option><option value="webp">WebP</option><option value="pdf">PDF</option></select></label>
    <button className="btn" type="submit">開始轉檔</button>
   </fieldset>
   <div role="status">{status}</div>{result&&<a className="btn" download={'photo.'+format} href={result}>下載檔案</a>}
  </form>
  <h2>申辦文件要加註用途？</h2><p>使用<a href={url('aml','watermark')}>文件浮水印工具</a>加上「僅供申請加入 Uber Eats 商家」，記得避開姓名、證號與其他需辨識的欄位。</p>
  <p><a href={url('photos')}>了解免費餐點拍攝</a>　<a href={url('editing')}>如何更換菜單照片</a></p>
 </article>
}
