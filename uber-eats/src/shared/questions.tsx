import {CircleHelp,Plus} from 'lucide-react';
import {LineLink} from './contact';
import {useEffect} from 'react';
import {url} from '../site';
import type {ActionProps} from './types';

const faq=[
 ['免上架費，還有哪些費用？','申辦諮詢、菜單建檔和上架都免費。接單會有平台服務費，是否另有月費及適用條件，會由專員在簽約前逐項說明，實際費用以合約為準。'],
 ['上線後，餐點價格可以自己改嗎？','可以。從商家後台的「價目表」選擇餐點，在「價格及販售方式」更新售價並儲存。若門市由總部統一管理、已串接 POS 或有特定合作條件，請先確認操作權限和更新方式。'],
 ['接單需要自己買平板嗎？','不用特地購買。申辦時可以向專員提出免費借用接單平板的需求，借用與歸還方式由專員向你說明。'],
 ['免費拍攝包含幾張？之後能換照片嗎？','可免費拍攝 5 張餐點照和 1 張店家封面照。也可以直接提供自己的照片。上線後想換照片，從商家後台上傳新圖，審核通過後就會更新。'],
 ['菜單還沒做好，現在能申請嗎？','可以先告訴專員店名、開店地區和預計開幕日期。等餐點品項與價格確定後，再拍張清楚的菜單傳過來。'],
 ['小吃攤、飲料店和連鎖品牌都能問嗎？','可以。單店或攤商先提供營業地點和販售品項。品牌展店請提供門市數量及所在區域，方便專員協助確認適用方案。合作資格由平台審核。'],
 ['只能在離峰時段接外送，可以嗎？','可以依照店裡的人力設定菜單供應時段。臨時忙不過來時，也能從接單平板暫停接受新訂單。'],
 ['第一次聯絡就要傳證件嗎？','先傳店名和地區即可，不需要傳證件或銀行資料。進入正式審核後，再依平台指示提交文件。請勿將帳號密碼或簡訊驗證碼傳給他人。'],
 ['要多久才能上線接單？','實際時間會受文件準備、菜單建檔和平台審核進度影響。若希望配合開幕日期，請先告訴專員，方便一起安排送件和拍攝。'],
 ['已經申請過，還要再填一次嗎？','不用重複填寫。請直接透過 LINE 告訴專員店名、地區和先前送件的時間，先確認進度。'],
 ['已是合作商家，遇到帳款或訂單問題怎麼辦？','請從接單前台的「客服」或後台右下角訊息圖示聯繫商家客服，並備妥相關訂單編號或帳款期間，方便查詢。'],
 ['平板的接單帳號可以拿來改菜單嗎？','改菜單請用簽約或受邀的信箱登入 Uber Eats Manager。平板手冊上的帳號主要用於前台接單。'],
 ['已經登入平板，為什麼還顯示「無法使用」？','請先核對後台的上線資料、收款和發票設定。都已完成且準備營業時，請聯繫商家客服確認是否需要開通。'],
 ['沒有統編，也可以申請嗎？','可以先找專員確認是否適用個人名義申辦。告訴專員店名、地區和賣什麼即可，實際資格依店況及平台審核結果而定。']
];

const groups=[
 {id:'fees',title:'申辦費用與設備',numbers:[1,3,4,2]},
 {id:'new-shop',title:'開店前要準備什麼？',numbers:[14,5,6,7,8]},
 {id:'progress',title:'已送件，想確認進度',numbers:[9,10]},
 {id:'support',title:'合作商家的客服與操作問題',numbers:[11,12,13]}
];

function Answers({numbers}:{numbers:number[]}){
 return <div className="questions">{numbers.map(n=>{
   const [question,answer]=faq[n-1];
   return <details name="faq" key={n} id={'question-'+n}><summary>{question}<Plus size={23}/></summary>
    <p>{answer}
     {n===1&&<><a href={url('join','fees')} className="text-link">看簽約前要確認的費用</a><LineLink inline>用 LINE 詢問合作方案</LineLink></>}
     {n===2&&<a href={url('menu')} className="text-link">查看後台畫面</a>}
     {n===3&&<a href={url('frontdesk')} className="text-link">看平板登入教學</a>}
     {n===4&&<a href={url('photos')} className="text-link">了解免費拍攝</a>}
     {(n===5||n===14)&&<LineLink inline intent="signup">加 LINE 請專員確認</LineLink>}
     {n===6&&<LineLink inline intent="signup">用 LINE 詢問展店</LineLink>}
     {n===7&&<a href={url('editing','hours')} className="text-link">看時段設定</a>}
     {n===8&&<a href={url('aml','watermark')} className="text-link">看文件準備和浮水印教學</a>}
     {n===9&&<a className="text-link" href={url('applicationTime')}>查進度前，先看送件、補件與開通清單</a>}
     {n===10&&<LineLink inline intent="progress">用 LINE 詢問進度</LineLink>}
     {n===12&&<a href={url('backend')} className="text-link">看後台教學</a>}
     {n===13&&<a href={url('frontdesk','activate')} className="text-link">看開通電話與步驟</a>}
    </p>
   </details>
  })}</div>;
}

export function Questions({showForm,onHome=false}:{showForm:ActionProps['showForm'];onHome?:boolean}){
 useEffect(()=>{
  function reveal(){
   const id=location.hash.slice(1);
   if(!/^question-\d+$/.test(id))return;
   const panel=document.getElementById(id);
   if(panel instanceof HTMLDetailsElement){
    panel.open=true;
    panel.scrollIntoView({block:'start',behavior:'instant'});
   }
  }
  reveal();
  window.addEventListener('hashchange',reveal);
  return ()=>window.removeEventListener('hashchange',reveal);
 },[]);
 if(onHome)return <section className="faq wrap" id="faq">
   <div className="faq-intro">
    <span className="eyebrow"><CircleHelp size={21}/>常見問題</span>
    <h2>申辦前，老闆常問的事</h2>
    <p>有其他想問的？直接找專員聊聊。</p>
    <LineLink>用 LINE 提問</LineLink>
    <a className="text-link faq-page-link" href={url('faq')}>查看全部問題</a>
   </div>
   <Answers numbers={[14,1,2,3,4,5,9]}/>
  </section>;
 return <div className="wrap all-answers" id="faq">
  {groups.map(g=><section key={g.id} id={g.id}>
    <div><h2>{g.title}</h2>
    {g.id==='fees'&&<a href="#apply" onClick={showForm} className="text-link">用 LINE 留言請專員回電</a>}
    {g.id==='new-shop'&&<LineLink inline intent="signup">請新店申辦專員協助</LineLink>}
    {g.id==='progress'&&<><p>不用重複申請。告訴專員店名、地區和大約送件時間即可，請勿傳送密碼或驗證碼。</p><LineLink intent="progress">用 LINE 詢問進度</LineLink></>}
    {g.id==='support'&&<><p>已開始接單？訂單與帳款請從前台或商家後台聯繫客服。新店收到平板可先查開通步驟。</p><a className="text-link" href={url('frontdesk','activate')}>查看開通電話與步驟</a></>}
    </div>
    <Answers numbers={g.numbers}/>
  </section>)}
 </div>
}
