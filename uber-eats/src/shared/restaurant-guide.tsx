import {image,url} from '../site';
'use client';
import {useRef,useState} from 'react';
import {ArrowRight,Check, ClipboardCheck, Copy, CirclePause, Quote, Timer, Tablet, Utensils, ZoomIn} from 'lucide-react';
import {LineLink} from './contact';
import {PhotoViewer} from './guide-viewer';

const operationTips=[
 {icon:Timer,title:'內用客人突然變多',action:'開啟忙碌模式',body:'還能接外送，只是需要多一點時間？在接單平板開啟忙碌模式，延長接下來新訂單的備餐時間。'},
 {icon:CirclePause,title:'廚房已經忙不過來',action:'暫停接受新訂單',body:'先把手上的餐點做好。從接單前台暫停新訂單，等出餐順了再恢復接單。已接的訂單仍要完成。'},
 {icon:Utensils,title:'招牌雞腿提早賣完',action:'只把雞腿標為售完',body:'在「餐點供應情況」把雞腿設為本日售完，其他餐點仍可接單。如果明天還缺貨，記得再確認供應狀態。'}
];
export function Operations(){
 return <section className="operations" id="orders" aria-labelledby="orders-title"><div className="wrap">
   <span className="eyebrow"><Tablet size={21}/>免費借用接單平板</span>
   <div className="operations-head">
    <h2 id="orders-title">店裡正忙，外送怎麼接？</h2>
    <a href="#line">詢問平板借用方式</a>
   </div>
   <div className="service-tips">
    {operationTips.map(t=><article key={t.title}>
      <div><t.icon size={22}/>{t.title}</div>
      <h3>{t.action}</h3><p>{t.body}</p>
    </article>)}
   </div>
   <div className="operation-guides">
    <a href={url('frontdesk')}>收到平板？看前台登入與開通<ArrowRight size={19}/></a>
    <a href={url('operations')}>排店休、設售完、查當日訂單<ArrowRight size={19}/></a>
    <a href={url('backend')}>想改菜單或查帳？看後台教學<ArrowRight size={19}/></a>
   </div>
 </div></section>
}

const stages=[
 {name:'已在營業',image:'storefront',alt:'街邊一家小型咖啡店的門口',
  heading:'有現成菜單，就能先聊',
  notes:['先告訴專員店名、所在縣市和行政區。','拍下看得清楚品名、售價的菜單，標出想外送的餐點。','列出營業時間和固定公休日，想分時段接單也可以一起討論。'],
  draft:'您好，我是【縣市、行政區】的【店名】，想請專員協助上架 Uber Eats。可以先傳菜單給您看嗎？'},
 {name:'籌備開店',image:'interior',alt:'準備開店的餐廳內用座位',
  heading:'菜單還在改，也能先問',
  notes:['先提供預計開店區域、店型和試營運日期。','列出幾道招牌餐點，還沒定案的品項和價格可以稍後補。','和專員確認送件時間，再依進度準備照片與審核資料。'],
  draft:'您好，我預計【月份】在【縣市、行政區】開一家【店型】，菜單還在準備。想請專員協助申辦 Uber Eats，什麼時候開始準備最合適？'},
 {name:'品牌展店',image:'chef',alt:'餐廳廚師整理準備上桌的餐點',
  heading:'先確認這次要上線的門市',
  notes:['整理品牌名稱、門市數量和各店所在地。','確認由總部統一申請，或由各分店負責人分別辦理。','有共用菜單、分店限定餐點或 POS 串接需求，先告訴專員。'],
  draft:'您好，我們是【品牌名稱】，這次想在【地區】新增【數量】家 Uber Eats 門市。想確認各店的合作方案、申請方式，以及菜單是否能由總部統一管理。'}
];
export function Preparation(){
 const [active,choose]=useState(0);
 const [message,setMessage]=useState('');
 const area=useRef<HTMLTextAreaElement>(null);
 const stage=stages[active];
 async function copy(){
   if(!area.current)return;
   if(!area.current.value.trim()){area.current.focus();setMessage('請先輸入想詢問的內容。');return}
   try{
     await navigator.clipboard.writeText(area.current.value);
     setMessage('已複製，打開 LINE 後貼上就能詢問。');
   }catch{
     area.current.focus();area.current.select();setMessage('已選取文字，請長按複製，再貼到 LINE。');
   }
 }
 return <section className="prepare-block" id="prepare" aria-labelledby="prepare-title">
  <div className="wrap preparation">
   <div className="prepare-heading">
    <span className="eyebrow"><ClipboardCheck size={22}/>準備清單</span>
    <h2 id="prepare-title">申請前，要準備什麼？</h2>
    <div className="prep-tabs" role="group" aria-label="選擇開店進度">{stages.map((s,i)=><button key={s.name} aria-pressed={i===active}
      onClick={()=>{choose(i);setMessage('')}}>{s.name}</button>)}</div>
   </div>
   <div className="prep-picture">
    <img loading="lazy" alt={stage.alt} src={image('merchants/'+stage.image+'.jpg')}/>
   </div>
   <div className="stage-body">
    <div aria-live="polite">
     <h3>{stage.heading}</h3>
     <ul>{stage.notes.map(note=><li key={note}><Check size={18} strokeWidth={2.8}/>{note}</li>)}</ul>
    </div>
    <a className="text-link prep-documents" href={url('aml')}><ClipboardCheck size={18} aria-hidden="true"/>簽約後要交哪些文件？看驗證教學</a>
    <div className="request-message">
      <label htmlFor={'message-'+active}>第一則 LINE，這樣問就可以</label>
      {stages.map((s,i)=><textarea key={s.name} ref={i===active?area:null} id={'message-'+i} rows={3} hidden={i!==active} maxLength={550} onChange={()=>setMessage('')} defaultValue={s.draft}/>)}
      <div className="draft-actions">
        <button className="btn dark" onClick={copy}><Copy size={17}/>複製訊息</button>
        <LineLink>加 LINE 詢問</LineLink>
      </div>
      <p role="status" className="draft-result">{message || '可先改寫括號內的資料，再複製貼到 LINE。'}</p>
    </div>
   </div>
  </div>
 </section>
}
const reviewPhoto={
 title:'店家回饋',src:image('proof/store-review.jpg'),
 credit:'店家 LINE 回饋',
 description:'店家與申辦專員的 LINE 對話節錄。'
};
export function ShopFeedback(){
 const [expanded,show]=useState(false);
 return <section className="feedback-strip" id="feedback" aria-labelledby="feedback-title">
    <div className="wrap feedback-content">
      <div>
       <h2 className="eyebrow" id="feedback-title"><Quote size={22} fill="currentColor"/>店家回饋</h2>
       <blockquote>「遇到問題這位業務依然很細心也很有耐心的解說，重點完全不會消失。」</blockquote>
       <p>摘自店家透過 LINE 留下的訊息</p>
      </div>
      <button className="review-photo" aria-label="放大店家回饋原圖" aria-haspopup="dialog" onClick={()=>show(true)}>
        <img src={reviewPhoto.src} alt="店家 LINE 申辦心得對話截圖" loading="lazy" width="1024" height="576"/>
        <span><ZoomIn size={17}/>看完整回饋</span>
      </button>
    </div>
    {expanded&&<PhotoViewer photos={[reviewPhoto]} close={()=>show(false)}/>}
 </section>
}
