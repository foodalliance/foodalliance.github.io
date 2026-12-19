import {useEffect,useState} from 'react';
import {Phone,ArrowRight,Share2} from 'lucide-react';
import {dial,image,signup,url} from '../../site';
import {LineLink,event} from '../../shared/contact';
import {ShortArticle} from '../../shared/short-article';

export function SignupLinks(){
 return <div className="signup-links">
  <LineLink intent="signup">加 LINE 找申辦專員</LineLink>
  <a className="signup-call" href={dial(signup.phone)} onClick={()=>event('click_phone')}>
   <Phone size={17} aria-hidden="true"/>新店申辦專線 {signup.phone}
  </a>
 </div>
}

function Referral(){
 const [canShare,setShare]=useState(false);
 useEffect(()=>setShare(typeof navigator.share==='function'),[]);
 const text='這是 Uber Eats 申辦專員的 LINE。你加好友後，記得先告訴專員是我們店介紹的，附上店名和分店名，請他幫忙登記推薦。';
 async function send(){
  try{await navigator.share({text,url:signup.line})}
  catch(e){if(!(e instanceof DOMException&&e.name==='AbortError'))setShare(false)}
 }
 return <div className="referral-info">
  <p>已合作的店家介紹新店加入 Uber Eats，符合條件並通過審核後，<b>推薦店家可獲得 1,000 元</b>。請在新店申辦前，先確認兩家店的資格。</p>
  <dl>
   <div><dt>兩家店的負責人是同一人嗎？</dt><dd>同一位負責人不能推薦自己的分店。若原店由媽媽負責，新店實際負責人是女兒，就可以提出推薦，仍須符合其他條件。</dd></div>
   <div><dt>被推薦的新店是實體餐廳嗎？</dt><dd>雲端廚房或虛擬廚房可以推薦實體餐廳，也能在審核通過後領取獎金，但不能作為被推薦的新店。</dd></div>
   <div><dt>新店屬於連鎖品牌嗎？</dt><dd>部分連鎖品牌無法由業務專員辦理簽約，這類案件沒有推薦獎金。請先提供品牌和分店名稱，讓專員確認。</dd></div>
  </dl>
  <h3>申請前，兩家店各要做什麼？</h3>
  <div className="refer-pair">
   <section className="referral-lead"><h4>我是推薦人</h4>
    <p>把專員的 LINE 和自己的店名、分店名一起傳給朋友。</p>
    <blockquote>{text}</blockquote>
    {canShare?<button className="refer-share" type="button" onClick={send}><Share2 size={18}/>分享專員 LINE 給朋友</button>:<p>若有多家分店，請註明這次由哪一家推薦。</p>}
   </section>
   <section className="referral-lead"><h4>我是準備申請的新店</h4>
    <p>第一次聯絡專員時，請務必用 LINE 告知推薦店名，方便專員協助登記。</p>
    <blockquote>您好，我是【新店名】，準備在【地區】開店，是【推薦店名＋分店名】介紹我來的，請幫我確認推薦資格並登記。</blockquote>
    <LineLink intent="signup">加 LINE 告知推薦店名</LineLink>
   </section>
  </div>
  <h3>推薦獎金什麼時候入帳？</h3>
  <ol className="reward-steps">
   <li><b>新店完成外送訂單</b><p>從新店完成第一筆外送訂單開始計算，簽約日和收到平板的日期都不算。</p></li>
   <li><b>接單滿一個月，次月審核</b><p>新店持續營運滿一個月後，系統會在下一個月審核。若任一方過早解約，將無法獲得獎金。</p></li>
   <li><b>併入推薦店家的貨款</b><p>審核通過後，獎金會隨推薦店家的 Uber Eats 貨款一起匯入。是否符合資格及實際發放時間，最終以公司審核結果為準。</p></li>
  </ol>
 </div>
}

export default function SignupContact(){
 return <ShortArticle page="signupContact" lead={<>
  <p>準備開店，想先了解費用和上線時間？用 LINE 傳店名、營業地區和餐點類型，或直接打電話給申辦專員。</p>
  <SignupLinks/>
  <div className="signup-topics" role="navigation" aria-label="依店況查看申辦方式">
   <a href="#first-contact">首次申請</a><a href="#branch">開分店</a><a href="#relocation">店面搬家</a><a href="#refer">推薦獎金</a>
  </div>
  <p className="service-note">已在接單，遇到訂單、帳款或設備問題？請<a href={url('merchantHelp')}>聯絡商家客服</a>。</p>
 </>} visual={<img className="signup-photo" src={image('hero/owner.webp')} width="1536" height="1024" alt="餐廳店主在櫃檯準備外送餐點"/>}>
  <div className="column-body help-body signup-guide">
   <h2 id="first-contact">第一次聯絡，怎麼說？</h2>
   <p>菜單還沒定案也能先問。說明預計何時開幕、最想了解什麼，專員就能依照店況說明。</p>
   <blockquote className="merchant-note">您好，我在桃園市中壢區開晨光早餐，主要賣蛋餅和三明治，預計下個月開幕。想了解合作費用，現在申請來得及嗎？</blockquote>
   <p>如果是其他合作店家介紹，請在第一則訊息寫上<a href="#refer">推薦店名和分店名</a>，方便專員協助登記。</p>
   <h2>專員可以協助哪些事？</h2>
   <p>專員會協助整理申請資料、建立菜單、安排拍攝及核對上線設定。店家親自確認費用並簽署電子合約，依通知完成身分驗證。實際開通時間以審核與設定進度為準。</p>
   <p>申辦時可提出免費借用接單平板的需求，也能安排<a href={url('photos')}>免費拍攝 5 道餐點和 1 張封面</a>，或提供自己的餐點照。</p>
   <h3>文件上傳可以請專員幫忙嗎？</h3>
   <p>可以。申請文件需要上傳到系統，您可以請專員協助設定及上傳，也可以依照<a href={url('aml','upload')}>圖文教學自行上傳</a>。登入密碼和驗證碼請由本人輸入。</p>
   <p><a href={url('join','process')}>查看申辦流程圖解</a>　<a href={url('join','fees')}>簽約前確認費用</a></p>
   <h3>已經送件，還要再申請嗎？</h3>
   <p>本站無法即時查件。請先找原申辦窗口，不用重複填寫。參考<a href={url('applicationTime')}>申請進度與補件說明</a>準備詢問內容。</p>
   <h2 id="branch">開分店、重新合作或接手店面，怎麼辦？</h2>
   <dl>
    <div><dt>原店繼續營業，另外開分店</dt><dd>每間門市都需要自己的接單帳號。請先<a href={url('newBranch')}>查看分店流程並填表</a>，再加 LINE 告知新店開幕日和想沿用哪間店的菜單。</dd></div>
    <div><dt>原店已結束合作，想再加入</dt><dd>告訴專員原店名、之前停止合作的時間和預計重新營業日，確認這次要準備哪些資料。</dd></div>
    <div><dt>接手別人的店面</dt><dd>不確定是否需要重新申辦？請先<LineLink inline intent="signup">加 LINE 找申辦專員確認</LineLink>。交接前也可以看看<a href={url('takeover')}>頂讓申辦與雙週拆帳範例</a>。</dd></div>
   </dl>
   <h2 id="relocation">店面搬家，可以用新店點簽約嗎？</h2>
   <p>符合平台規範時，專員可以協助新店點另行簽約。請先透過 LINE 說明搬遷計畫，並告知原店是否繼續營業。</p>
   <blockquote className="merchant-note">您好，我們是【原店名】，預計【日期】搬到【縣市、行政區】，原店會停止營業。想請您確認新店點能否另行簽約。</blockquote>
   <LineLink inline intent="signup">加 LINE 確認新店點資格</LineLink>
   <h2 id="refer">推薦店家加入，誰能領 1,000 元？</h2>
   <Referral/>
   <p>想知道新店完成首單後，哪個月才會審核？<a href={url('referral','payout')}>看推薦獎金入帳時間範例</a>。</p>
   <a className="service-return" href={url('home','feedback')}>看看其他店家的 LINE 回饋 <ArrowRight size={18}/></a>
  </div>
 </ShortArticle>
}
