import {image,url} from '../site';
'use client';
import {useRef,useState,useEffect} from 'react';
import {Check, ClipboardCheck, Copy, Quote, ZoomIn, ChevronLeft, ChevronRight, Pause, Play} from 'lucide-react';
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

// Use one excerpt per conversation. Short excerpts omit personal information and expired offers.
const voices=[
 {id:'referral',file:'chat-20.webp',title:'介紹親友',quote:'你服務這麼好，一定要推薦',description:'店家肯定服務，表示一定要推薦。'},
 {id:'new-store',file:'chat-16.webp',title:'再開新店',quote:'想說剛好新店要申請就找你們了',description:'開新店時，店家想到先前耐心回覆問題的申辦專員。'},
 {id:'online',file:'chat-15.webp',title:'網路推薦',quote:'你真的服務態度很不錯',description:'店家表示願意在網路上分享服務經驗。'},
 {id:'reviews',file:'chat-17.webp',title:'後台操作',quote:'您真的非常專業！超級厲害！敬佩！',description:'店家想看顧客評論，專員說明如何從後台找到意見回饋。'},
 {id:'friend',file:'chat-19.webp',title:'朋友開店',quote:'如果我的朋友要加UberEats 我會讓他們聯絡您',description:'釐清客服回信問題後，店家表示願意介紹想加入的朋友。'},
 {id:'introduce',file:'chat-18.webp',title:'再次介紹',quote:'我會再多介紹 因您服務真的很好',description:'店家收到推薦獎金的提醒後，表示願意繼續介紹。'}
].map(v=>({...v,src:image('proof/'+v.file),alt:v.quote,credit:'店家 LINE 對話節錄'}));

export function ShopFeedback(){
 const [selected,select]=useState<number|null>(null);
 const [playing,play]=useState(false);
 const [visible,show]=useState(false);
 const [hover,hold]=useState(false);
 const [first,setFirst]=useState(0);
 const [shown,setShown]=useState(1);
 const track=useRef<HTMLDivElement>(null);
 function measure(){
  const el=track.current!;
  const step=el.children[1].getBoundingClientRect().left-el.children[0].getBoundingClientRect().left;
  return {el,step,at:Math.round(el.scrollLeft/step),last:Math.round((el.scrollWidth-el.clientWidth)/step)};
 }
 function move(by:number){
  const {el,step,at,last}=measure();
  const next=at+by;
  el.scrollTo({left:step*(next>last?0:next<0?last:next),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 useEffect(()=>{
  const el=track.current!;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const preference=()=>play(!media.matches);
  preference();
  media.addEventListener('change',preference);
  const observer=new IntersectionObserver(([entry])=>show(entry.isIntersecting),{threshold:.25});
  observer.observe(el);
  const resize=new ResizeObserver(()=>{const {at,last}=measure();setFirst(at);setShown(voices.length-last)});
  resize.observe(el);
  return ()=>{observer.disconnect();resize.disconnect();media.removeEventListener('change',preference)};
 },[]);
 useEffect(()=>{
  if(!playing||!visible||hover||selected!==null)return;
  const id=window.setInterval(()=>{if(!document.hidden)move(1)},6000);
  return ()=>window.clearInterval(id);
 },[playing,visible,hover,selected]);
 return <section className="shop-voices" id="feedback" aria-labelledby="feedback-title" aria-roledescription="輪播">
  <div className="wrap">
   <div className="voice-head">
    <span className="eyebrow"><Quote size={19} fill="currentColor"/>店家回饋</span>
    <h2 id="feedback-title">聽聽店家怎麼說</h2>
    <p>LINE 對話節錄・左右滑動，點圖放大</p>
   </div>
   <div className="voice-grid" ref={track} tabIndex={0} id="voice-list" role="group" aria-label="店家對話，使用左右方向鍵切換"
    onScroll={()=>setFirst(measure().at)} onPointerDown={()=>play(false)} onWheel={()=>play(false)}
    onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} onFocus={()=>play(false)}
    onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();play(false);move(e.key==='ArrowRight'?1:-1)}}}>
    {voices.map((v,i)=><figure key={v.id} id={'voice-'+v.id}>
     <figcaption><span>{v.title}</span><ZoomIn size={19} aria-hidden="true"/></figcaption>
     <blockquote>「{v.quote}」</blockquote>
     <button type="button" aria-label={'放大對話，'+v.title} aria-haspopup="dialog" onClick={()=>{play(false);select(i)}}>
      <img src={v.src} alt={v.description} loading="lazy" decoding="async"/>
     </button>
    </figure>)}
   </div>
   <div className="voice-controls">
    <button aria-label="上一則回饋" aria-controls="voice-list" onClick={()=>{play(false);move(-1)}}><ChevronLeft/></button>
    <span className="voice-progress" aria-hidden="true">{voices.map((v,i)=><i key={v.id} className={i>=first&&i<first+shown?'active':''}/>)}</span>
    <button aria-label="下一則回饋" aria-controls="voice-list" onClick={()=>{play(false);move(1)}}><ChevronRight/></button>
    <button aria-label={playing?'暫停輪播':'播放輪播'} aria-controls="voice-list" onClick={()=>play(!playing)}>{playing?<Pause size={17}/>:<Play size={17}/>}</button>
   </div>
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
