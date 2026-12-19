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
export type Geometry={sx:number;sy:number;sw:number;sh:number;width:number;height:number};
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));

/** Crop exactly to the selected aspect ratio, or fit the entire photo inside
 * the size bounds. Never stretch, pad or upscale the original image. */
export function geometry(w:number,h:number,preset:Preset,mode:CropMode,longest:number,pos:PhotoPosition):Geometry{
 if(!Number.isFinite(w)||!Number.isFinite(h)||w<1||h<1)throw Error('無法辨識圖片尺寸。');
 let sw=w,sh=h,sx=0,sy=0,tw=longest,th=longest;
 if(preset!=='custom'){
  ({width:tw,height:th}=photoPresets[preset]);
  if(mode==='crop'){
   const ratio=tw/th,zoom=clamp(pos.zoom,1,2);
   sw=Math.min(w,h*ratio)/zoom;sh=sw/ratio;
   sx=(w-sw)*clamp(pos.x,0,100)/100;sy=(h-sh)*clamp(pos.y,0,100)/100;
   // Integer dimensions in the 5:4 ratio, even when the photo is smaller.
   const unit=Math.min(tw/5,Math.floor(Math.min(sw/5,sh/4)+1e-8));
   return {sx,sy,sw,sh,width:unit>0?5*unit:Math.max(1,Math.floor(sw)),height:unit>0?4*unit:Math.max(1,Math.floor(sh))};
  }
 }
 const scale=Math.min(1,tw/sw,th/sh);
 return {sx,sy,sw,sh,width:Math.max(1,Math.round(sw*scale)),height:Math.max(1,Math.round(sh*scale))};
}

export function photoNotes(g:Geometry,preset:Preset):string[]{
 if(preset==='custom')return [];
 const {width,height}=photoPresets[preset],notes:string[]=[];
 if(g.width<320||g.height<320)notes.push('未達寬、高各 320 像素的最低規格，建議改用較高解析度原照。');
 if(Math.abs(g.width/g.height-1.25)>.003)notes.push('已保留全圖，長寬比不是建議的 5:4。平台可能再次裁切。');
 if(g.width<width||g.height<height)notes.push('實際輸出未達建議尺寸，未強制拉伸或放大。');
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
  if(type==='image/jpeg'){ctx.fillStyle='#fff';ctx.fillRect(0,0,g.width,g.height);}
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(img,g.sx,g.sy,g.sw,g.sh,0,0,g.width,g.height);
  if(!limit)return await blob(canvas,type,.9);
  // Maintain selected pixel dimensions while reducing JPEG quality if needed.
  for(const q of [.94,.88,.82,.76,.69,.6,.5,.4,.3]){
   const out=await blob(canvas,type,q);
   if(out.size<=photoLimit)return out;
  }
  throw Error('在保留此尺寸下仍超過 1.9 MB，請縮小圖片或更換原照。');
 }finally{canvas.width=canvas.height=1;}
}
