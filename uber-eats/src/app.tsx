'use client';
import {useEffect,useState,useRef,type MouseEvent, type ComponentType} from 'react';
import {Phone,ZoomIn} from 'lucide-react';
import {SiteHeader, Related, FooterLinks, sectionOf} from './shared/navigation';
import {ContactDialog, LineLink, PhoneLink, event, type ContactType} from './shared/contact';
import {LINE_URL, OPERATOR, image, pages, url, type Page} from './site';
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
import MenuOrder from './pages/articles/menu-order';
import Guides from './pages/guides';
import Blog from './pages/blog';
import {LunchRush,TeaOptions} from './pages/blog/columns';
const screens:Record<Page,ComponentType<ActionProps>>={home:Home,join:Join,photos:Photos,menu:MenuPage,frontdesk:Frontdesk,operations:OrderManagement,backend:Backend,editing:MenuEditing,aml:AMLDocuments,faq:FAQ,privacy:PrivacyPolicy,menuOrder:MenuOrder,guides:Guides,blog:Blog,lunchRush:LunchRush,teaOptions:TeaOptions};
export function App({page}:{page:Page}){
 const Screen=screens[page];
 const policy=page==='privacy';
 const section=sectionOf(page);
 const tutorial=section==='guides'||section==='blog';
 const consultation=section==='join'||page==='home'||page==='faq';
 const [contact,setContact]=useState<ContactType>(null);
 const [sticky,setSticky]=useState(false);
 const actionBar=useRef<HTMLDivElement>(null);
 const footerActions=useRef<HTMLDivElement>(null);
 const counted=useRef(false);
 useEffect(()=>{if(!counted.current){counted.current=true;if(page==='home')event('page_view')}},[page]);
 const open=(type:ContactType)=>{setContact(type);if(type==='form')event('open_callback_form')};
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
  scroll();
  window.addEventListener('scroll',scroll,{passive:true});
  window.addEventListener('resize',scroll);
  return ()=>{window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll)};
 },[]);

 return <>
   <a className="skip" href="#primary">跳到主要內容</a>
   <SiteHeader page={page}/>
   <main id="primary">

     <noscript><div id="apply" className="wrap no-script">請直接<a className="text-link" href={LINE_URL}>加入 LINE</a> 或使用 <PhoneLink signup={tutorial}/>。</div></noscript>
     {page!=='home'&&!tutorial&&!policy&&page!=='aml'&&<div className="wrap crumb" aria-label="導覽路徑"><a href={url('home')}>申辦總覽（首頁）</a><span aria-hidden="true">／</span><span>{pages[page].label}</span></div>}
     <Screen actionBar={actionBar} showForm={showForm} proof={proof}/>
     <Related page={page}/>
     {tutorial&&<section className="reader-end" id="line">
      <div className="wrap">
       <div><h2>準備申辦新店或新增分店？</h2>
        <p>傳店名和地區給專員，先了解適合的方案。已合作的店家可查閱<a href={url('faq','support')}>商家客服聯繫方式</a>。</p>
        <PhoneLink signup/>
       </div>
       <div className="reader-buttons"><LineLink intent="signup">加 LINE 找申辦專員</LineLink><a href="#apply" className="text-link" onClick={showForm}>預約專人回電</a></div>
      </div>
     </section>}
     {consultation&&<section id="line" className="closing" aria-labelledby="line-title">
       <div className="wrap closing-wrap">
        <div className="closing-content">
         <span className="eyebrow">LINE 好友 12,000+</span>
         <h2 id="line-title">想加入 Uber Eats？交給專員協助</h2>
         <p>不用自己研究每個步驟。先傳店名和地區，專員會協助整理菜單、安排拍攝，陪你準備上線。</p>
         <div ref={footerActions} className="actions">
          <LineLink intent="signup">加 LINE 找專員</LineLink>
          <a href="#apply" className="btn white" onClick={showForm}><Phone size={21}/>預約專人回電</a>
         </div>
         <PhoneLink/>
         <p className="already-sent">已經送件？<LineLink inline intent="progress">用 LINE 詢問進度</LineLink>，不用重複申請。</p>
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
   {!policy&&<FooterLinks/>}
   <footer id="footer">
    <div className="wrap foot-legal">
     <div className="foot-copyright">
      <span>© 2025 {OPERATOR} <span className="foot-term">All Rights Reserved</span></span>
      <span className="foot-divider" aria-hidden="true">｜</span>
      <a href={url('privacy')} aria-current={policy?'page':undefined}>{pages.privacy.label}（Privacy Policy）</a>
     </div>
     <p>
      <span>本網站由 {OPERATOR} 營運，</span>
      <span>提供 Uber Eats 商家申請協助與顧問服務，</span>
      <span>並為 Uber Eats 合作通路夥伴<span className="foot-term">（Channel Partner）</span>。</span>
     </p>
     <p>
      <span>本網站非 Uber Eats 官方網站；</span>
      <span>Uber Eats 為 <span className="foot-term">Uber Technologies, Inc.</span> 之註冊商標。</span>
     </p>
    </div>
   </footer>
   {consultation&&page!=='aml'&&page!=='faq'&&sticky&&!contact&&<div className="sticky-contact actions"><LineLink intent="signup">LINE 申辦諮詢</LineLink><button className="btn dark" onClick={apply}><Phone size={18}/>預約回電</button></div>}
   <ContactDialog type={contact} close={()=>setContact(null)}/>
 </>
}
