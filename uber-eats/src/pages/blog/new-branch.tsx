import {MapPin,Store,CalendarDays,Utensils} from 'lucide-react';
import {url} from '../../site';
import {ShortArticle} from '../../shared/short-article';
import {LineLink} from '../../shared/contact';
import {SignupLinks} from './signup-contact';

export default function NewBranch(){
 return <ShortArticle page="newBranch" lead={<>
  <p><b>開新分店，要為新店另外申請一個接單帳號。</b>Uber Eats 以實際接單、出餐的店點為單位。即使負責人相同，兩家店也不能共用同一個接單帳號。</p>
  <p>假設原店在台北，新店開在高雄。若只用台北店的帳號，外送員會依訂單到台北取餐。顧客能點哪些店也受外送距離限制，在高雄無法從台北店下單外送。</p>
  <SignupLinks/>
 </>} visual={<div role="navigation" className="branch-sheet" aria-label="分店申辦重點">
  <h2><Store aria-hidden="true" size={22}/> 開第二家店，先看這三件事</h2>
  <a href="#owner"><MapPin aria-hidden="true"/><span>新分店要準備什麼？<small>提供分店資料，重新簽約</small></span></a>
  <a href="#menu-differences"><Utensils aria-hidden="true"/><span>菜單和照片要重做嗎？<small>請專員複製原店菜單，缺照片再補拍</small></span></a>
  <a href="#timing"><CalendarDays aria-hidden="true"/><span>開幕前多久要辦？<small>建議至少預留一週，另計補件與拍攝時間</small></span></a>
 </div>}>
  <div className="column-body help-body branch-guide">
   <h2 id="owner">原店已經簽約，分店還要再簽嗎？</h2>
   <p>要。新增分店和第一次申請一樣，都需要提供分店資料並簽署合約。若總部已經送件，請向原窗口<a href={url('applicationTime','stages')}>詢問進度</a>，不用重複填表。</p>
   <p><b>原店要搬家，沒有多開一家？</b> 請先<a href={url('signupContact','relocation')}>聯絡申辦專員確認新店點資格</a>。符合平台規範時，可按新店另行簽約。</p>
   <ol className="reward-steps">
    <li><a href="https://forms.gle/xYbE3sHyHGh6vvdy9" target="_blank" rel="noopener noreferrer">先填寫分店申請表單</a><p>請填寫新分店的店名和完整地址。直營店或加盟店可先向總部確認由誰簽約。</p></li>
    <li><LineLink inline intent="signup">填完後，加 LINE 聯絡申辦專員</LineLink><p>告訴專員「我已填好分店申請表」，並附上分店名稱和預計開幕日。若想複製菜單，也請註明要複製哪一家店的菜單。</p></li>
   </ol>
   <p>接著請依分店的申辦身分備齊資料、簽署合約並上傳文件。專員可以協助設定，也可以<a href={url('aml','upload')}>自行上傳</a>。</p>
   <h2 id="menu-differences">請專員複製菜單，省下重新建檔的時間</h2>
   <p>告訴申辦專員要複製哪一家分店的菜單，再一次列出新店有差異的地方。這樣能減少來回確認，也能省下上架後逐項改價、調整套餐的時間。</p>
   <blockquote className="merchant-note">例如「請複製台北大安店的菜單。高雄左營店早上七點開始供餐，蛋餅改成 40 元，不賣炸物，套餐裡的炸物加購也請一起拿掉。」</blockquote>
   <p><b>照片夠用，可以省去重拍。</b>若原店餐點照和分店實際餐點相符、可供沿用，請專員一併確認。若新品或招牌餐還缺照片，可以趁申辦時<a href={url('photos')}>安排補拍</a>。</p>
   <h2 id="timing">多久能上線？建議至少預留一週</h2>
   <p>最影響進度的是資料多久能備齊。就算已簽約、不必拍照，仍要等文件上傳、系統審核及菜單建置完成，才會安排寄送平板。把物流時間也算進去，<b>一週是建議預留的時間，不能保證七天內上線。</b></p>
   <p>建議不要提前超過兩個月正式送件。開幕日還不確定，可以先談合作、準備菜單。收到平板不必當天就開通。若裝修延期，請儘早告知專員，重新確認寄送及開通安排。</p>
   <details className="branch-policy"><summary>一直沒接到訂單，兩個月後會自動解約嗎？</summary>
    <p>台灣商家主條款第 14 條沒有列出「兩個月沒有訂單就自動解約」的規定。店家正常上線但沒人下單，和店家申請暫時下線，是兩種情況。</p>
    <p>已營業的店若因裝修等原因要暫時下線，依台灣《商家營業時間調整》說明，暫時下線以兩個月為限，預計達兩個月以上須先辦理解約。請事先向<a href={url('merchantHelp','chat')}>商家客服</a>確認日期。</p>
    <p>另依《Uber Eats 優食店家條款與細則》第 5 條設備押金規定，若連續 45 日以上未使用 Uber Eats 應用程式，須在 10 日內返還適用的借用設備。這項規定看的是使用狀況，不是訂單筆數。實際適用條件請核對已簽署的合約。</p>
   </details>
   <h2 id="contact">想趕上開幕，第一則 LINE 怎麼說？</h2>
   <blockquote className="merchant-note">您好，我們原店是【店名／分店】，已填好【新分店店名】的分店申請表，地址是【完整地址】，預計【日期】開幕。想複製原店菜單，請協助確認申辦資料和時程。</blockquote>
   <p>若新分店由家人擔任不同的負責人，請一開始就告訴專員是哪家店推薦，先確認<a href={url('signupContact','refer')}>1,000 元店家推薦獎金資格</a>。部分連鎖品牌無法由業務簽約，不適用推薦獎金。最終以公司審核結果為準。</p>
   <SignupLinks/>
   <h2 id="opening-check">開始接單前，確認畫面顯示的是新分店</h2>
   <p>登入平板核對店名和取餐地址，確認廚房準備好再依<a href={url('frontdesk','activate')}>平板開通教學</a>操作。用顧客 App 選擇新店附近的外送地址，找到新分店，檢查供餐時段、價格及套餐加購選項。</p>
  </div>
 </ShortArticle>
}
