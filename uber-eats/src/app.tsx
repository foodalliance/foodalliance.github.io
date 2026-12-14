'use client';
import {useEffect,useState,useRef,type MouseEvent, type ComponentType} from 'react';
import {Menu,X,Phone,ZoomIn} from 'lucide-react';
import {Logo} from './shared/art';
import {ContactDialog, LineLink, PhoneLink, event, type ContactType} from './shared/contact';
import {LINE_URL, OPERATOR, image, pages, pageKeys, url, type Page} from './site';
import type {ActionProps} from './shared/types';
import Home from './pages/home';
import Join from './pages/getting-started';
import Photos from './pages/food-photos';
import MenuPage from './pages/menu';
import Frontdesk from './pages/frontdesk';
import OrderManagement from './pages/order-management';
import Backend from './pages/backend';
import MenuEditing from './pages/menu-editing';
import AMLDocuments from './pages/aml-documents';
import FAQ from './pages/faq';
import PrivacyPolicy from './pages/privacy-policy';
const screens:Record<Page,ComponentType<ActionProps>>={home:Home,join:Join,photos:Photos,menu:MenuPage,frontdesk:Frontdesk,operations:OrderManagement,backend:Backend,editing:MenuEditing,aml:AMLDocuments,faq:FAQ,privacy:PrivacyPolicy};
const guidePages=pageKeys.filter(key=>key!=='privacy');
type NavItem={title:string;href:string;extra?:boolean;page?:Page};
const navigation:NavItem[]=[
 ...guidePages.filter(key=>key!=='home'&&key!=='faq').map(page=>({page,title:pages[page].label,href:url(page)})),
 {title:'準備清單',href:url('home','prepare'),extra:true},
 {title:'店家回饋',href:url('home','feedback'),extra:true},
 {title:pages.faq.label,href:url('faq'),page:'faq'}
];

export function App({page}:{page:Page}){
 const Screen=screens[page];
 const policy=page==='privacy';
 const tutorial=page==='frontdesk'||page==='operations'||page==='backend'||page==='editing'||page==='aml';
 const [mobileNav,setMobileNav]=useState(false);
 const [contact,setContact]=useState<ContactType>(null);
 const [sticky,setSticky]=useState(false);
 const actionBar=useRef<HTMLDivElement>(null);
 const footerActions=useRef<HTMLDivElement>(null);
 const counted=useRef(false);
 useEffect(()=>{if(!counted.current){counted.current=true;if(page==='home')event('page_view')}},[page]);
 const header=useRef<HTMLElement>(null);
 const toggle=useRef<HTMLButtonElement>(null);
 const open=(type:ContactType)=>{setMobileNav(false);setContact(type);if(type==='form')event('open_callback_form')};
 const apply=()=>open('form');
 const proof=()=>open('proof');
 const showForm=(e:MouseEvent<HTMLAnchorElement>)=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();apply();
 };
 useEffect(()=>{
   // A tap on an application link can precede hydration on a slow connection.
   const handleLink=()=>{
     if(window.location.hash!=='#apply')return;
     const {pathname,search}=window.location;
     history.replaceState(history.state,'',pathname+search);
     setMobileNav(false);
     setContact('form');
     event('open_callback_form');
   };
   window.addEventListener('hashchange',handleLink);
   handleLink();
   return ()=>window.removeEventListener('hashchange',handleLink);
 },[]);
 useEffect(()=>{
  const scroll=()=>{
    const top=footerActions.current?.getBoundingClientRect().top??Infinity;
    setSticky((actionBar.current?.getBoundingClientRect().bottom??0)<70&&top>window.innerHeight-56);
  };
  const outside=(e:PointerEvent)=>{if(!header.current?.contains(e.target as Node))setMobileNav(false)};
  const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'&&mobileNav){setMobileNav(false);toggle.current?.focus()}};
  scroll();
  window.addEventListener('scroll',scroll,{passive:true});
  window.addEventListener('resize',scroll);
  document.addEventListener('pointerdown',outside);
  document.addEventListener('keydown',escape);
  return ()=>{window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)};
 },[mobileNav]);

 return <>
   <a className="skip" href="#primary">跳到主要內容</a>
   <header className="site-header" ref={header}>
     <div className="wrap header-content">
       <div onClick={()=>setMobileNav(false)}><Logo/></div>
       <nav id="nav" aria-label="主要導覽" className={mobileNav?'open':''}>
         {navigation.map(item=>
           <a key={item.href} className={item.extra?'extra-nav':item.page==='menu'?'overview-link':''} href={item.href} aria-current={item.page===page?'page':undefined} onClick={()=>setMobileNav(false)}>{item.title}</a>
         )}
       </nav>
       <div className="header-end">
         <a href="#apply" onClick={showForm} className="btn dark header-cta">{tutorial?'申辦諮詢':'免費諮詢'}</a>
         <button className="icon-btn nav-toggle" aria-expanded={mobileNav} aria-label={mobileNav?'關閉選單':'開啟選單'} aria-controls="nav" ref={toggle} onClick={()=>setMobileNav(v=>!v)}>{mobileNav?<X/>:<Menu/>}</button>
       </div>
     </div>
   </header>
   <main id="primary">

     <noscript><div id="apply" className="wrap no-script">請直接<a className="text-link" href={LINE_URL}>加入 LINE</a> 或使用 <PhoneLink signup={tutorial}/>。</div></noscript>
     {page!=='home'&&!tutorial&&<div className="wrap crumb" aria-label="導覽路徑"><a href={url('home')}>申辦首頁</a><span aria-hidden="true">／</span><span>{pages[page].label}</span></div>}
     <Screen actionBar={actionBar} showForm={showForm} proof={proof}/>
     {page!=='home'&&!policy&&<div className="wrap related" role="navigation" aria-label="相關主題">
       <h2>接著了解</h2>
       <div>{guidePages.filter(k=>k!==page).map(k=><a key={k} href={url(k)}>{pages[k].label}</a>)}</div>
     </div>}
     {!policy&&<section id="line" className="closing" aria-labelledby="line-title">
       <div className="wrap closing-wrap">
        <div className="closing-content">
         <span className="eyebrow">LINE 好友 12,000+</span>
         <h2 id="line-title">{tutorial?'新店申辦，找專員協助':'想加入？直接找專員'}</h2>
         <p>{tutorial?<>還沒申辦或想新增分店？傳店名和地區給專員。已送件的店家免重複申請，平板開通請找<a className="support-jump" href={url('frontdesk','activate')}>商家客服</a>。</>:'傳來店名和地區，專員就能幫你確認方案。已經送件的店家可直接詢問進度，免重複申請。'}</p>
         <div ref={footerActions} className="actions">
          <LineLink/>
          <a href="#apply" className="btn white" onClick={showForm}><Phone size={21}/>預約專人回電</a>
         </div>
         <PhoneLink signup={tutorial}/>
         <p className="proof-caption">截圖當時有 12,055 位好友，最新人數及活動以 LINE 頁面為準。</p>
        </div>
        <button className="profile-visual" aria-label="放大 LINE 好友人數截圖" aria-haspopup="dialog" onClick={proof}>
          <span className="profile-phone">
            <img src={image('proof/line-friends.jpg')} width="461" height="793" loading="lazy" alt="LINE 申辦窗口原始截圖，好友人數 12,055"/>
          </span>
          <span className="photo-zoom"><ZoomIn size={20}/></span>
        </button>
       </div>
     </section>}
   </main>
   <footer id="footer">
    <div className="wrap">
     <div className="foot-top">
      <Logo/>
      <div className="foot-links">
       <a href={LINE_URL} target="_blank" rel="noopener noreferrer" onClick={()=>event('click_line')}>加 LINE 諮詢</a>
       <a href="#apply" onClick={showForm}>預約專人回電</a>
       <PhoneLink signup={tutorial}/>
      </div>
     </div>
     <div className="foot-pages" role="navigation" aria-label="網站分頁">
      {guidePages.map(key=><a href={url(key)} key={key} aria-current={key===page?'page':undefined}>{pages[key].label}</a>)}
     </div>
     <div className="foot-bottom">
      <p>本站由 Uber Eats 合作通路夥伴營運，非 Uber Eats 官方網站。平板借用及拍攝安排請洽專員。費用、審核結果及上線時間以合約與平台通知為準。</p>
      <a href="#primary">回到頂端</a>
     </div>
     <small className="foot-legal">
      <span>© 2026 {OPERATOR}</span>
      <span>All Rights Reserved<a href={url('privacy')} aria-current={policy?'page':undefined}>{pages.privacy.label}</a></span>
     </small>
    </div>
   </footer>
   {!policy&&!tutorial&&sticky&&!contact&&<div className="sticky-contact actions"><LineLink>LINE 諮詢</LineLink><button className="btn dark" onClick={apply}><Phone size={18}/>預約回電</button></div>}
   <ContactDialog type={contact} close={()=>setContact(null)}/>
 </>
}
