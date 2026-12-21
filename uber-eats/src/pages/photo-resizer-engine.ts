export const photoPresets={
 meal:{label:'餐點照',width:550,height:440},
 cover:{label:'封面照',width:2880,height:2304}
} as const;
export type Preset=keyof typeof photoPresets|'custom';
export type CropMode='crop'|'fit';
export type PhotoFormat='jpeg'|'png'|'webp'|'pdf';
export type PhotoPosition={x:number;y:number;zoom:number};
export const defaultPosition:PhotoPosition={x:50,y:50,zoom:1};
export const photoLimit=1_900_000;
export type Size={width:number;height:number};
export type CustomSize=Size & {locked:boolean;by:'width'|'height'|'percent'|'longest';value:number};
export type Geometry=Size & {sx:number;sy:number;sw:number;sh:number;dx:number;dy:number;dw:number;dh:number};
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));

/** For mixed-size batches keep each image's own aspect ratio. */
export function dimensions(w:number,h:number,c:CustomSize):Size{
 if(!c.locked)return {width:c.width,height:c.height};
 const k=c.by==='percent'?c.value/100:c.value/(c.by==='width'?w:c.by==='height'?h:Math.max(w,h));
 return {width:Math.max(1,Math.round(w*k)),height:Math.max(1,Math.round(h*k))};
}
export function allowed(s:Size){
 return [s.width,s.height].every(n=>Number.isInteger(n)&&n>0&&n<=8192)&&s.width*s.height<=16000000;
}
export function geometry(w:number,h:number,preset:Preset,mode:CropMode,custom:CustomSize,pos:PhotoPosition):Geometry{
 if(!Number.isFinite(w)||!Number.isFinite(h)||w<1||h<1)throw Error('無法辨識圖片尺寸。');
 const {width,height}=preset==='custom'?dimensions(w,h,custom):photoPresets[preset];
 if(!allowed({width,height}))throw Error('請將寬高設為 1 至 8192 的整數，總像素不超過 1600 萬。');
 const g={width,height,sx:0,sy:0,sw:w,sh:h,dx:0,dy:0,dw:width,dh:height};
 if(preset==='custom'&&custom.locked)return g;
 if(mode==='crop'){
  const ratio=width/height,zoom=clamp(pos.zoom,1,3);
  g.sw=Math.min(w,h*ratio)/zoom;g.sh=Math.min(h,w/ratio)/zoom;
  g.sx=(w-g.sw)*clamp(pos.x,0,100)/100;g.sy=(h-g.sh)*clamp(pos.y,0,100)/100;
 }else{
  // Fit the complete image inside an exact-size white canvas. Round only the image.
  const scale=Math.min(width/w,height/h);
  g.dw=Math.max(1,Math.round(w*scale));g.dh=Math.max(1,Math.round(h*scale));
  g.dx=Math.floor((width-g.dw)/2);g.dy=Math.floor((height-g.dh)/2);
 }
 return g;
}
export function photoNotes(g:Geometry,preset:Preset):string[]{
 const notes:string[]=[];
 if(g.dw<g.width||g.dh<g.height)notes.push('已保留整張照片，空白處補白。'+(preset==='custom'?'':'建議優先使用自動裁切，避免白邊影響審核。'));
 if(g.dw>g.sw+1||g.dh>g.sh+1)notes.push('這張照片需要放大，細節可能變模糊。建議使用解析度更高的原圖。');
 return notes;
}

function blob(canvas:HTMLCanvasElement,type:string,quality:number){
 return new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?.type===type?resolve(b):reject(Error('此裝置無法輸出此格式，請改用 JPG。')),type,quality));
}
export async function renderPhoto(img:HTMLImageElement,g:Geometry,format:PhotoFormat,limit:boolean){
 const canvas=document.createElement('canvas');
 try{
  canvas.width=g.width;canvas.height=g.height;
  const ctx=canvas.getContext('2d');
  if(!ctx)throw Error('裝置記憶體不足，請分批處理。');
  const type=format==='pdf'?'image/jpeg':'image/'+format;
  if(type==='image/jpeg'||g.dw<g.width||g.dh<g.height){ctx.fillStyle='#fff';ctx.fillRect(0,0,g.width,g.height);}
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(img,g.sx,g.sy,g.sw,g.sh,g.dx,g.dy,g.dw,g.dh);
  if(!limit)return await blob(canvas,type,.9);
  // Maintain selected pixel dimensions while reducing JPEG quality if needed.
  for(const q of [.94,.88,.82,.76,.69,.6,.5,.4,.3]){
   const out=await blob(canvas,type,q);
   if(out.size<=photoLimit)return out;
  }
  throw Error('在保留此尺寸下仍超過 1.9 MB，請縮小圖片或更換原照。');
 }finally{canvas.width=canvas.height=1;}
}
