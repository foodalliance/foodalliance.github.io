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
 const text='這是 Uber Eats 商家申辦專員的 LINE。申請前請先跟專員說是我們店介紹的，記得附上我們的店名和分店名稱，請他協助登記推薦。';
 async function send(){
  try{await navigator.share({text,url:signup.line})}
  catch(e){if(!(e instanceof DOMException&&e.name==='AbortError'))setShare(false)}
 }
 return <div className="referral-info">
  <p>已合作的店家推薦新店加入 Uber Eats，符合活動條件並通過公司審核後，可獲得 <b>1,000 元推薦獎金</b>。</p>
  <p><b>推薦的是連鎖品牌嗎？</b>部分連鎖品牌無法由業務專員辦理簽約，這類店家加入時，推薦人無法獲得獎金。請先提供品牌與分店名稱，讓專員確認。<b>是否發放獎金，最終以公司審核結果為準。</b></p>
  <div className="referral-lead">
   <h3>先用 LINE 告知推薦店名</h3>
   <p>透過本站專員辦理時，請新店在第一則訊息就寫清楚是哪家 Uber Eats 店家介紹的。連鎖店請加上分店名，方便專員協助登記。</p>
   <blockquote>您好，我是【新店名】，準備在【地區】申請加入，是【推薦店名＋分店名】介紹我來的，請幫我確認推薦資格並登記。</blockquote>
   <LineLink intent="signup">加 LINE 告知推薦店名</LineLink>
  </div>
  <h3>家人開店、雲端廚房也能推薦嗎？</h3>
  <dl>
   <div><dt>兩家店是同一位負責人</dt><dd>不能自己推薦自己。即使店名、地址不同，同一位負責人開第二家店也不符合推薦資格。</dd></div>
   <div><dt>第二家店由家人負責</dt><dd>例如原店負責人是媽媽，新店實際負責人是女兒，兩家店負責人不同，就可以提出推薦，仍須符合其他活動條件。</dd></div>
   <div><dt>雲端廚房或虛擬廚房</dt><dd>可以推薦實體餐廳加入，審核通過也能領獎金。反過來，如果被推薦的新店是雲端廚房或虛擬廚房，就不符合資格。</dd></div>
  </dl>
  <h3>推薦獎金什麼時候入帳？</h3>
  <ol className="reward-steps">
   <li><b>新店完成外送訂單</b><p>新店要實際接單並完成外送。只有簽約、收到平板或開通，還沒達到領獎條件。</p></li>
   <li><b>接單滿一個月，次月審核</b><p>新店完成首筆外送訂單並持續營運滿一個月後，系統於次月審核。若任一方過早解約，將無法獲得獎金。</p></li>
   <li><b>併入推薦店家的貨款</b><p>審核通過後，獎金會隨推薦店家的 Uber Eats 貨款一起匯入。是否符合資格及實際發放時間，最終以公司審核結果為準。</p></li>
  </ol>
  <h3>我是推薦人，怎麼介紹朋友？</h3>
  <p>把專員的 LINE 和你的店名、分店名一起傳給朋友，讓朋友自己聯絡。</p>
  <blockquote className="merchant-note">{text}</blockquote>
  {canShare?<button className="refer-share" type="button" onClick={send}><Share2 size={18}/>分享專員 LINE 給朋友</button>:<p>也可以請朋友直接聯絡新店申辦專線 {signup.phone}，再透過 LINE 告知推薦店名。</p>}
 </div>
}

export default function SignupContact(){
 return <ShortArticle page="signupContact" lead={<>
  <p>先傳店名、營業地區和販售品項。本站專員會說明合作費用、需要的資料，以及從申請到上線的步驟。</p>
  <SignupLinks/>
  <p className="service-note"><a href="#refer">朋友介紹你申辦？先看推薦獎金與登記方式</a></p>
  <p className="service-note">已接單的店家有訂單、帳款或設備問題？請直接<a href={url('merchantHelp')}>聯絡商家客服</a>。</p>
 </>} visual={<img className="signup-photo" src={image('hero/owner.webp')} width="1536" height="1024" alt="餐廳店主在櫃檯準備外送餐點"/>}>
  <div className="column-body help-body">
   <h2 id="first-contact">第一次聯絡，怎麼說？</h2>
   <dl>
    <div><dt>第一次申請</dt><dd>「我在桃園市中壢區開早餐店，店名是晨光早餐，預計下個月開幕，想了解合作費用。」菜單還沒定案也可以先談。</dd></div>
    <div id="branch"><dt>同品牌再開分店</dt><dd>「原本有台北店，下個月要在新竹開第二間，新店的菜單有些不同。」每個新店點都要另辦接單帳號。請提供分店店名、地址及預計開幕日，並告知要複製哪家店的菜單。<a href={url('newBranch')}>看分店申辦流程與時間</a></dd></div>
    <div><dt>重新合作或接手店面</dt><dd>「這個店址以前有加入過，現在換我經營。」說明原店是否已停止合作、經營者是否變更，先確認適用的辦理方式。請勿傳送前店主的帳密。</dd></div>
   </dl>
   <h2 id="relocation">店面搬家，可以用新店點簽約嗎？</h2>
   <p>要先確認新店點是否符合平台規範。請透過 LINE 告訴申辦專員原店名稱、新店所在地區、預計開幕日，以及原店是否繼續營業。符合條件時，專員可協助以新店點另行簽約。</p>
   <blockquote className="merchant-note">您好，我們是【原店名】，預計【日期】搬到【縣市、行政區】，原店會停止營業。想請您確認新店點能否另行簽約。</blockquote>
   <div className="signup-links"><LineLink intent="signup">加 LINE 確認新店點資格</LineLink></div>
   <h2 id="refer">推薦店家加入，哪些情況能領 1,000 元？</h2>
   <Referral/>
   <SignupLinks/>
   <p><a href={url('home','feedback')}>看看其他店家的 LINE 回饋</a></p>
   <h2>專員可以協助哪些事？</h2>
   <p>專員會協助整理申請資料、建立菜單、安排拍攝及核對上線設定。店家親自確認費用並簽署電子合約，依通知完成身分驗證。實際開通時間以審核與設定進度為準。</p>
   <p>申辦時可提出免費借用接單平板的需求，也能安排<a href={url('photos')}>免費拍攝 5 道餐點和 1 張封面</a>，或提供自己的餐點照。</p>
   <h3>文件上傳可以請專員幫忙嗎？</h3>
   <p>可以。申請文件需要上傳到系統，您可以請專員協助設定及上傳，也可以依照<a href={url('aml','upload')}>圖文教學自行上傳</a>。登入密碼和驗證碼請由本人輸入。</p>
   <p><a href={url('join','process')}>查看申辦流程圖解</a>　<a href={url('join','fees')}>簽約前確認費用</a></p>
   <h2>已經送件，還要再申請嗎？</h2>
   <p>本站無法即時查件。請先找原申辦窗口，不用重複填寫。參考<a href={url('applicationTime')}>申請進度與補件說明</a>準備詢問內容。</p>
   <a className="service-return" href={url('merchantHelp')}>已合作店家請找商家客服 <ArrowRight size={18}/></a>
  </div>
 </ShortArticle>
}
