'use client';
import { useEffect, useRef, useState, useLayoutEffect, useCallback, type ReactNode } from 'react';
import { X, ZoomIn, ZoomOut } from 'lucide-react';

export function Overlay({ label, close, className, children }:{
 label:string; close:()=>void; className:string; children:ReactNode;
}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
   const modal=ref.current!;
   const target=document.activeElement;
   modal.showModal();
   document.body.classList.add('no-scroll');
   return ()=>{
     modal.close(); document.body.classList.remove('no-scroll');
     if(target instanceof HTMLElement)target.focus({preventScroll:true});
   };
 },[]);
 return <dialog aria-label={label} className={'contact-dialog learning-dialog '+className} ref={ref}
   onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}}>
    <div className="learning-inner">{children}</div>
 </dialog>
}

export interface GuidePhoto { title:string; src:string; credit:string; description:string; alt?:string; focus?:[number,number] }
export function PhotoViewer({photos,initial=0,close,select,startFit=false}:{
 photos:GuidePhoto[]; initial?:number;startFit?:boolean;close:()=>void;select?:(id:number)=>void;
}){
 const [index,setIndex]=useState(initial);
 const [zoom,setZoom]=useState(()=>!startFit&&typeof window!=='undefined'&&window.matchMedia('(max-width: 760px)').matches);
 const photo=photos[index];
 const viewport=useRef<HTMLDivElement>(null);
 // Place the relevant controls in view, without modifying the official image.
 const position = useCallback(()=>{
   const area=viewport.current;
   if(!area) return;
   const offsets:Record<string,number[]>={概覽:[0,.065],圖文:[.155,.25],價格:[.164,.2],時段:[.232,.365],客製:[.594,.202],店家回饋:[.288,0]};
   const [x,y]=offsets[photo.title]||[0,0];
   if(!zoom){area.scrollTo(0,0);return}
   if(photo.focus){
     const [fx,fy]=photo.focus;
     area.scrollTo(fx*area.scrollWidth-area.clientWidth/2,fy*area.scrollHeight-area.clientHeight/2);
     return;
   }
   const left=Math.min(x*area.scrollWidth, Math.max(0,(x+.185)*area.scrollWidth-area.clientWidth/2));
   const top=Math.min(y*area.scrollHeight, Math.max(0,(y+.22)*area.scrollHeight-area.clientHeight/2));
   area.scrollTo(left,top);
 },[zoom,photo.title,photo.focus]);
 useLayoutEffect(()=>{position()},[position]);
 function flip(i:number){
   setIndex(i);select?.(i);
 }
 return <Overlay className="image-dialog" label={photo.credit} close={close}>
   <div className="image-head"><strong>{photo.credit}</strong>
     <button className="icon-btn" aria-label="關閉圖片" onClick={close}><X size={22}/></button>
   </div>
   {photos.length>1&&<div className="image-picks" role="group" aria-label="選擇教學畫面">
     {photos.map((p,i)=><button key={p.src} aria-pressed={i===index} onClick={()=>flip(i)}>{p.title}</button>)}
   </div>}
   <div className="image-viewport" ref={viewport}>
     <button data-topic={photo.title} className={'image-enlarge'+(startFit?' tutorial-full':'')+(zoom?' zoomed':'')} onClick={()=>setZoom(!zoom)} aria-label={zoom?'點圖顯示全圖':'點圖放大細節'}>
       <img key={photo.src} onLoad={position} src={photo.src} alt={photo.alt??photo.title+'原始截圖'}/>
     </button>
   </div>
   <div className="image-tools">
     {zoom&&<span className="pan-hint">滑動畫面查看其他位置</span>}
     <p>{photo.description}</p>
     <div>
     <button onClick={()=>setZoom(!zoom)}>{zoom?<ZoomOut size={18}/>:<ZoomIn size={18}/>}{zoom?'顯示全圖':'放大細節'}</button></div>
   </div>
 </Overlay>
}
