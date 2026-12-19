import {useEffect,useState} from 'react';
import {CalendarDays,Share2,MessagesSquare,Store,Users} from 'lucide-react';
import {signup,url} from '../../site';
import {ShortArticle} from '../../shared/short-article';
import {LineLink} from '../../shared/contact';

function ShareContact(){
 const [available,setAvailable]=useState(false);
 useEffect(()=>setAvailable(typeof navigator.share==='function'),[]);
 async function share(){
  try{
   await navigator.share({text:'這是 Uber Eats 申辦專員的 LINE。加好友後，請先告訴專員是我們店介紹的，記得附上完整店名和分店名，請專員幫忙登記推薦。',url:signup.line});
  }catch(error){
   if(!(error instanceof DOMException&&error.name==='AbortError'))setAvailable(false);
  }
 }
 return available?<button type="button" className="refer-share" onClick={share}><Share2 size={18} aria-hidden="true"/>分享專員 LINE 給朋友</button>:null;
}

export default function Referral(){
 return <ShortArticle page="referral" lead={<>
  <p>朋友準備開店，想請你介紹 Uber Eats 申辦專員嗎？如果你的店已經與 Uber Eats 合作，推薦新店加入並通過審核後，<b>可由你的店獲得 1,000 元推薦獎金。</b></p>
  <p>轉傳專員的 LINE 時，記得把自己的店名和分店名一起傳給朋友。請朋友在申辦前就說明是誰介紹的，專員才能協助登記。</p>
 </>} visual={<div role="navigation" className="branch-sheet" aria-label="店家推薦獎金重點">
  <h2><Store aria-hidden="true" size={22}/> 推薦前，先看這三件事</h2>
  <a href="#eligibility"><Users aria-hidden="true"/><span>我的店可以推薦誰？<small>家人開店、連鎖加盟與雲端廚房</small></span></a>
  <a href="#register"><MessagesSquare aria-hidden="true"/><span>怎麼向專員登記？<small>推薦人與新店各有一段 LINE 範例</small></span></a>
  <a href="#payout"><CalendarDays aria-hidden="true"/><span>獎金什麼時候入帳？<small>從第一筆外送訂單算給你看</small></span></a>
 </div>}>
  <div className="column-body help-body signup-guide">
   <h2 id="eligibility">家人開店，也能領推薦獎金嗎？</h2>
   <p>先看兩家店的負責人。假設你經營一家已加入 Uber Eats 的早餐店，妹妹在附近開了一家麵店，<b>妹妹是麵店的實際負責人</b>，你就可以推薦她，接著再確認新店是否符合活動條件。</p>
   <p>如果兩家店的負責人都是你，即使店名、地址不同，也不能自己推薦自己。這種情況可以直接看<a href={url('newBranch')}>分店申請流程</a>，了解怎麼沿用原店菜單。</p>
   <dl>
    <div><dt>朋友開的是加盟店，可以推薦嗎？</dt><dd>請先提供品牌和分店名稱。部分連鎖品牌無法由業務專員辦理簽約，這類案件沒有推薦獎金。</dd></div>
    <div><dt>我是雲端廚房，可以推薦實體餐廳嗎？</dt><dd>可以。雲端廚房或虛擬廚房可以當推薦人，通過審核也能領獎金。若被推薦的新店是雲端廚房或虛擬廚房，就不符合資格。</dd></div>
   </dl>
   <h2 id="register">申請前，LINE 訊息怎麼寫？</h2>
   <p>透過本站申辦專員辦理時，請新店在申請前用 LINE 告知推薦店名。以剛才的早餐店和麵店為例，兩邊可以這樣說。</p>
   <div className="refer-pair">
    <section className="referral-lead"><h3>早餐店傳給妹妹</h3>
     <blockquote>這是我申辦 Uber Eats 的專員。妳加 LINE 時，記得說是「晨光早餐中山店」介紹的，請專員幫忙登記推薦。</blockquote>
     <p>有多家門市時，別只寫品牌名，記得加上分店名。</p>
     <ShareContact/>
    </section>
    <section className="referral-lead"><h3>妹妹傳給申辦專員</h3>
     <blockquote>您好，我是小滿麵店的負責人，店在台北中山區。晨光早餐中山店介紹我來申請 Uber Eats，請幫我確認推薦資格並登記，謝謝！</blockquote>
     <LineLink intent="signup">加 LINE 告知推薦店名</LineLink>
    </section>
   </div>
   <h3>已經送件，才想起忘了說推薦店名？</h3>
   <p>請盡快向原申辦窗口提供兩家店的完整店名和送件日期，確認是否還能補登。能否補登需由窗口查核，請勿重複送件。</p>
   <h2 id="payout">1,000 元推薦獎金什麼時候入帳？</h2>
   <p>假設妹妹的麵店在 3 月底簽約，直到 <b>4 月 8 日才完成第一筆外送訂單</b>。依本站專員協助辦理的流程，早餐店可以這樣估算審核時間。</p>
   <ol className="reward-steps">
    <li><b>4 月 8 日，完成首筆外送</b><p>從完成外送訂單當天起算。簽約、收到平板或開通都還不算完成首單。</p></li>
    <li><b>5 月 8 日，營運滿一個月</b><p>新店要持續營運。若推薦店家或新店任一方過早解約，就無法領取獎金。</p></li>
    <li><b>6 月，進入次月審核</b><p>審核通過後，獎金會併入早餐店的 Uber Eats 貨款一起匯入。6 月是預計審核月份，實際匯款日仍要看審核及撥款進度。</p></li>
   </ol>
   <h3>到了預計審核月份，還沒看到獎金？</h3>
   <p>先向原申辦窗口確認推薦紀錄、首筆外送完成日期和審核結果。若已確認發放，請核對<b>推薦店家</b>的貨款明細，再依<a href={url('paymentTrace')}>帳款查詢步驟</a>比對銀行入帳紀錄。</p>
   <p>活動資格及獎金發放最終以公司審核結果為準。</p>
  </div>
 </ShortArticle>
}
