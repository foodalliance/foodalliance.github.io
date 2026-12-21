// All document pixels stay in the browser. The PDF contains only re-encoded
// JPEGs and page geometry, never a source filename, metadata or unmarked layer.
export const maxBytes=5_000_000;
export const maxPages=10;
export const firstText='僅供申請加入UberEats商家';
export const officialText='僅供 Uber Eats 驗證使用';
export const defaults={x:50,y:50,size:5,alpha:30,angle:-20,color:'#ff0000'};
export type Mark=typeof defaults;
export type Sheet={file:File;mark:Mark};

export async function readPhoto(file:File){
 const h=new Uint8Array(await file.slice(0,12).arrayBuffer());
 const isImage=h[0]===0xff&&h[1]===0xd8&&h[2]===0xff ||
   h[0]===0x89&&h[1]===0x50&&h[2]===0x4e&&h[3]===0x47 ||
   String.fromCharCode(...h.slice(0,4),...h.slice(8,12))==='RIFFWEBP';
 if(!isImage)throw Error('請選 JPG、PNG 或 WebP 照片。PDF、TIFF、HEIC 無法在這裡加註。');
 const url=URL.createObjectURL(file);
 const img=new Image();
 try{
  img.src=url;
  await img.decode();
  if(!img.naturalWidth||!img.naturalHeight)throw Error();
  return img;
 }catch{throw Error('無法讀取這張照片。請確認檔案完整，或重新另存成 JPG 後再選。')}
 finally{URL.revokeObjectURL(url)}
}

function demo(g:CanvasRenderingContext2D,w:number,h:number){
 g.save();g.scale(w/1000,h/640);
 g.strokeStyle='#d0dbd2';g.lineWidth=2;g.strokeRect(28,28,944,584);
 g.fillStyle='#1c4535';g.font='bold 45px sans-serif';g.fillText('範例文件',83,126);
 g.fillStyle='#536359';g.font='29px sans-serif';g.fillText('位置示範，請勿送件',648,121);
 g.fillStyle='#e0eae4';g.fillRect(83,176,830,3);
 for(let i=0;i<4;i++){
  g.fillStyle='#adc2b7';g.fillRect(83,232+70*i,120,17);
  g.fillStyle='#dce7df';g.fillRect(240,232+70*i,[325,448,240,350][i],17);
 }
 g.strokeStyle='#ddb8b4';g.lineWidth=5;g.strokeRect(793,362,112,112);
 g.fillStyle='#b57b76';g.font='34px sans-serif';g.fillText('示意',815,429);
 g.restore();
}

export function paint(canvas:HTMLCanvasElement,img:HTMLImageElement|null,mark:Mark,text:string,limit:number){
 const w=img?.naturalWidth||1000,h=img?.naturalHeight||640;
 const scale=Math.min(1,limit/Math.max(w,h));
 canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
 const ctx=canvas.getContext('2d',{alpha:false});
 if(!ctx)throw Error('此裝置無法產生預覽，請換用其他瀏覽器。');
 const width=canvas.width,height=canvas.height;
 ctx.fillStyle='white';ctx.fillRect(0,0,width,height);
 if(img)ctx.drawImage(img,0,0,width,height);
 else demo(ctx,width,height);
 if(!text.trim())return;
 const rad=mark.angle*Math.PI/180;
 const sin=Math.abs(Math.sin(rad)),cos=Math.abs(Math.cos(rad));
 const size=width*mark.size/100;
 ctx.save();
 ctx.font='600 '+size+'px Arial, "PingFang TC", "Noto Sans TC", sans-serif';
 ctx.textBaseline='middle';ctx.textAlign='center';
 const tw=ctx.measureText(text).width+size*.28,th=size*1.4;
 const bw=tw*cos+th*sin,bh=tw*sin+th*cos;
 // Constrain the entire rotated line to the page, including on portrait photos.
 const ratio=Math.min(1,width*.978/bw,height*.978/bh);
 const clamp=(amount:number,extent:number,bounds:number)=>{
  const edge=extent*ratio/2+bounds*.009;
  return Math.max(edge,Math.min(bounds-edge,amount*bounds/100))
 };
 ctx.translate(clamp(mark.x,bw,width),clamp(mark.y,bh,height));
 ctx.rotate(rad);ctx.scale(ratio,ratio);
 ctx.globalAlpha=mark.alpha/100;ctx.fillStyle=mark.color;
 ctx.fillText(text,0,0);ctx.restore();
}

type JPEG={width:number;height:number;data:Blob};
function jpeg(canvas:HTMLCanvasElement,quality:number){
 return new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?.type==='image/jpeg'?resolve(b):reject(Error('無法輸出圖片，請改用較小的照片。')),'image/jpeg',quality));
}

// Plain PDF 1.4, one flattened JPEG per page. The byte offsets must reflect the
// actual binary length of each embedded JPEG, not a decoded string length.
export function makePDF(images:JPEG[]){
 const parts:BlobPart[]=[],offsets:number[]=[];
 const enc=new TextEncoder();
 let offset=0;
 function append(value:string|Blob){
  const data=typeof value==='string'?enc.encode(value):value;
  parts.push(data);offset+=data instanceof Blob?data.size:data.byteLength;
 }
 function object(n:number){offsets[n]=offset;append(n+' 0 obj\n')}
 append('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
 object(1);append('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
 object(2);append('<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] >>\nendobj\n');
 images.forEach(({width,height,data},i)=>{
  const n=3+3*i,scale=842/Math.max(width,height);
  const w=(width*scale).toFixed(3),h=(height*scale).toFixed(3);
  object(n);append('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+w+' '+h+'] /Resources << /XObject << /Photo '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>\nendobj\n');
  object(n+1);append('<< /Type /XObject /Subtype /Image /ColorSpace /DeviceRGB /BitsPerComponent 8 /Width '+width+' /Height '+height+' /Filter /DCTDecode /Length '+data.size+' >>\nstream\n');
  append(data);append('\nendstream\nendobj\n');
  const draw='q '+w+' 0 0 '+h+' 0 0 cm /Photo Do Q\n';
  object(n+2);append('<< /Length '+draw.length+' >>\nstream\n'+draw+'endstream\nendobj\n');
 });
 const start=offset;
 append('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
 for(const pos of offsets.slice(1))append(String(pos).padStart(10,'0')+' 00000 n \n');
 append('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
 return new Blob(parts,{type:'application/pdf'});
}

export async function prepareFile(sheets:Sheet[],text:string,pdf:boolean,signal:AbortSignal){
 if(!text.trim()||!sheets.length)throw Error('請先選取照片並填寫用途文字。');
 const pages:JPEG[]=[];
 const canvas=document.createElement('canvas');
 const budget=Math.floor((maxBytes-18000)/sheets.length);
 try{
  for(const page of sheets){
   signal.throwIfAborted();
   const img=await readPhoto(page.file);
   try{
    let result:Blob|undefined;
    for(const [size,quality] of [[3600,.94],[3000,.88],[2480,.82],[2200,.76],[1850,.72],[1600,.68]]){
     signal.throwIfAborted();
     paint(canvas,img,page.mark,text.trim(),size);
     result=await jpeg(canvas,quality);
     if(result.size<=budget)break;
    }
    if(result)pages.push({data:result,width:canvas.width,height:canvas.height});
   }finally{img.removeAttribute('src');canvas.width=canvas.height=1}
  }
  signal.throwIfAborted();
  const result=pdf?makePDF(pages):pages[0].data;
  if(result.size>maxBytes)throw Error('輸出仍超過 5 MB。請用較小的照片重試，勿為了縮檔刪除必要頁面。');
  return result;
 }finally{canvas.width=canvas.height=1}
}
