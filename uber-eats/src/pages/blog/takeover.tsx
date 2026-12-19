import {Store,Mail,CalendarDays,ClipboardList} from 'lucide-react';
import {support,url} from '../../site';
import {ShortArticle} from '../../shared/short-article';
import {LineLink} from '../../shared/contact';

export default function Takeover(){
 return <ShortArticle page="takeover" lead={<>
  <p>接手一家有做 Uber Eats 的早餐店，明天就要換你開門，原本的平板還能繼續接單嗎？</p>
  <p>先問原店主兩件事：<b>接手後還用同一個品牌嗎？上一次接到 Uber Eats 訂單是哪一天？</b> 即使地址、設備都沒變，也要先確認合約和收款帳戶的交接安排。</p>
 </>} visual={<div role="navigation" className="branch-sheet" aria-label="頂讓交接重點">
  <h2><ClipboardList aria-hidden="true" size={22}/>接手店面，先看你的情況</h2>
  <a href="#reapply"><Store aria-hidden="true"/><span>換成另一家店，或已很久沒接單<small>聯絡申辦專員重新申請</small></span></a>
  <a href="#owner"><Mail aria-hidden="true"/><span>品牌相同，當月仍有接單<small>寄信給商家客服申請變更負責人</small></span></a>
  <a href="#payment"><CalendarDays aria-hidden="true"/><span>交接前後都在接單<small>看一筆雙週款項如何分給兩位店主</small></span></a>
 </div>}>
  <div className="column-body help-body branch-guide">
   <h2 id="reapply">什麼情況要重新申辦？</h2>
   <p>原本是「小巷早餐」，接手後換成自己的「好日早午餐」，店名和品牌都換了，即使昨天還有訂單，也要以新店重新申辦。另一種情況是<b>原店已經很久沒接到 Uber Eats 訂單</b>，即使沿用原品牌，也請聯絡申辦專員重新申請。</p>
   <p>聯絡時，說明原店名、新店名、地區、最後接單時間和預計開幕日。你可以這樣寫：</p>
   <blockquote className="merchant-note" style={{marginInline:0}}>你好，我接手台中北區的小巷早餐，原店上週還有接單。接下來會改成好日早午餐，預計下個月 1 日開幕，想重新申辦 Uber Eats。</blockquote>
   <p><LineLink intent="signup">加 LINE 聯絡專員重新申辦</LineLink></p>
   <h2 id="owner">沿用原品牌，這個月還有接單呢？</h2>
   <p>例如接手後仍叫「小巷早餐」，這個月也接過 Uber Eats 訂單，只有經營者更換。請直接寄信至商家客服 <b style={{overflowWrap:"anywhere"}}>{support.general}</b> 申請變更負責人。只改聯絡電話或信箱，合約仍未完成交接。</p>
   <p><b>剛好跨月交接？</b> 若原店上月 31 日還有接單，本月 1 日尚未開門，不能只看本月訂單數就認定已停業很久。遇到這種情況，請向客服確認原店合約狀態。</p>
   <h2 id="payment">交接日到了，這筆錢會匯給誰？</h2>
   <p>如果兩位店主接續營業，<b>交接日不一定是結算日。</b> Uber Eats 採雙週匯款，店家無法指定在交接當天撥款。款項會匯入撥款當下系統中已生效的收款帳戶，平台不會依你們約定的交接日自動拆成兩筆。</p>
   <p>假設這期從週一算起，第二週的週一開店前換人經營。雙方依報表核對後，確認這期共可收 30,000 元。</p>
   <ol className="reward-steps">
    <li><b>第一週｜週一至週日，原店主經營</b><p>核對這七天的訂單、費用及調整款後，原店主應分得 18,000 元。</p></li>
    <li><b>第二週｜週一至週日，新店主經營</b><p>同樣核對後，新店主應分得 12,000 元。兩人各做七天，金額也可能不同。</p></li>
    <li><b>撥款時｜確認哪個帳戶收到 30,000 元</b><p>若匯入原店主帳戶，原店主再轉 12,000 元給新店主。若匯入新店主帳戶，新店主就要轉 18,000 元給原店主。</p></li>
   </ol>
   <h2>交接前，兩位店主先約好三件事</h2>
   <p><b>訂單從哪一筆開始算？</b> 寫下交接日期、時間和最後一筆由原店主負責的訂單。若午餐時段換手，也要講好已接單但還沒出餐的訂單算誰的。</p>
   <p><b>誰負責對帳？</b> 雙方各自留存有權查看的訂單與結算明細，約好入帳後幾天內完成轉帳，並保留轉帳紀錄。</p>
   <p><b>下一期才扣的退款怎麼辦？</b> 例如交接前的訂單在交接後才退款，先約好如何依原訂單核對、補回差額。</p>
   <p>要確認交接日落在哪一期，可以先看<a href={url('paymentTrace')}>雙週收帳日曆與帳款查詢教學</a>，再和對方約定對帳日。</p>
  </div>
 </ShortArticle>
}
