import {useState} from 'react';
import {Copy,ChevronDown} from 'lucide-react';
import {articles,image,url} from '../../site';
import {ShortArticle} from '../../shared/short-article';
import {LineLink} from '../../shared/contact';

const stages=[
 {title:'已留電話或填完申請表，還沒收到回覆',hint:<>預約回電是請專員聯絡你。若已送出 Google 申請表，請向專員確認是否收到資料、是否已送審。先不用重填，也不用在 LINE 傳身分證字號。</>,ask:'我在【日期】【預約回電／填完申請表】，想確認您有收到嗎？目前是否已送審，還需要我準備什麼？'},
 {title:'已送件，正在等審核',hint:<>請查看申請時的信箱和垃圾郵件匣，確認最後一封是收件通知或補件要求。有多家分店時，請核對分店名稱。</>,ask:'我約在【日期】送件，最後收到【通知主旨】。請問目前進度如何，還需要我補資料嗎？'},
 {title:'收到補件通知，或已經補交',hint:<>還沒補交，可請原申辦專員協助，或自行對照<a href={url('aml','review')}>文件審核與補件教學</a>，依通知指定的管道上傳。已補交，請記下日期，向專員確認是否收到。</>,ask:'我在【日期】收到【文件名稱】的補件通知，目前【尚未補交／已於某日補交】。請問下一步需要做什麼？'},
 {title:'已收到平板，還不能接單',hint:<>先連上 Wi-Fi，登入接單前台並核對店名。若仍無法接單，請看<a href={url('frontdesk','activate')}>平板開通教學</a>。需要客服開通時，請依教學聯絡商家客服。</>,ask:'我已收到平板，目前畫面顯示【提示文字】。請問門市是否已開通，還需要聯絡商家客服嗎？'}
];
function Stage({stage}:{stage:typeof stages[number]}){
 const [feedback,setFeedback]=useState('');
 const message='您好，我是【縣市、行政區】的【店名／分店】。'+stage.ask;
 async function copy(){
  try{await navigator.clipboard.writeText(message);setFeedback('已複製，傳送前請替換【】內的文字。')}
  catch{setFeedback('請長按或選取上方範本，手動複製。')}
 }
 return <details onToggle={()=>setFeedback('')}>
  <summary>{stage.title}<ChevronDown size={21} aria-hidden="true"/></summary>
  <div className="stage-content">
   <p>{stage.hint}</p>
   <blockquote>{message}</blockquote>
   <button type="button" onClick={copy}><Copy size={17} aria-hidden="true"/>複製詢問範本</button>
   <span role="status">{feedback}</span>
  </div>
 </details>
}

export default function ApplicationTime(){
 const post=articles.applicationTime;
 return <ShortArticle page="applicationTime" visual={<figure className="column-photo">
  <img src={image(post.cover)} width={post.width} height={post.height} alt="準備開始營業的街邊咖啡店"/>
 </figure>} lead={<>
  <p>「下週五試營運，現在申請來得及嗎？」光看送件日期，還不能確定哪天能接單。菜單是否定案、文件是否需要補件，以及門市能否開通，都會影響上線時間。</p>
  <p><strong>本站無法即時查件。</strong>已送件請找原申辦窗口，提供分店名稱、地區與大約送件日期，不用重填申請。</p>
  <p><a className="text-link" href="#stages">查看 4 種情況與詢問範本 ↓</a></p>
 </>}>
  <div className="column-body">
   <h2 id="form-status">填完 Google 表單，就算送審了嗎？</h2>
   <p>看到表單送出成功，代表你已經提交資料。專員還要和你確認合作條件、簽約及文件。若不確定進度，先找原申辦窗口核對，避免重複申請。</p>
   <h2 id="stages">你目前到哪一步？</h2>
   <p>本站無法即時查件。選擇目前的情況，查看下一步，或使用範本詢問原申辦窗口。</p>
   <div className="application-stages">{stages.map(stage=><Stage key={stage.title} stage={stage}/>)}</div>
   <p>傳給原申辦窗口前，請把【】換成店家資料。日期記不清楚可寫「上週三左右」。請保管好密碼及簡訊驗證碼。</p>
   <p>找不到原窗口？先翻找申請時的簡訊、信件或通訊紀錄。若當初透過本站申辦，可<a href={url('signupContact')}>查看本站申辦專員的聯絡方式</a>。</p>
   <h2>還沒送件，開幕前能先做什麼？</h2>
   <p>假設週五試營運只賣午餐，先圈出午餐能穩定供應的品項、價格和接單時間。晚餐還沒決定，可以先跟專員討論午餐菜單，並確認<a href={url('photos')}>餐點拍攝安排</a>。</p>
   <p>第一次申請可先看<a href={url('join','process')}>申辦流程圖解</a>。實際上線日期仍要依審核結果與門市開通狀態確認。</p>
   <LineLink intent="signup">新店申辦，請專員協助</LineLink>
  </div>
 </ShortArticle>
}
