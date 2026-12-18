import {image,url} from '../site';
'use client';
import {useRef,useState} from 'react';
import {Check, ClipboardCheck, Copy, Quote, ZoomIn, ChevronDown} from 'lucide-react';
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

// Only anonymized source excerpts belong here. The first three appear before expansion.
const voices=[
 {id:'new-store',title:'再開新店',height:323,quote:'想說剛好新店要申請就找你們了',description:'店家提到，先前不懂的地方都得到耐心回覆，這次開新店又來聯絡。'},
 {id:'referral',title:'介紹親友',height:313,quote:'你服務這麼好，一定要推薦',description:'店家已把申辦專員的 LINE 轉給開早餐店的親戚。'},
 {id:'reviews',title:'後台操作',height:336,quote:'您真的非常專業！超級厲害！敬佩！',description:'店家想看顧客評論，專員說明如何從後台找到意見回饋。'},
 {id:'friend',title:'朋友開店',height:168,quote:'如果我的朋友要加UberEats 我會讓他們聯絡您',description:'釐清客服回信問題後，店家表示願意介紹想加入的朋友。'},
 {id:'online',title:'網路推薦',height:316,quote:'我到時候在網路上幫你推幫你推',description:'店家肯定服務態度，表示願意在網路上分享。'},
 {id:'return',title:'再次合作',height:153,quote:'我也覺得你的服務很讚',description:'店家提到，未來有機會再加入時還會找同一位專員。'}
].map(v=>({...v,src:image('proof/'+v.id+'.png'),alt:v.quote,credit:'店家 LINE 對話節錄'}));

export function ShopFeedback(){
 const [selected,select]=useState<number|null>(null);
 function card(v:typeof voices[number]){
  return <figure key={v.id} id={'voice-'+v.id}>
   <figcaption>{v.title}</figcaption>
   <blockquote>「{v.quote}」</blockquote>
   <button type="button" aria-label={'放大對話，'+v.title} aria-haspopup="dialog" onClick={()=>select(voices.indexOf(v))}>
    <img src={v.src} alt={v.description} loading="lazy" width="550" height={v.height}/>
    <span><ZoomIn size={17} aria-hidden="true"/>放大對話</span>
   </button>
  </figure>
 }
 return <section className="shop-voices" id="feedback" aria-labelledby="feedback-title">
  <div className="wrap">
   <div className="voice-head"><div>
    <span className="eyebrow"><Quote size={20} fill="currentColor"/>店家回饋</span>
    <h2 id="feedback-title">店家怎麼看申辦專員的服務？</h2>
   </div><p>節錄自店家 LINE 對話，點圖可放大。</p></div>
   <div className="voice-grid">{voices.slice(0,3).map(card)}</div>
   {voices.length>3&&<details className="voice-more">
    <summary><span>再看 {voices.length-3} 則店家回饋</span><span>收起更多回饋</span><ChevronDown size={19}/></summary>
    <div className="voice-grid">{voices.slice(3).map(card)}</div>
   </details>}
   <div className="voice-contact"><div>
    <h3>第一次申請，或準備開分店？</h3>
    <p>先傳店名和營業地區。開分店時，也可以告訴專員哪些餐點要沿用原店菜單。</p>
   </div><div>
    <LineLink intent="signup">加 LINE 找申辦專員</LineLink>
    <a className="text-link" href={url('signupContact','refer')}>想介紹朋友申辦？</a>
   </div></div>
   {selected!==null&&<PhotoViewer photos={voices} initial={selected} startFit close={()=>select(null)}/>}
  </div>
 </section>
}
