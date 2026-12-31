import {useEffect,useRef,useState} from 'react';
import {ArrowRight,ChevronDown,Menu,X,Crop,Stamp,Files,BookOpen,ListChecks,SearchCheck} from 'lucide-react';
import {topicPath} from './menu-topics';
import {Logo} from './art';
import {SiteAbout} from './site-about';
import {hasServiceLinks,isSupportPage} from './article-actions';
import {LineLink} from './contact';
import {brand,pages,articles,columnTopics,liveTopics,url,type Page} from '../site';

type Entry=[page:Page,label:string,anchor?:string];
const groups:{label:string;section:'join'|'guides'|'blog';links:Entry[]}[]=[
 {label:'申辦指南',section:'join',links:[
   ['home','加入 Uber Eats 的優勢','why'],['home','新店申辦三步驟','steps'],
   ['home','合作費用與優惠','fees'],['home','申辦總覽（首頁）'],['faq','申請資格與費用','new-shop'],['join','完整申辦流程','process'],
   ['join','提供申請資料','application'],['newBranch','新增分店申請']
 ]},
 {label:'操作教學',section:'guides',links:[
   ['guides','商家操作指南'],['frontdesk','平板登入與開通'],['operations','日常接單操作'],
   ['operations','營業時間與店休','hours'],['backend','後台登入與帳號管理'],
   ['twoStep','雙步驟驗證與通行金鑰']
 ]},
 {label:'商家專欄',section:'blog',links:[
   ['blog','餐飲商家專欄'],...liveTopics.map((key):Entry=>['blog',columnTopics[key],key])
 ]}
];

export function sectionOf(page:Page){
 if(page in articles)return articles[page as keyof typeof articles].section;
 if(['watermark','converter','tools','frontdesk','operations','backend','twoStep','editing','guides'].includes(page))return 'guides';
 if(['join','aml','bankSetup','invoiceSetup','photos','menu'].includes(page))return 'join';
 return page;
}

const utilities=[
 ['tools','照片大小調整',Crop],['watermark','浮水印工具',Stamp],['converter','轉檔工具',Files]
] as const;
function ApplicationMenus({page}:{page:Page}){
 return <>
  <details className="join-menu" name="join-sections">
   <summary>上架資料準備<ChevronDown size={16} aria-hidden="true"/></summary>
   <div>
    <a href={url('join','prepare')}>菜單準備與建檔</a>
    <a href={url('photos')} aria-current={page==='photos'?'page':undefined}>餐點拍攝與 AI 修圖</a>
   </div>
  </details>
  <details className="join-menu" name="join-sections">
   <summary>上線前設定<ChevronDown size={16} aria-hidden="true"/></summary>
   <div>
    <a href={url('bankSetup')} aria-current={page==='bankSetup'?'page':undefined}>收款銀行設定</a>
    <a href={url('invoiceSetup')} aria-current={page==='invoiceSetup'?'page':undefined}>發票資訊設定</a>
    <a href={url('aml')} aria-current={page==='aml'?'page':undefined}>洗錢防制文件驗證</a>
   </div>
  </details>
  <a href={url('applicationTime')} aria-current={page==='applicationTime'?'page':undefined}>申請進度說明<ArrowRight aria-hidden="true" size={16}/></a>
  <a href={url('signupContact')} aria-current={page==='signupContact'?'page':undefined}>聯絡申辦專員<ArrowRight aria-hidden="true" size={16}/></a>
 </>
}

function MenuLessons({page,topic}:{page:Page;topic?:string}){
 return <details className="lesson-menu" name="guide-sections">
  <summary>菜單設定<ChevronDown size={16} aria-hidden="true"/></summary>
  <div>
   <a href={url('editing')} aria-current={page==='editing'&&!topic?'page':undefined}><BookOpen size={18} aria-hidden="true"/>菜單設定全攻略</a>
   <a href={url('guides','menu-lessons')}><ListChecks size={18} aria-hidden="true"/>菜單單篇教學</a>
   <a href={topicPath('help')} aria-current={topic==='help'?'page':undefined}><SearchCheck size={18} aria-hidden="true"/>菜單問題排解</a>
  </div>
 </details>
}

function UtilityMenu({page}:{page:Page}){
 return <details className="utility-menu" name="guide-sections">
  <summary>常用工具<ChevronDown size={16} aria-hidden="true"/></summary>
  <div>{utilities.map(([key,label,Icon])=><a key={key} href={url(key)} aria-current={key===page?'page':undefined}><Icon size={18} aria-hidden="true"/>{label}</a>)}</div>
 </details>
}

export function SiteHeader({page,topic}:{page:Page;topic?:string}){
 const [open,setOpen]=useState(false);
 const header=useRef<HTMLElement>(null);
 const toggle=useRef<HTMLButtonElement>(null);
 const section=page==='merchantHelp'?'support':['newBranch','signupContact','applicationTime'].includes(page)?'join':sectionOf(page);
 function close(){
   header.current?.querySelectorAll('details[open]').forEach(d=>d.removeAttribute('open'));
   setOpen(false);
 }
 useEffect(()=>{
   const collapse=(e:Event)=>{
     const item=e.target;
     if(!(item instanceof HTMLDetailsElement)||!item.closest('#nav'))return;
     if(!item.open){
       item.querySelectorAll('details[open]').forEach(child=>child.removeAttribute('open'));
       return;
     }
     // Also support browsers without native details grouping.
     item.parentElement?.querySelectorAll(':scope > details[open]').forEach(sibling=>{
       if(sibling!==item)sibling.removeAttribute('open');
     });
     if(item.matches('[name=guide-sections],[name=join-sections]')){
       const panel=window.matchMedia('(max-width:1020px)').matches?item.closest('#nav'):item.parentElement;
       if(!panel)return;
       const frame=panel.getBoundingClientRect(), box=item.getBoundingClientRect();
       if(box.bottom>frame.bottom)panel.scrollTop+=Math.min(box.bottom-frame.bottom+6,box.top-frame.top);
     }
   };
   const owner=header.current;
   owner?.addEventListener('toggle',collapse,true);
   const away=(e:Event)=>{if(!header.current?.contains(e.target as Node))close()};
   const escape=(e:KeyboardEvent)=>{
     if(e.key!=='Escape')return;
     const current=header.current?.querySelector<HTMLDetailsElement>('details[open] details[open]')??header.current?.querySelector<HTMLDetailsElement>('details[open]');
     if(current){current.open=false;current.querySelector('summary')?.focus()}
     else if(open){close();toggle.current?.focus()}
   };
   const width=window.matchMedia('(max-width:1020px)');
   width.addEventListener('change',close);
   document.addEventListener('pointerdown',away);
   document.addEventListener('focusin',away);
   document.addEventListener('keydown',escape);
   return ()=>{
     owner?.removeEventListener('toggle',collapse,true);
     width.removeEventListener('change',close);
     document.removeEventListener('pointerdown',away);
     document.removeEventListener('focusin',away);
     document.removeEventListener('keydown',escape);
   };
 },[open]);
 return <header className="site-header" ref={header} onClick={e=>{if((e.target as Element).closest('a'))close()}}>
  <div className="wrap header-content">
   <Logo/>
   <button type="button" className="icon-btn nav-toggle" aria-expanded={open} aria-label={open?'關閉選單':'開啟選單'} aria-controls="nav" ref={toggle} onClick={()=>open?close():setOpen(true)}>{open?<X/>:<Menu/>}</button>
   <nav id="nav" aria-label="主要導覽" className={open?'td-nav open':'td-nav'}>
    {groups.map(g=><details key={g.section} name="site-nav" className={section===g.section?'current':''}>
     <summary>{g.label}<ChevronDown size={16} aria-hidden="true"/></summary>
     <div className="nav-links">
      {g.links.map(([target,label,id])=>
       <a key={url(target,id)} href={url(target,id)} aria-current={!id&&target===page?'page':undefined}>{label}<ArrowRight aria-hidden="true" size={16}/></a>
      )}
      {g.section==='join'&&<ApplicationMenus page={page}/> }
      {g.section==='guides'&&<>
       <MenuLessons page={page} topic={topic}/>
       <a href={url('guides','trouble')}>操作問題排解<ArrowRight aria-hidden="true" size={16}/></a>
       <UtilityMenu page={page}/>
      </>}
     </div>
    </details>)}
    <a href={url('merchantHelp')} aria-current={page==='merchantHelp'?'page':undefined}>聯絡客服</a>
    <a href={url('faq')} aria-current={page==='faq'?'page':undefined}>常見問題</a>
   </nav>
   <LineLink variant="line header-cta" intent="signup">{(isSupportPage(page)||page==='signupContact'||section==='guides')?"新店申辦" :"免費諮詢"}</LineLink>
   <noscript><a className="text-link menu-fallback" href={url('guides')}>操作教學</a></noscript>
  </div>
 </header>
}

const followUp:Partial<Record<Page,Entry[]>>={
 watermark:[['aml','文件驗證教學','watermark'],['tools','照片大小調整'],['converter','轉檔工具']],
 converter:[['tools','照片大小調整'],['watermark','浮水印工具'],['join','新店申請流程']],
 referral:[['signupContact','申辦專員 LINE 與電話'],['join','新店申請流程'],['newBranch','分店申請與菜單沿用']],
 newBranch:[['join','完整申辦流程','process'],['menu','菜單與售價'],['applicationTime','送件後查進度']],
 signupContact:[['join','申請流程圖解'],['applicationTime','申請進度說明'],['merchantHelp','已合作商家客服']],
 generalEmail:[['merchantHelp','商家客服'],['backend','後台登入教學','sign-in'],['menuBatch','整批修改菜單']],
 storeInfo:[['merchantHelp','商家客服'],['bankChange','更換銀行帳戶'],['backend','後台登入教學','sign-in']],
 paymentTrace:[['merchantHelp','商家客服'],['bankChange','更換銀行帳戶'],['aml','檢查補件','review']],
 merchantHelp:[['bankChange','更換收款帳戶'],['menuBatch','整批修改菜單'],['guides','平板操作教學']],
 bankMerger:[['merchantHelp','聯絡商家客服'],['editing','自己修改菜單'],['newBranch','準備開分店']],
 bankChange:[['merchantHelp','商家客服'],['aml','首次設定帳戶','bank'],['paymentTrace','查核未入帳款項']],
 menuBatch:[['editing','自己調整菜單'],['merchantHelp','商家客服'],['breakfast','早餐店菜單範例']],
 breakfast:[['lunchRush','尖峰接單安排'],['teaOptions','飲料選項設計'],['join','專人協助申辦']],
 applicationTime:[['signupContact','聯絡新店申辦專員'],['aml','查核補件項目','review'],['frontdesk','開通接單平板','activate']],
 join:[['menu','菜單與售價'],['photos','挑選拍攝餐點'],['applicationTime','送件後的下一步','stages']],
 invoiceSetup:[['join','回到申辦流程','invoice-setup'],['bankSetup','核對收款銀行'],['aml','準備驗證文件','checklist']],
 bankSetup:[['join','回到申辦流程','payment-setup'],['invoiceSetup','核對發票資訊'],['paymentTrace','已開店，款項未入帳']],
 aml:[['join','專員協助申辦','prepare'],['backend','上線前檢查','setup'],['applicationTime','補件與進度','stages']],
 photos:[['join','準備店家資料'],['editing','自己換餐點照片','photos'],['menu','調整餐點與售價']],
 menu:[['editing','菜單編輯完整教學'],['menuOrder','解決排序問題'],['photos','安排免費拍攝']],
 frontdesk:[['operations','店休與餐點售完'],['backend','重設平板密碼','users'],['guides','所有操作教學']],
 operations:[['frontdesk','登入與開通'],['editing','菜單供應時段','hours'],['lunchRush','規劃尖峰接單']],
 twoStep:[['backend','後台登入與管理','sign-in'],['backend','重設平板密碼','users'],['guides','所有操作教學']],
 backend:[['editing','開始編輯菜單'],['bankSetup','設定收款資料'],['guides','所有操作教學']],
 editing:[['menuOrder','解決排序問題'],['teaOptions','設計飲料選項'],['operations','設定餐點售完','availability']],
 menuOrder:[['editing','調整餐點順序','categories'],['editing','找菜單客服','help'],['guides','其他操作問題','trouble']],
 faq:[['join','專員協助申辦'],['guides','商家操作指南'],['frontdesk','平板開通電話','activate']],
 lunchRush:[['operations','忙碌模式與暫停接單','busy'],['editing','設定菜單時段','hours'],['breakfast','早餐店的外送安排']],
 hotpot:[['combo','套餐加價與換購'],['luwei','滷味分碗與分組'],['menuBatch','請客服協助改菜單']],
 luwei:[['hotpot','鍋物必選與加價'],['teaOptions','多組選項設計'],['menuBatch','請客服協助改菜單']],
 combo:[['editing','菜單設定全攻略'],['teaOptions','飲料選項設計'],['menuBatch','請客服改菜單']],
 teaOptions:[['editing','設定甜度與加料','modifiers'],['editing','檢查必選規則','rules'],['combo','套餐與飲料加購']]
};
export function Related({page}:{page:Page}){
 const links=followUp[page] ?? (page in articles ? [
  ['join','準備申辦資料'],['guides','商家操作指南'],['faq','常見問題']
 ] as Entry[] : undefined);
 if(!links)return null;
 return <div className="wrap related" role="navigation" aria-label="相關主題">
  <h2>接著了解</h2>
  <div>{links.map(([target,label,id])=><a key={url(target,id)} href={url(target,id)}>{label}<ArrowRight aria-hidden="true" size={16}/></a>)}</div>
 </div>
}
const footerLinks:Entry[]=[
 ['home','申辦總覽'],['join','申辦指南'],['guides','操作教學'],['blog','商家專欄'],
 ['merchantHelp','聯絡客服'],['faq','常見問題'],['tools','照片大小調整'],['watermark','浮水印工具'],['converter','轉檔工具']
];
function FooterLinks(){
 return <div className="foot-links" role="navigation" aria-label="頁尾導覽">
  {footerLinks.map(([target,label,id])=><a key={target} href={url(target,id)}>{label}</a>)}
 </div>
}

export function SiteFooter({page}:{page:Page}){
 const policy=page==='privacy';
 const section=sectionOf(page);
 const service=(section==='guides'||section==='blog')&&hasServiceLinks(page);
 return <>
   {!policy&&page!=='about'&&<div className="site-info-wrap" id={service?'line':undefined}>
    <SiteAbout page={page} service={service}/>
   </div>}
   {!policy&&<FooterLinks/>}
   <footer id="footer">
    <div className="legal-mini">
     <div>© {brand.copyright} {brand.operator} <span>{brand.rights}</span></div>
     <div><span>{brand.partner}</span><a href={url('about')}>{pages.about.label}</a><a href={url('privacy')} aria-current={policy?'page':undefined}>{pages.privacy.label}</a></div>
    </div>
   </footer>
 </>
}
