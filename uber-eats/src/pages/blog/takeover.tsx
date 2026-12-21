import {useEffect,useRef,useState} from 'react';
import {Copy,Check,ChevronDown} from 'lucide-react';
import {articles,image,support,url} from '../../site';
import {ShortArticle} from '../../shared/short-article';
import {LineLink} from '../../shared/contact';

const message=`您好，我最近接手了一間餐廳，想詢問 Uber Eats 的申請方式。

原本店名：【原店名】
接手後店名：【新店名】
店家地址：【地址】
預計開幕日期：【日期】

想請您協助確認是否可以重新申辦，謝謝！`;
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
  <small>尚未確定的資料可以先留空。</small>
  {state==='manual'&&<small role="status">請選取上方文字，手動複製。</small>}
  <LineLink intent="signup">加 LINE 詢問專員</LineLink>
 </div>
}

function HandoverChecklist(){
 const panel=useRef<HTMLDetailsElement>(null);
 useEffect(()=>{
  // Open the checklist for existing links to the reconciliation section.
  const reveal=()=>{if(location.hash==='#payment'&&panel.current)panel.current.open=true};
  reveal();
  window.addEventListener('hashchange',reveal);
  return ()=>window.removeEventListener('hashchange',reveal);
 },[]);
 return <details className="handover-checklist" id="payment" ref={panel}>
  <summary><span>接手餐廳前，還有哪些事情需要注意？<small>查看交接、對帳與開店準備清單</small></span><ChevronDown size={22} aria-hidden="true"/></summary>
  <ol className="reward-steps">
   <li><b>確認最後營業日期</b><p>雙方事先約定原店最後接單時間，以及新店預計開始營業的日期。</p></li>
   <li><b>確認尚未入帳的款項</b><p>外送平台的訂單日期與實際入帳日期可能不同。建議雙方提前核對訂單與付款報表，避免交接後產生爭議。</p><p><a href={url('paymentTrace')}>查看付款週期與入帳說明 →</a></p></li>
   <li><b>預留新店申辦時間</b><p>如果希望開幕時就能提供外送服務，建議提前了解申請流程，並準備菜單、餐點照片及相關申辦資料。</p><p><a href={url('join','process')}>查看 Uber Eats 申請流程 →</a></p></li>
  </ol>
 </details>
}

export default function Takeover(){
 const {cover,width,height}=articles.takeover;
 return <ShortArticle page="takeover" lead={<>
  <p>假設你接手了「麥當當」的店面，準備創立自己的品牌「阿禾手作漢堡」。</p>
  <p><b>同一個地址、同樣賣漢堡，換了老闆和招牌，Uber Eats 需要重新申請嗎？</b></p>
  <p>如果你正準備接手店面，建議在開幕前先向申辦專員確認，提前安排申請與上線事宜。</p>
  <LineLink intent="signup">加 LINE 詢問申辦專員</LineLink>
 </>} visual={<figure className="handover-photo">
  <img src={image(cover)} width={width} height={height} alt="同一個 28 號店面，左邊是紅色招牌的麥當當，右邊是綠色招牌的阿禾手作漢堡"/>
  <figcaption>同一個地址，同樣賣漢堡，卻是兩個不同的品牌。</figcaption>
 </figure>}>
  <div className="column-body help-body branch-guide handover-guide">
   <h2 id="reapply">同樣是漢堡店，為什麼可能需要重新申請？</h2>
   <p>原本的店家是以「麥當當」的名義與 Uber Eats 簽約。</p>
   <p>當你接手店面，創立自己的品牌「阿禾手作漢堡」後，這間店已經不再屬於「麥當當」這個品牌，與當初簽約時的情況有所不同。</p>
   <p>試著從消費者的角度想想。今天你想吃「麥當當」，打開 Uber Eats，卻發現裡面販售的是另一家手作漢堡店的餐點，應該也會感到困惑吧？</p>
   <p><b>即使地址相同、販售的餐點類似，對消費者而言，這也已經是兩家不同的餐廳。</b></p>
   <p>因此，接手店面後如果準備經營自己的品牌，就有可能需要重新申辦 Uber Eats。<a href="#confirm">先請專員確認申辦方式</a>。</p>
   <p><a href={url('join','process')}>了解新店申辦流程 →</a></p>

   <h2 id="confirm">原本的店家已經沒有營業了，還能申請嗎？</h2>
   <p>有些店面在頂讓之前就已經停止營業一段時間，連原店家也不清楚先前的 Uber Eats 合作狀況。</p>
   <p>遇到以下情況，都可以先向申辦專員詢問。</p>
   <ul className="handover-cases">
    <li>接手後準備經營自己的品牌。</li>
    <li>原店家已經歇業一段時間。</li>
    <li>原店家很久沒有使用 Uber Eats 接單。</li>
    <li>不確定原店家是否仍有合作關係。</li>
    <li>無法聯繫原店家確認先前的申辦狀況。</li>
   </ul>
   <p>每間店的情況可能不同，即使還沒有正式開幕，也可以提前詢問，確認適合的申辦方式。</p>
   <h3>不知道怎麼詢問？可以直接複製以下內容</h3>
   <Inquiry/>

   <h2 id="owner">如果店名和品牌都沒有改變呢？</h2>
   <p>例如，原本就是「阿禾手作漢堡」，接手後仍然經營「阿禾手作漢堡」，餐廳也持續正常營業與接單，只有負責人發生變動。</p>
   <p>這類情況可能涉及負責人變更及合約更換手續，可透過 Uber Eats 商家客服協助辦理。</p>
   <p><b style={{overflowWrap:"anywhere"}}>{support.general}</b><br/><a href={url('generalEmail')}>查看商家客服寄信教學 →</a></p>
   <p>如果原店曾經停止營業，或不確定自己的情況是否適用，建議<a href="#confirm">先向申辦專員確認</a>，再安排後續作業。</p>
   <HandoverChecklist/>
   <h2>準備接手店面，開始自己的餐飲事業？</h2>
   <p>無論是第一次創業、接手現有餐廳，或準備成立自己的品牌，都可以先與申辦專員聊聊。</p>
   <p>提供店家所在地、原店名及預計經營的品牌，讓專員協助了解申辦方式，提前規劃外送上線事宜。</p>
   <div className="handover-actions"><LineLink intent="signup">加 LINE 免費諮詢</LineLink><a href={url('faq','new-shop')}>了解加入 Uber Eats 的申請條件 →</a></div>
  </div>
 </ShortArticle>
}
