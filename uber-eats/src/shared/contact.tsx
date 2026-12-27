'use client';
import {useEffect,useState,useRef, type FormEvent, type ReactNode} from 'react';
import {Copy, Phone, X} from 'lucide-react';
import {LineIcon} from './art';
import {dial,signup,image,LINE_URL,CONTACT_PHONE,PHONE_TIMES,PHONE_RE,normalizePhone,url} from '../site';

// Optional event hooks never contain a name, phone number, or message.
export function event(name:string,intent?:LineIntent){
 const root=window as Window & { dataLayer?: Array<{event:string;line_intent?:LineIntent;contact_source?:string}> };
 const contactSource=document.getElementById('root')?.dataset.page;
 const fromSupport=contactSource==='merchantHelp'||contactSource==='signupContact'||contactSource==='paymentTrace';
 const detail=fromSupport&&['click_line','click_phone','support_phone'].includes(name)?{contact_source:contactSource}:{};
 try{(root.dataLayer ||= []).push({event:name,...(intent?{line_intent:intent}:{}),...detail})}catch{}
}
export type ContactType='form'|'proof'|null;

type LineIntent='signup'|'documents'|'photos'|'callback'|'consult';
export function LineLink({children,variant='line',intent='consult',inline=false}:{
 children?:ReactNode;variant?:string;intent?:LineIntent;inline?:boolean
}){
 return <a href={LINE_URL} target="_blank" rel="noopener noreferrer" data-line={intent}
   onClick={()=>event('click_line',intent)} className={inline?'text-link line-text':'btn '+variant}>
   {!inline&&<LineIcon/>}{children||'加 LINE 免費諮詢'}
   {!inline&&<span className="sr-only">（開啟 LINE）</span>}
 </a>
}

export function PhoneLink({signup=false,compact=false}:{signup?:boolean;compact?:boolean}){
 return <a className="phone-link" title={compact?CONTACT_PHONE:undefined} href={dial(CONTACT_PHONE)} onClick={()=>event('click_phone')}>
   <Phone aria-hidden="true" size={20}/>{signup&&!compact?'申辦諮詢':'電話諮詢'} <strong className={compact?'sr-only':undefined}>{CONTACT_PHONE}</strong>
 </a>
}

function LinePanel(){
 useEffect(()=>{
   event('view_line_proof');
   if(window.matchMedia('(min-width: 761px)').matches)event('view_line_qr');
 },[]);
 return <div className="line-panel">
   <figure className="proof-figure">
     <a className="proof-link" href={image(signup.proof)} target="_blank" rel="noopener noreferrer" aria-label="開啟 LINE 帳號原始截圖">
      <img className="proof-shot" src={image(signup.proof)} width="461" height="793" alt={'UberEats 全台餐廳申請窗口，LINE 個人檔案顯示好友人數 '+signup.snapshot}/>
     </a>
     <figcaption>點圖放大 LINE 帳號截圖</figcaption>
   </figure>
   <div className="line-details">
   <h2 id="dialog-title">確認 LINE 申辦窗口</h2>
   <p className="proof-description">截圖當時有 <strong>{signup.snapshot}</strong> 位好友。<br/>最新人數及活動以 LINE 為準。</p>
   <img className="qr" src={image(signup.qr)} width="220" height="220" alt="商家申辦專員的 LINE 加好友 QR Code"/>
   <p className="scan-label">掃描 QR Code 加入好友</p>
   <LineLink variant="line wide">開啟 LINE 聊天</LineLink>
   <p className="line-help">先告訴專員店名和營業地區即可。</p>
   </div>
 </div>
}

// GitHub Pages does not have a lead database. Prepare a local draft for the
// merchant to send in the chat. Do not put personal data into a URL.
function RequestForm({done,setDone}:{done:boolean;setDone:(done:boolean)=>void}){
 const [slot,setSlot]=useState<string>(PHONE_TIMES[0]);
 const [draft,setDraft]=useState('');
 const [status,setStatus]=useState('');
 const [error,setError]=useState('');
 const area=useRef<HTMLTextAreaElement>(null);
 const phone=useRef<HTMLInputElement>(null);
 useEffect(()=>{if(done)area.current?.focus()},[done]);
 function prepare(e:FormEvent<HTMLFormElement>){
   e.preventDefault();
   const values=new FormData(e.currentTarget);
   const field=(key:string)=>String(values.get(key)||'').trim();
   const number=normalizePhone(field('phone'));
   if(!field('shop')||!field('contact')||field('district').length<2){
     setError('請填寫店名、所在地和聯絡人。');return;
   }
   if(!PHONE_RE.test(number)){setError('請填寫 09 開頭的 10 位手機號碼。');phone.current?.focus();return}
   setDraft([
     '專員您好，我想了解 Uber Eats 商家申辦，請協助回電。',
     '店家：'+field('shop')+'（'+field('district')+'）',
     '聯絡人：'+field('contact'), '手機：'+number, '方便接聽的時段：'+slot
   ].join('\n'));
   setError('');setStatus('');setDone(true);
 }
 async function copy(){
   try{
     await navigator.clipboard.writeText(draft);
     setStatus('已複製。請開啟 LINE，貼上訊息並傳送給專員。');
     event('copy_callback_message');
   }catch{
     area.current?.focus();area.current?.select();
     setStatus('請長按複製上方內容，再開啟 LINE 貼上傳送。');
   }
 }
 return <div className="callback">
   <h2 id="form-title">{done?'把預約訊息傳給專員':'用 LINE 留言請專員回電'}</h2>
   <form onSubmit={prepare} method="dialog" hidden={done}>
    <p className="intro">我們協助店家申辦與上架，外送平台服務由 Uber Eats 提供。此處只產生草稿，請到 LINE 貼上並傳送。</p>
    <div className="form-fields">
      <label>店家名稱<input name="shop" autoComplete="organization" placeholder="店名或籌備中的品牌" required maxLength={80}/></label>
      <label>店家所在地<input name="district" autoComplete="address-level2" placeholder="例：桃園市中壢區" required minLength={2} maxLength={100}/></label>
      <label>聯絡人<input name="contact" autoComplete="name" placeholder="怎麼稱呼你" required maxLength={50}/></label>
      <label>聯絡手機<input ref={phone} name="phone" autoComplete="tel" type="tel" inputMode="tel" placeholder="09xx xxx xxx" required maxLength={24} onChange={()=>setError('')}/></label>
    </div>
    <fieldset><legend>方便接聽的時段</legend>
     <div className="times">{PHONE_TIMES.map(t=><label key={t}><input type="radio" checked={slot===t} onChange={()=>setSlot(t)} value={t} name="slot"/><span>{t}</span></label>)}</div>
    </fieldset>
    {error&&<p role="alert" className="field-error">{error}</p>}
    <button type="submit" className="btn dark wide">產生 LINE 預約訊息</button>
    <p className="small">本站不儲存預約草稿，詳見<a href={url('privacy')} rel="noopener noreferrer" target="_blank" aria-label="隱私權政策（另開分頁）">隱私權政策</a>。已送件請看<a href={url('applicationTime')}>進度說明與詢問範本</a>，不用再預約。</p>
   </form>
   {done&&<div className="draft-review">
     <p>確認後，請複製到 LINE 貼上傳送。</p>
     <textarea aria-label="預約訊息" value={draft} rows={7} readOnly ref={area}/>
     <button className="btn dark wide" onClick={copy}><Copy size={18}/>複製預約訊息</button>
     <p role="status">{status||'尚未傳送。請確認手機號碼與方便接聽的時段。'}</p>
     <LineLink variant="line wide" intent="callback">開啟 LINE 聊天</LineLink>
     <button type="button" className="text-link" onClick={()=>setDone(false)}>修改預約資料</button>
   </div>}
 </div>
}

export function ContactDialog({type,close:onDismiss}:{type:ContactType;close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 const [done,setDone]=useState(false);
 function close(){setDone(false);onDismiss()}
 useEffect(()=>{
    const el=ref.current;
    if(!el)return;
    if(type){
      if(!el.open)el.showModal();
      el.scrollTop=0;
      document.body.classList.add('no-scroll');
    }else{
      if(el.open)el.close();
      document.body.classList.remove('no-scroll');
    }
    return ()=>document.body.classList.remove('no-scroll');
 },[type]);
 return <dialog ref={ref} aria-labelledby={type==='form'?'form-title':'dialog-title'} className={'contact-dialog '+(type==='proof'?'profile-dialog':done?'compact':'')} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}}>
   <div className="dialog-inner">
    <button className="icon-btn dismiss" aria-label="關閉" onClick={close}><X size={22}/></button>
    {type==='form'&&<RequestForm done={done} setDone={setDone}/>}
    {(type==='proof')&&<LinePanel/>}
   </div>
 </dialog>
}
