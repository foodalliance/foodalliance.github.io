import {useEffect, useRef, useState} from 'react';
import {Check, Link2} from 'lucide-react';
import {url,type Page} from '../site';
import type {Lesson} from './tutorial';

export function CopyLesson({lesson,page,href}:{href?:string;lesson:Pick<Lesson,'short'|'id'>;page:Page}){
 const [result,show]=useState<'idle'|'copied'|'manual'>('idle');
 const field=useRef<HTMLInputElement>(null);
 const link=()=>new URL(href??url(page,lesson.id),window.location.origin).href;
 useEffect(()=>{
  if(result==='copied'){
   const timer=window.setTimeout(()=>show('idle'),2200);
   return ()=>window.clearTimeout(timer);
  }
  if(result==='manual'){field.current?.focus();field.current?.select()}
 },[result]);
 async function copy(){
  try{await navigator.clipboard.writeText(link());show('copied')}
  catch{show('manual')}
 }
 return <div className="copy-lesson">
  <button type="button" title={href?'複製單篇教學連結':lesson.id?'複製這一段的連結':'複製文章連結'} aria-label={'複製「'+lesson.short+'」的連結'} onClick={copy}>
   {result==='copied'?<Check size={18}/>:<Link2 size={18}/>}<span>複製連結</span>
  </button>
  <span role="status">{result==='copied'&&'已複製連結'}</span>
  {result==='manual'&&<label>請長按複製連結<input ref={field} readOnly value={link()} onFocus={e=>e.target.select()} onBlur={()=>show('idle')} onKeyDown={e=>{if(e.key==='Escape')e.currentTarget.blur()}}/></label>}
 </div>
}
