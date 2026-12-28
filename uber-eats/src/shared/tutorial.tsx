import {useEffect, useRef, useState, type ReactNode} from 'react';
import {ArrowDown, ArrowRight, ChevronDown, Laptop, List, Phone, Tablet, ZoomIn} from 'lucide-react';
import {dial,image, pages, SUPPORT_PHONE, url} from '../site';
import {PhotoViewer} from './guide-viewer';

type Tool='frontdesk'|'backend';
const tools={
 frontdesk:{title:'接單前台',name:'Uber Eats Orders',icon:Tablet,task:'接訂單、看備餐時間',account:'用平板手冊或通知信提供的接單帳號',heading:'平板登入與開通',action:'從連 Wi-Fi 開始',shortcut:'怎麼打電話開通？',target:'activate',alt:'接單前台的「訂單」畫面，右上角顯示營業中，左側為準備中，右側為已備妥。'},
 backend:{title:'商家後台',name:'Uber Eats Manager',icon:Laptop,task:'改菜單、查帳款',account:'用簽約或獲邀管理門市的電子信箱',heading:'登入與店務管理',action:'看首次登入步驟',shortcut:'已登入，能做什麼？',target:'features',alt:'商家後台的「首頁」，左側可選價目表、付款、使用者及設定，右側為今日摘要與快速行動。'}
};

export function SupportPhone(){
 return <a className="support-phone" href={dial(SUPPORT_PHONE)} aria-label={'撥打 Uber Eats 商家客服 '+SUPPORT_PHONE}>
  <Phone size={21} strokeWidth={2.1}/>{SUPPORT_PHONE}
 </a>
}

export function ToolComparison({current}:{current:Tool}){
 return <div className="tool-compare">
   <div className="wrap tool-compare-inner">
    <h2>前台、後台<br/>怎麼分？</h2>
    {(['frontdesk','backend'] as const).map(id=>{
      const t=tools[id];
      return <a key={id} href={current===id?'#login':url(id)} className="tool-pick">
        <span className="tool-icon"><t.icon aria-hidden="true" size={25} strokeWidth={1.9}/></span>
        <div><h3>{t.title}<span>{t.task}</span></h3><p>{t.account}</p></div>
        <ArrowRight aria-hidden="true" size={19}/>
      </a>
    })}
   </div>
 </div>
}

// Keep deep links stable even before the screenshots above them have loaded.
export const imageSizes:Record<string,[number,number]>={
 'aml/manager/bank.png':[847,735], 'aml/manager/bank-fields.png':[881,491],
 'aml/manager/invoice.png':[1009,681], 'aml/manager/invoice-fields.png':[1009,681],
 'aml/manager/documents-1.png':[800,526], 'aml/manager/documents-2.png':[800,526],
 'aml/manager/documents-3.png':[800,526], 'aml/examples/etax.png':[2560,1347],
 'aml/examples/findbiz.png':[2560,1347], 'aml/examples/identity.png':[1244,454],
 'aml/examples/account.png':[1257,455], 'aml/examples/tax.jpg':[550,763],
 'aml/examples/business.jpg':[959,1280], 'aml/examples/company.jpg':[867,1236],
 'aml/examples/branch.jpg':[904,1280],
 'frontdesk/orders.png':[637,498], 'frontdesk/login.jpg':[824,651], 'frontdesk/first-order.png':[1068,543],
 'frontdesk/operations/availability.jpg':[1093,817], 'frontdesk/operations/stock-options.jpg':[1126,781],
 'frontdesk/operations/weekly-hours.jpg':[2048,1536], 'frontdesk/operations/holiday-hours.jpg':[2048,1536],
 'frontdesk/operations/busy.jpg':[2048,1536], 'frontdesk/operations/pause.jpg':[2048,1536],
 'frontdesk/operations/orders-summary.png':[980,235], 'frontdesk/operations/printer.jpg':[960,600],
 'frontdesk/operations/settings.png':[1895,907],
 'two-step/request.webp':[280,161],
 'two-step/mail.webp':[272,185],
 'two-step/option.webp':[348,180],
 'two-step/done.webp':[295,42],
 'two-step/security.webp':[301,124],
 'two-step/choose.webp':[296,149],
 'two-step/create.webp':[307,150],
 'two-step/saved.webp':[651,270],
 'two-step/manage.webp':[651,414],
 'two-step/sms.webp':[339,180],
 'backend/dashboard.png':[941,744], 'backend/welcome.jpg':[1189,1280], 'backend/login.png':[1056,647],
 'backend/users.jpg':[768,474], 'backend/browser.png':[365,715], 'menu/price.png':[1094,870],
 'menu/hours.png':[945,842], 'menu/dish.png':[1092,601],
 'menu/brunch/overview.webp':[1300, 892],
 'menu/brunch/start.webp':[780, 516],
 'menu/brunch/hours.webp':[780, 1054],
 'menu/brunch/categories.webp':[780, 700],
 'menu/brunch/item.webp':[780, 1060],
 'menu/brunch/add.webp':[780, 880],
 'menu/brunch/group.webp':[780, 1080],
 'menu/brunch/attach.webp':[780, 792],
 'menu/brunch/general.webp':[780, 736],
 'menu/brunch/price.webp':[780, 1354],
 'menu/brunch/qty.webp':[780, 1352],
 'menu/brunch/regular.webp':[780, 1072],
 'menu/brunch/rules.webp':[780, 1004],
 'menu/brunch/photo.webp':[780, 896],
};
export function TutorialImage({file,alt,caption,device,focus,staticImage}:{staticImage?:boolean;file:string;alt:string;caption:string;focus?:[number,number];device?:Tool|'operations'}){
 const [open,setOpen]=useState(false);
 const src=image(file);
 const [width,height]=imageSizes[file]||[];
 const screen=<span className="tutorial-screen"><img alt={alt} src={src} width={width} height={height} loading={device?'eager':'lazy'} fetchPriority={device?'high':'auto'}/></span>;
 if(staticImage)return <figure className={device?'tool-device device-'+device:'tutorial-image'}>
   {screen}
   {!device&&<figcaption>{caption}</figcaption>}
 </figure>;
 return <>
  <button type="button" aria-label={'放大'+caption} aria-haspopup="dialog"
    className={device?'tool-device device-'+device:'tutorial-image'}
    onClick={()=>setOpen(true)}>
    {screen}
    <span className="tutorial-enlarge"><ZoomIn size={18}/>{!device&&caption}</span>
  </button>
  {open&&<PhotoViewer startFit photos={[{title:caption,src,credit:caption,description:alt,focus}]} close={()=>setOpen(false)}/>}
 </>
}

export type Lesson={level?:string;id:string;short:string;heading:string;body:ReactNode};
const number=(i:number)=>String(i+1).padStart(2,'0');

function LessonIndex({lessons}:{lessons:Lesson[]}){
 const [current,setCurrent]=useState(0);
 const [expanded,expand]=useState(false);
 const panel=useRef<HTMLElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
   const sections=lessons.map(({id})=>document.getElementById(id)!);
   const update=()=>{
     const offset=(document.querySelector('header')?.getBoundingClientRect().height||0)+110;
     let index=0;
     sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<=offset)index=i});
     setCurrent(index);
   };
   const dismiss=(e:Event)=>{if(!panel.current?.contains(e.target as Node))expand(false)};
   update();
   window.addEventListener('scroll',update,{passive:true});
   window.addEventListener('resize',update);
   document.addEventListener('pointerdown',dismiss);
   document.addEventListener('focusin',dismiss);
   return ()=>{
     window.removeEventListener('scroll',update);
     window.removeEventListener('resize',update);
     document.removeEventListener('pointerdown',dismiss);
     document.removeEventListener('focusin',dismiss);
   };
 },[lessons]);
 // Follow long outlines on small laptop screens without moving the article.
 useEffect(()=>{
   const nav=panel.current;
   const active=nav?.querySelector('a[aria-current]');
   if(!nav||!active||window.getComputedStyle(nav).overflowY!=='auto')return;
   const item=active.getBoundingClientRect(),box=nav.getBoundingClientRect();
   if(item.bottom>box.bottom)nav.scrollTop+=item.bottom-box.bottom;
   else if(item.top<box.top)nav.scrollTop=current?nav.scrollTop+item.top-box.top:0;
   else if(current===0)nav.scrollTop=0;
 },[current]);
 return <aside className="lesson-index" ref={panel} aria-label="本頁教學目錄"
   onKeyDown={e=>{if(e.key==='Escape'&&expanded){expand(false);trigger.current?.focus()}}}>
   <h2>教學目錄</h2>
   <button type="button" className="lesson-toggle" aria-controls="lesson-list" aria-expanded={expanded} ref={trigger} onClick={()=>expand(!expanded)}>
    <List size={19}/><span>教學目錄</span><strong>{lessons[current].level===''?'':(lessons[current].level??number(current))+'　'}{lessons[current].short}</strong><ChevronDown size={17}/>
   </button>
   <ol id="lesson-list" className={expanded?'expanded':''}>
    {lessons.map(({id,short},i)=><li key={id}>
     <a href={'#'+id} aria-current={i===current?'location':undefined} onClick={()=>expand(false)}>
      {lessons[i].level!==''&&<b>{lessons[i].level??number(i)}</b>}{short}
     </a>
    </li>)}
   </ol>
 </aside>
}

export function Tutorial({tool,lead,lessons}:{tool:Tool;lead:string;lessons:Lesson[]}){
 const info=tools[tool];

 return <>
  <section className="tutorial-hero">
   <div className="wrap crumb" aria-label="導覽路徑"><a href={url('home')}>申辦首頁</a><span aria-hidden="true">／</span><a href={url('guides')}>操作教學</a><span aria-hidden="true">／</span><span>{pages[tool].label}</span></div>
   <div className="wrap tutorial-top">
    <div className="tutorial-title">
      <span className="eyebrow"><info.icon size={22}/>{info.name}</span>
      <h1>{info.title}<br/><span>{info.heading}</span></h1>
      <p>{lead}</p>
      <div className="learn-actions">
       <a href={'#'+lessons[0].id} className="btn dark">{info.action}<ArrowDown size={18}/></a>
       <a href={'#'+info.target} className="text-link">{info.shortcut}</a>
      </div>
    </div>
    <div className="device-stage">
      <TutorialImage file={pages[tool].cover} alt={info.alt} caption={info.title+'主畫面'} device={tool}/>
      <svg className="device-lines" viewBox="0 0 74 78" fill="none" aria-hidden="true"><path d="M12 31 18 7M32 42 55 18M42 62 68 56" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/></svg>
    </div>
   </div>
  </section>
  <ToolComparison current={tool}/>
  <LessonGuide lessons={lessons} next={tool==='frontdesk'?'operations':'editing'}/>
 </>
}

const recommendations={
 operations:['接著看接單操作','怎麼排店休、設定售完、查當日訂單？'],
 backend:['接著看後台教學','怎麼登入後台、查報表和對帳？'],
 editing:['接著看菜單編輯','怎麼改售價、設加料和調整供應時段？']
};
export function LessonGuide({lessons,next}:{lessons:Lesson[];next:keyof typeof recommendations}){
 const [label,heading]=recommendations[next];
 return <div className="wrap tutorial-content">
   <LessonIndex lessons={lessons}/>
   <div className="lessons">
    {lessons.map((lesson,i)=><section className="lesson" id={lesson.id} aria-labelledby={lesson.id+'-title'} key={lesson.id} tabIndex={-1}>
     <div className="lesson-heading">
      <h2 id={lesson.id+'-title'}>{lesson.level!==''&&<span aria-hidden="true">{lesson.level??number(i)}</span>}{lesson.heading}</h2>
     </div>
     {lesson.body}
    </section>)}
    <a className="next-tutorial" href={url(next)}>
     <span><small>{label}</small><strong>{heading}</strong></span>
     <ArrowRight size={26}/>
    </a>
   </div>
  </div>
}
