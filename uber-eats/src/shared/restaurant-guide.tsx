import {image} from '../site';
'use client';
import {useRef,useState} from 'react';
import {Check, ClipboardCheck, Copy, Quote, ZoomIn} from 'lucide-react';
import {LineLink} from './contact';
import {PhotoViewer} from './guide-viewer';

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
 return <section className="prepare-block" id="shop-examples" aria-labelledby="prepare-title">
  <div className="preparation">
   <div className="prepare-heading">
    <span className="eyebrow"><ClipboardCheck size={22}/>準備清單</span>
    <h2 id="prepare-title">第一則訊息怎麼寫？</h2>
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
    <LineLink inline intent="signup">不確定怎麼準備？直接問專員</LineLink>
    <div className="request-message">
      <label htmlFor={'message-'+active}>第一則 LINE，這樣問就可以</label>
      {stages.map((s,i)=><textarea key={s.name} ref={i===active?area:null} id={'message-'+i} rows={3} hidden={i!==active} maxLength={550} onChange={()=>setMessage('')} defaultValue={s.draft}/>)}
      <div className="draft-actions">
        <button className="btn dark" onClick={copy}><Copy size={17}/>複製訊息</button>
        <LineLink intent="signup">加 LINE 詢問</LineLink>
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
       <h3>店家怎麼看專員的服務？</h3>
       <div className="voices">
        <blockquote>「您的服務真的非常專業！超級厲害！敬佩！」</blockquote>
        <blockquote>「遇到問題這位業務依然很細心也很有耐心的解說，重點完全不會消失。」</blockquote>
        <blockquote>「如果我的朋友要加 Uber Eats，我會讓他們聯絡您。」</blockquote>
       </div>
       <p>節錄自店家 LINE 訊息，點圖可查看三則原文。</p>
      </div>
      <button className="review-photo" aria-label="放大店家回饋原圖" aria-haspopup="dialog" onClick={()=>show(true)}>
        <img src={reviewPhoto.src} alt="店家 LINE 申辦心得對話截圖" loading="lazy" width="1024" height="576"/>
        <span><ZoomIn size={17}/>看完整回饋</span>
      </button>
    </div>
    {expanded&&<PhotoViewer photos={[reviewPhoto]} close={()=>show(false)}/>}
 </section>
}
