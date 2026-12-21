import {Store,Mail,ClipboardList,MessageCircle} from 'lucide-react';
import {support,url} from '../../site';
import {ShortArticle} from '../../shared/short-article';
import {LineLink} from '../../shared/contact';

export default function Takeover(){
 return <ShortArticle page="takeover" lead={<>
  <p>接手餐廳時，先確認兩件事。<b>接手後還是同一家店、同一個品牌嗎？原店最近一次接到 Uber Eats 訂單是什麼時候？</b></p>
  <p>以下是聯絡窗口建議，實際辦理方式以個案確認為準。就算地址和平板都沒換，也要確認合約由誰簽、何時生效，再安排接單。</p>
 </>} visual={<div role="navigation" className="branch-sheet" aria-label="頂讓交接重點">
  <h2><ClipboardList aria-hidden="true" size={22}/>先選最接近的情況</h2>
  <a href="#reapply"><Store aria-hidden="true"/><span>換店名或品牌，改開另一家店<small>找申辦專員重新申請</small></span></a>
  <a href="#confirm"><MessageCircle aria-hidden="true"/><span>很久沒接單，或不確定原店狀態<small>先請申辦專員確認</small></span></a>
  <a href="#owner"><Mail aria-hidden="true"/><span>同品牌、當月有接單，只換負責人<small>寄信給商家客服辦理變更</small></span></a>
 </div>}>
  <div className="column-body help-body branch-guide">
   <h2 id="reapply">接手店面，改開自己的店</h2>
   <p>例如「小巷早餐」頂讓後，你改開「好日早午餐」。即使沿用原有設備，原店最近也有訂單，仍請以新店身分聯絡申辦專員，安排重新申請。</p>
   <p><a href={url('join','process')}>查看新店申辦流程</a></p>
   <h2 id="confirm">原店很久沒接單，或查不到紀錄</h2>
   <p>即使沿用招牌，原店若已停業一段時間，請先讓申辦專員確認是否需要重新申辦。知道最後接單日就一起說明，不清楚也可以先詢問。</p>
   <blockquote className="merchant-note" style={{marginInline:0}}>你好，我預計下週接手台中北區的「小巷早餐」，會沿用原品牌。原店已經停業一段時間，最後接單日期不確定，想請你協助確認要怎麼申辦。</blockquote>
   <p><LineLink intent="signup">加 LINE 確認申辦方式</LineLink></p>
   <h2 id="owner">沿用原品牌，當月仍有接單</h2>
   <p>如果餐廳持續營業，只有負責人更換，請寄信至商家客服 <b style={{overflowWrap:"anywhere"}}>{support.general}</b> 申請變更負責人。信中說明完整店名、門市及預計交接日，依客服回覆完成身分核對及換約。</p>
   <p>只更新電話或信箱，無法完成換約。交接前請確認新合約的生效時間及後台使用權限。</p>
   <h2 id="payment">交接當期，先核對哪些帳款？</h2>
   <p>交接日和入帳日可能不同。只看銀行入帳金額，無法判斷每筆訂單屬於哪一方。建議雙方交接時一起記下三件事。</p>
   <ol className="reward-steps">
    <li><b>交接時間與最後一筆訂單</b><p>記下日期、時間及交接前最後一筆訂單。若還有正在製作的餐點，先確認由誰出餐及核對。</p></li>
    <li><b>付款期間與收款帳戶</b><p>各自從有權使用的後台核對訂單、費用、付款報表及收款帳戶。若帳戶或款項有疑問，先向帳務客服確認。</p></li>
    <li><b>後續退款與調整款</b><p>保留對帳紀錄。日後若出現退款或調整，依原訂單和雙方的交接約定核對。</p></li>
   </ol>
   <p><a href={url('paymentTrace')}>查看付款期間與未入帳查詢步驟</a></p>
  </div>
 </ShortArticle>
}
