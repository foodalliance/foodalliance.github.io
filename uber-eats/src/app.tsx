'use client';
import {ArticleActions} from './shared/article-actions';
import SignupContact from './pages/blog/signup-contact';
import Hotpot from './pages/blog/hotpot';
import Luwei from './pages/blog/luwei';
import {useEffect,useState,useRef,type MouseEvent, type ComponentType} from 'react';
import {Phone,ZoomIn} from 'lucide-react';
import {SiteHeader, Related, SiteFooter, sectionOf} from './shared/navigation';
import {ContactDialog, LineLink, PhoneLink, event, type ContactType} from './shared/contact';
import {dial,signup,LINE_URL, image, pages, url, type Page} from './site';
import type {ActionProps} from './shared/types';
import {Tools,About} from './pages/resources';
import Home from './pages/home';
import Join from './pages/getting-started';
import Photos from './pages/food-photos';
import MenuPage from './pages/menu';
import Frontdesk from './pages/frontdesk';
import OrderManagement from './pages/order-management';
import TwoStep from './pages/two-step';
import Backend from './pages/backend';
import MenuEditing from './pages/menu-editing';
import InvoiceSetup from './pages/invoice-setup';
import BankSetup from './pages/bank-setup';
import AMLDocuments from './pages/aml-documents';
import FAQ from './pages/faq';
import PrivacyPolicy from './pages/privacy-policy';
import MenuOrder from './pages/articles/menu-order';
import Guides from './pages/guides';
import Blog from './pages/blog';
import ApplicationTime from './pages/blog/application-time';
import Combo from './pages/blog/combo';
import {LunchRush,TeaOptions} from './pages/blog/columns';
import {BankMerger} from './pages/blog/bank-merger';
import {StoreInfo,PaymentTrace,MerchantHelp,MenuBatch,BankChange,Breakfast} from './pages/blog/merchant';
import {GeneralEmail} from './pages/blog/general-email';
import Referral from './pages/blog/referral';
import Takeover from './pages/blog/takeover';
import NewBranch from './pages/blog/new-branch';
import WatermarkPage from './pages/watermark';
import Converter from './pages/converter';
const screens:Record<Page,ComponentType<ActionProps>>={invoiceSetup:InvoiceSetup,bankSetup:BankSetup,bankMerger:BankMerger,watermark:WatermarkPage,takeover:Takeover,converter:Converter,referral:Referral,newBranch:NewBranch,signupContact:SignupContact,generalEmail:GeneralEmail,storeInfo:StoreInfo,paymentTrace:PaymentTrace,merchantHelp:MerchantHelp,menuBatch:MenuBatch,bankChange:BankChange,breakfast:Breakfast,applicationTime:ApplicationTime,tools:Tools,about:About,home:Home,join:Join,photos:Photos,menu:MenuPage,frontdesk:Frontdesk,operations:OrderManagement,backend:Backend,twoStep:TwoStep,editing:()=> <MenuEditing/>,aml:AMLDocuments,faq:FAQ,privacy:PrivacyPolicy,menuOrder:MenuOrder,guides:Guides,blog:Blog,lunchRush:LunchRush,combo:Combo,teaOptions:TeaOptions,luwei:Luwei,hotpot:Hotpot};
export function App({page,topic}:{page:Page;topic?:string}){
 const Screen=screens[page];
 const policy=page==='privacy';
 const section=sectionOf(page);
 const tutorial=section==='guides'||section==='blog';
 const consultation=(section==='join'&&!['bankSetup','invoiceSetup'].includes(page))||page==='home'||page==='faq';
 const [contact,setContact]=useState<ContactType>(null);
 const [sticky,setSticky]=useState(false);
 const actionBar=useRef<HTMLDivElement>(null);
 const footerActions=useRef<HTMLDivElement>(null);
 const counted=useRef(false);
 useEffect(()=>{if(!counted.current){counted.current=true;if(page==='home')event('page_view');else if(section==='blog'&&page!=='blog')event('merchant_article_view')}},[page,section]);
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
   <SiteHeader page={page} topic={topic}/>
   <main id="primary">

     <noscript><div id="apply" className="wrap no-script">請直接<a className="text-link" href={LINE_URL}>加 LINE 申辦新店</a> 或使用 <PhoneLink signup={tutorial}/>。</div></noscript>
     {page!=='home'&&!tutorial&&!policy&&page!=='aml'&&<div className="wrap crumb" aria-label="導覽路徑"><a href={url('home')}>申辦總覽（首頁）</a><span aria-hidden="true">／</span><span>{pages[page].label}</span></div>}
     {page==="editing"&&topic?<MenuEditing topic={topic}/>:<Screen actionBar={actionBar} showForm={showForm} proof={proof}/>}
     <Related page={page}/>
     {tutorial&&<ArticleActions page={page}/>}
     {consultation&&<section id="line" className="closing" aria-labelledby="line-title">
       <div className="wrap closing-wrap">
        <div className="closing-content">
         <span className="eyebrow">LINE 好友 {signup.friends}</span>
         <h2 id="line-title">想加入 Uber Eats？交給專員協助</h2>
         <p>不用自己研究每個步驟。先傳店名和地區，專員會協助整理菜單、安排拍攝，陪你準備上線。</p>
         <div ref={footerActions} className="actions">
          <LineLink intent="signup">聯繫申辦專員</LineLink>
          <a href={dial(signup.phone)} className="btn white" onClick={()=>event('click_phone')}><Phone size={21}/>電話諮詢</a>
         </div>
         <a href="#apply" className="text-link" style={{color:"white"}} onClick={showForm}>用 LINE 留言請專員回電</a>
         <p className="already-sent">已經送件？<a className="text-link" style={{color:"white"}} href={url('applicationTime')}>看進度說明與詢問範本</a>，不用重複申請。</p>
         <p className="proof-caption">截圖當時有 {signup.snapshot} 位好友，最新人數及活動以 LINE 頁面為準。</p>
        </div>
        <button className="profile-visual" aria-label="放大 LINE 好友人數截圖" aria-haspopup="dialog" onClick={proof}>
          <span className="profile-phone">
            <img src={image(signup.proof)} width="461" height="793" loading="lazy" alt={'LINE 申辦窗口原始截圖，好友人數 '+signup.snapshot}/>
          </span>
          <span className="photo-zoom"><ZoomIn size={20}/></span>
        </button>
       </div>
     </section>}
   </main>
   <SiteFooter page={page}/>
   {consultation&&page!=='aml'&&page!=='faq'&&sticky&&!contact&&<div className="sticky-contact actions"><LineLink intent="signup">LINE 申辦諮詢</LineLink><a className="btn dark" href={dial(signup.phone)} onClick={()=>event("click_phone")}><Phone size={18}/>電話諮詢</a></div>}
   <ContactDialog type={contact} close={()=>setContact(null)}/>
 </>
}
