import {MapPin,Store,CalendarDays,Utensils} from 'lucide-react';
import {applicationForm} from '../../shared/application-entry';
import {url} from '../../site';
import {ShortArticle} from '../../shared/short-article';
import {LineLink} from '../../shared/contact';


export default function NewBranch(){
 return <ShortArticle page="newBranch" lead={<>
  <p><b>每家分店都要另外申請接單帳號。</b>即使店名和負責人相同，顧客能不能點餐、外送員要去哪裡取餐，都取決於接單門市的位置。</p>
  <p>假設你的早餐店原本在台北大安，現在要到高雄左營開分店。若只用大安店的帳號，左營的顧客會因距離太遠而無法下單，外送員也只會到台北取餐。</p>
 </>} visual={<div role="navigation" className="branch-sheet" aria-label="分店申辦重點">
  <h2><Store aria-hidden="true" size={22}/> 開第二家店，先看這三件事</h2>
  <a href="#owner"><MapPin aria-hidden="true"/><span>分店要怎麼申請？<small>先填申請表，再加 LINE 聯絡專員</small></span></a>
  <a href="#menu-differences"><Utensils aria-hidden="true"/><span>菜單和照片要重做嗎？<small>請專員複製原店菜單，缺照片再補拍</small></span></a>
  <a href="#timing"><CalendarDays aria-hidden="true"/><span>開幕前多久要辦？<small>建議至少預留一週，另計補件與拍攝時間</small></span></a>
 </div>}>
  <div className="column-body help-body branch-guide">
   <h2 id="owner">原店已經簽約，分店還要再簽嗎？</h2>
   <p><b>要。</b>每個新店點都要提供資料並簽約。直營店或加盟店請先向總部確認由誰辦理。</p>
   <p><b>總部已經代辦了嗎？</b>先向總部確認這家分店是否已送件。已送件就直接向原窗口<a href={url('applicationTime','stages')}>詢問進度</a>，不用重填。</p>
   <details className="branch-policy">
    <summary>原店搬家或家人介紹，填表前要確認什麼？</summary>
    <p><b>原店要搬家？</b> 搬遷前，請先<a href={url('signupContact','relocation')}>確認新店點能否另行簽約</a>。</p>
    <p><b>家人介紹你開店？</b> 兩店負責人不同時，可先<a href={url('referral','eligibility')}>查看推薦獎金條件</a>，申辦前用 LINE 告知推薦店名。</p>
   </details>
   <ol className="reward-steps">
    <li><a href={applicationForm} target="_blank" rel="noopener noreferrer">先填寫分店申請表單</a><p>請填新分店的店名和完整地址。Google 表單需填寫負責人身分證字號，請先確認由誰填寫。</p></li>
    <li><LineLink inline intent="signup">填完後，加 LINE 聯絡申辦專員</LineLink><p>說明原店、新分店和開幕日期，不用在 LINE 再傳身分證字號。<a href={url('applicationTime','form-status')}>填完表單後，怎麼確認是否已送審？</a></p>
     <blockquote id="contact" className="merchant-note">您好，我已經填好高雄左營店的申請表，預計下個月 15 日開幕。想沿用台北大安店的菜單，請問還要準備哪些資料？</blockquote>
    </li>
    <li><b>簽署合約，備齊文件送審</b><p>確認合作條件後簽約。申請文件可請專員協助上傳，也可以依照<a href={url('aml','upload')}>圖文教學自行上傳</a>。</p></li>
   </ol>
   <h2 id="menu-differences">菜單和餐點照可以沿用嗎？</h2>
   <p>可以請專員<b>複製原店菜單</b>。直接告訴專員哪一家店的菜單最接近，再列出分店的供餐時間、價格和品項差異，就能省下重新建檔和上架後逐項修改的時間。</p>
   <blockquote className="merchant-note">左營店早上七點開始供餐，蛋餅改成 40 元。這家店不賣炸物，套餐裡的炸物加購也請一起拿掉。</blockquote>
   <p>如果原店照片與分店供應的餐點相符，經專員確認可以沿用，就能省去重拍。新分店多了幾道招牌菜，也可以趁這次<a href={url('photos')}>安排補拍</a>。</p>
   <h2 id="timing">想趕上開幕，多久前要申請？</h2>
   <p><b>建議至少預留一週。</b>進度主要取決於資料何時備齊。即使已簽約、免拍照，仍需上傳文件，等系統審核、菜單建置完成後再寄送平板。加上物流時間，無法保證七天內上線。</p>
   <p><b>還在裝修，開幕日沒定？</b>可以先談合作、整理菜單，建議等距離開幕兩個月內再正式送件。</p>
   <p><b>平板到了，開幕卻延期？</b>收到平板不必當天開通。請儘早告知專員新的開幕日期，確認設備和開通安排。</p>
   <details className="branch-policy"><summary>一直沒接到訂單，兩個月後會自動解約嗎？</summary>
    <p>台灣商家主條款第 14 條沒有列出「兩個月沒有訂單就自動解約」的規定。店家正常上線但沒人下單，和店家申請暫時下線，是兩種情況。</p>
    <p>已營業的店若因裝修等原因要暫時下線，依台灣《商家營業時間調整》說明，暫時下線以兩個月為限，預計達兩個月以上須先辦理解約。請事先向<a href={url('merchantHelp','chat')}>商家客服</a>確認日期。</p>
    <p>另依《Uber Eats 優食店家條款與細則》第 5 條設備押金規定，若連續 45 日以上未使用 Uber Eats 應用程式，須在 10 日內返還適用的借用設備。這項規定看的是使用狀況，不是訂單筆數。實際適用條件請核對已簽署的合約。</p>
   </details>
   <h2 id="opening-check">開始接單前，確認畫面顯示的是新分店</h2>
   <p>登入平板核對店名和取餐地址，確認廚房準備好再依<a href={url('frontdesk','activate')}>平板開通教學</a>操作。用顧客 App 選擇新店附近的外送地址，找到新分店，檢查供餐時段、價格及套餐加購選項。</p>
  </div>
 </ShortArticle>
}
