import {useEffect,useState} from 'react';
import {CalendarDays,Share2,MessagesSquare,ArrowDown,Users} from 'lucide-react';
import {articles,image,signup,url} from '../../site';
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
  <p>你的店已經加入 Uber Eats，身邊也有朋友準備開店嗎？推薦新店加入並通過審核後，<b>推薦店家可獲得 1,000 元獎金。</b></p>
  <p>分享專員的 LINE 時，別忘了附上自己的店名和分店名，讓朋友在申辦前就能說清楚是誰介紹的。</p>
 </>} visual={<img className="referral-photo" src={image(articles.referral.cover)} width={articles.referral.width} height={articles.referral.height} fetchPriority="high" alt="餐廳店主在櫃檯用手機傳訊息"/>}>
  <div role="navigation" className="referral-jump" aria-label="店家推薦獎金重點">
   <a href="#eligibility"><Users aria-hidden="true"/>推薦資格<ArrowDown aria-hidden="true"/></a>
   <a href="#register"><MessagesSquare aria-hidden="true"/>LINE 範例<ArrowDown aria-hidden="true"/></a>
   <a href="#payout"><CalendarDays aria-hidden="true"/>入帳時間<ArrowDown aria-hidden="true"/></a>
  </div>
  <div className="column-body help-body signup-guide referral-body">
   <h2 id="eligibility">家人開店，也能領推薦獎金嗎？</h2>
   <p>先看兩家店的負責人。假設你是早餐店的負責人，妹妹在附近開了一家麵店。只要<b>妹妹是麵店的實際負責人</b>，可先請專員確認雙方資格及目前活動條件，實際獎金依平台審核結果而定。</p>
   <p>如果兩家店的負責人都是你，即使店名、地址不同，也不能自己推薦自己。這種情況可以直接看<a href={url('newBranch')}>分店申請流程</a>，了解怎麼沿用原店菜單。</p>
   <dl>
    <div><dt>朋友開的是加盟店，可以推薦嗎？</dt><dd>請先提供品牌和分店名稱。部分連鎖品牌無法由業務專員辦理簽約，這類案件沒有推薦獎金。</dd></div>
    <div><dt>我是雲端廚房，可以推薦實體餐廳嗎？</dt><dd>可以。雲端廚房或虛擬廚房可以當推薦人，通過審核也能領獎金。若被推薦的新店是雲端廚房或虛擬廚房，就不符合資格。</dd></div>
   </dl>
   <h2 id="register">申請前，LINE 訊息怎麼寫？</h2>
   <p>以這兩家店為例，你先把專員的 LINE 傳給妹妹，再請她於申辦前告知專員推薦店名，方便協助登記。</p>
   <div className="refer-pair">
    <section className="referral-lead"><h3>推薦人</h3><p>把專員的 LINE 傳給朋友</p>
     <blockquote>這是我申辦 Uber Eats 的專員。妳加 LINE 時，記得說是「晨光早餐中山店」介紹的，請專員幫忙登記推薦。</blockquote>

     <ShareContact/>
    </section>
    <section className="referral-lead"><h3>新店負責人</h3><p>向專員說明是哪家店介紹的</p>
     <blockquote>您好，我是小滿麵店的負責人，店在台北中山區。晨光早餐中山店介紹我來申請 Uber Eats，請幫我確認推薦資格並登記，謝謝！</blockquote>
     <LineLink intent="signup">加 LINE 告知推薦店名</LineLink>
    </section>
   </div>
   <h3>已經送件，才想起忘了說推薦店名？</h3>
   <p>請盡快向原申辦窗口提供兩家店的完整店名和送件日期，確認是否還能補登。能否補登需由窗口查核，請勿重複送件。</p>
   <h2 id="payout">1,000 元推薦獎金什麼時候入帳？</h2>
   <p>假設妹妹的麵店在 3 月底簽約，4 月 8 日完成第一筆外送。依本站專員協助辦理的流程，<b>預計 6 月進入審核</b>，實際入帳日還要看審核及撥款進度。</p>
   <ol className="referral-timeline" aria-label="推薦獎金審核時間範例">
    <li><b>4 月 8 日</b><div><h3>完成首筆外送</h3><p>從麵店完成第一筆外送訂單起算。簽約、收到平板或開通都還不算完成首單。</p></div></li>
    <li><b>5 月 8 日</b><div><h3>持續營運滿一個月</h3><p>若推薦店家或新店任一方過早解約，就無法領取獎金。</p></div></li>
    <li><b>6 月</b><div><h3>進入次月審核</h3><p>通過審核後，獎金會併入<b>早餐店的 Uber Eats 貨款</b>一起匯入。</p></div></li>
   </ol>
   <h3>到了預計審核月份，還沒看到獎金？</h3>
   <p>先向原申辦窗口確認推薦紀錄、首筆外送完成日期和審核結果。若已確認發放，請核對<b>推薦店家</b>的貨款明細，再依<a href={url('paymentTrace')}>帳款查詢步驟</a>比對銀行入帳紀錄。</p>
   <p>活動資格及獎金發放最終以公司審核結果為準。</p>
  </div>
 </ShortArticle>
}
