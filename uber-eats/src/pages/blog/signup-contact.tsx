import {useEffect,useState} from 'react';
import {Phone,ArrowRight,Share2} from 'lucide-react';
import {ORIGIN,dial,image,signup,url} from '../../site';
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
 const text='這是 Uber Eats 商家申辦專員的聯絡方式。你可以先說店在哪一區、賣什麼、預計何時開幕，再請專員說明費用和申請流程。';
 const link=ORIGIN+url('signupContact');
 async function send(){
  try{await navigator.share({text,url:link})}
  catch(e){if(!(e instanceof DOMException&&e.name==='AbortError'))setShare(false)}
 }
 return <>
  <p>把下面這段話和網址一起轉給朋友，讓他自己選擇加 LINE 或打電話。你不用代填朋友的資料。</p>
  <blockquote className="merchant-note">{text}<a href={url('signupContact')}>{link}</a></blockquote>
  {canShare?<button className="refer-share" type="button" onClick={send}><Share2 size={18}/>分享介紹文字與網址</button>:<p className="service-note">可選取上方文字和網址，貼到朋友的對話中。</p>}
 </>
}

export default function SignupContact(){
 return <ShortArticle page="signupContact" lead={<>
  <p>先傳店名、營業地區和販售品項。本站專員會說明合作費用、需要的資料，以及從申請到上線的步驟。</p>
  <SignupLinks/>
  <p className="service-note">已接單的店家有訂單、帳款或設備問題？請直接<a href={url('merchantHelp')}>聯絡商家客服</a>。</p>
 </>} visual={<img className="signup-photo" src={image('hero/owner.webp')} width="1536" height="1024" alt="餐廳店主在櫃檯準備外送餐點"/>}>
  <div className="column-body help-body">
   <h2 id="first-contact">第一次聯絡，怎麼說？</h2>
   <dl>
    <div><dt>第一次申請</dt><dd>「我在桃園市中壢區開早餐店，店名是晨光早餐，預計下個月開幕，想了解合作費用。」菜單還沒定案也可以先談。</dd></div>
    <div id="branch"><dt>同品牌再開分店</dt><dd>「原本有台北店，下個月要在新竹開第二間，新店的菜單有些不同。」先說新分店的位置、開幕時間，以及由總部或分店負責簽約。<a href={url('newBranch')}>看原店與分店對照表</a></dd></div>
    <div><dt>重新合作或接手店面</dt><dd>「這個店址以前有加入過，現在換我經營。」說明原店是否已停止合作、經營者是否變更，先確認適用的辦理方式。請勿傳送前店主的帳密。</dd></div>
   </dl>
   <h2 id="refer">想介紹朋友申辦，怎麼轉給他？</h2>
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
