import {useState} from 'react';
import {Copy,Check} from 'lucide-react';
import {articles,image,support,url} from '../../site';
import {ShortArticle} from '../../shared/short-article';
import {LineLink} from '../../shared/contact';

const message='您好，我準備接手【地區】的【原店名】，接手後的店名是【新店名】，主要賣【餐點】，預計【日期】開店。想請您幫我確認，這間店適合以新店申請 Uber Eats 嗎？';
function Inquiry(){
 const [state,setState]=useState<'ready'|'copied'|'manual'>('ready');
 async function copy(){
  try{await navigator.clipboard.writeText(message);setState('copied')}
  catch{setState('manual')}
 }
 return <div className="handover-inquiry">
  <div><b>LINE 詢問範例</b><button type="button" onClick={copy}>
   {state==='copied'?<Check aria-hidden="true" size={17}/>:<Copy aria-hidden="true" size={17}/>}
   <span role="status">{state==='copied'?'已複製':'複製範例'}</span>
  </button></div>
  <blockquote>{message}</blockquote>
  {state==='manual'&&<small role="status">請選取上方文字，手動複製。</small>}
  <LineLink intent="signup">加 LINE 詢問專員</LineLink>
 </div>
}

export default function Takeover(){
 const {cover,width,height}=articles.takeover;
 return <ShortArticle page="takeover" lead={<>
  <p>假設你接手「麥當當」的店面，改開自創品牌「阿禾滷肉飯」。門牌還是 28 號，客人要找的卻是另一家店了。</p>
  <p><b>同一個地址，還能用新店的名義申請嗎？</b> 建議開幕前先告訴專員原店名、新品牌和預計開店日，確認適合的申辦方式。</p>
  <a className="handover-link" href="#confirm">看怎麼問申辦專員 ↓</a>
 </>} visual={<figure className="handover-photo">
  <img src={image(cover)} width={width} height={height} alt="同一個 28 號店面，左邊是紅色招牌的漢堡店，右邊改為綠色招牌的滷肉飯店"/>
  <figcaption>同一個門牌，從「麥當當」到「阿禾滷肉飯」</figcaption>
 </figure>}>
  <div className="column-body help-body branch-guide handover-guide">
   <h2 id="reapply">換了品牌，為什麼要再確認合約？</h2>
   <p>你和原老闆簽的頂讓合約，處理的是店面交接。原老闆和 Uber Eats 簽的合約，則關係到<b>誰以「麥當當」的名義接單、誰收取餐費</b>。</p>
   <p>現在要由你以「阿禾滷肉飯」的名義接單，就有可能需要重新簽約。即使你開的也是漢堡店，只要品牌和經營者換了，都建議先請專員確認。</p>
   <p><a href={url('join','process')}>先了解新店申辦流程 →</a></p>

   <h2 id="confirm">不確定能不能重新申辦，怎麼問？</h2>
   <p>原店已歇業一陣子、查不到接單紀錄，或你還沒決定新店名，都可以先問。把知道的部分填進範例，其餘寫「尚未確定」即可。</p>
   <Inquiry/>

   <h2 id="owner">店名和品牌都沒變，只換負責人呢？</h2>
   <p>如果原店持續接單，雙方也確認只需變更負責人，可寄信給商家客服 <b style={{overflowWrap:"anywhere"}}>{support.general}</b>，說明店名、分店及預計交接日，向客服確認身分核對及換約流程。<a href={url('generalEmail')}>查看客服寄信教學 →</a></p>
   <p>若同時有停業、改品牌或其他變動，<a href="#confirm">先請專員確認申辦方式</a>，再安排交接。</p>

   <h2 id="payment">交接當天，怎麼把帳對清楚？</h2>
   <ol className="reward-steps">
    <li><b>記下最後一筆訂單</b><p>雙方記下交接時間與最後一筆訂單。若還有餐點在製作，先說好由誰出餐。</p></li>
    <li><b>按訂單核對款項</b><p>交接後才入帳的款項，也可能包含交接前的訂單。各自核對有權查看的付款報表、訂單日期與收款帳戶。</p></li>
    <li><b>約好退款怎麼查</b><p>留下雙方聯絡方式。日後若有退款或調整款，找出原訂單，再依交接約定核對。</p></li>
   </ol>
   <p><a href={url('paymentTrace')}>查看付款期間與未入帳查詢步驟 →</a></p>
  </div>
 </ShortArticle>
}
