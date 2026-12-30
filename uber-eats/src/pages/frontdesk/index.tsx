import {Check, Wifi, MessageCircle, PhoneCall} from 'lucide-react';
import {image,url} from '../../site';
import {Tutorial,TutorialImage,SupportPhone,type Lesson} from '../../shared/tutorial';

const lessons:Lesson[]=[
 {id:'wifi',short:'連上 Wi-Fi',heading:'平板開機，連上店內 Wi-Fi',body:<>
   <ol className="how-to">
    <li><strong>打開 Wi-Fi 設定</strong><p>插上充電器，長按電源鍵開機。若看到網路選單，直接選 Wi-Fi。已在桌面就點「設定」→「Wi-Fi」，部分機型會先看到「網路和網際網路」。</p></li>
    <li><strong>選店裡的網路名稱</strong><p>開啟 Wi-Fi，點選店內網路，輸入無線網路密碼，再按「連線」。密碼的英文字母要分大小寫。</p></li>
    <li><strong>確認顯示「已連線」</strong><p>如果顯示「無法存取網際網路」，先確認手機連上同一個 Wi-Fi 能否上網，再把平板的 Wi-Fi 關掉，等 10 秒後重開。</p></li>
   </ol>
   <aside className="lesson-note"><Wifi size={22}/><p><b>店裡還沒裝網路？</b>先在手機開啟行動數據和「個人熱點」，再用平板選取手機的熱點名稱，輸入熱點密碼。手機離店或關掉熱點，平板就會斷線。</p></aside>
  </>},
 {id:'login',short:'登入接單前台',heading:'找出接單帳號，登入平板',body:<>
   <div className="lesson-split">
    <div>
     <h3>帳號和密碼在哪裡？</h3>
     <p>先看平板盒內手冊上的貼紙。找不到手冊，就到簽約信箱搜尋「您的餐廳已在 Uber Eats 正式上線」或「登入資訊」。</p>
     <p>找出接單 App 專用的帳號，通常以 <b>@ubereats.com</b> 結尾。密碼若已更改，請用最新的一組。</p>
     <img className="orders-icon" src={image('frontdesk/app.png')} alt="Uber Eats 訂單管理工具的黑色圖示，左下有綠色小收據" width="493" height="118" loading="lazy"/>
    </div>
    <TutorialImage file="frontdesk/login.jpg" caption="前台登入畫面" alt="在電子郵件欄輸入自己門市的接單帳號，再按右下角「下一步」。圖中的帳號僅供示範。"/>
   </div>
   <ol className="how-to">
    <li><strong>打開「Uber Eats 訂單管理工具」</strong><p>認明黑底、綠色收據的圖示，英文名稱是 Uber Eats Orders。用店內平板開啟，選擇以電話號碼或電子郵件登入。</p></li>
    <li><strong>輸入完整的接單帳號</strong><p>連同 @ 後面的字一起輸入，按「下一步」或「繼續」，再輸入接單密碼。請勿使用 Google、Apple 快速登入或店主的個人帳號。</p></li>
    <li><strong>看右上角的營業狀態</strong><p>看到「訂單」畫面後，先核對門市。若已顯示「營業中」，就能接單，直接<a href="#first-order">看第一筆訂單怎麼接</a>。</p></li>
   </ol>
   <p className="lesson-hint">出現「沒有與此帳戶關聯的商店」？檢查是否用了後台信箱。若忘記接單密碼，請管理者到<a href={url('backend','users')}>後台的「使用者」重設</a>。</p>
  </>},
 {id:'activate',short:'致電客服開通',heading:'準備開賣了，怎麼請客服開通？',body:<>
   <p>平板顯示「無法使用」或「您的設定快完成了！」時，先請店主<a href={url('backend','setup')}>確認後台的待辦事項</a>，包括收款銀行帳戶和發票設定。確認廚房可以接單，再聯絡商家客服。</p>
   <div className="activation-box">
    <div className="activation-number">
     <h3><PhoneCall size={20}/>Uber Eats 商家客服</h3>
     <SupportPhone/>
     <p>若開通通知另有指定電話，請依通知辦理。</p>
    </div>
    <div className="activation-script">
     <h3>接通後可以這樣說</h3>
     <blockquote>「您好，我是新合作店家，店名是＿＿，地址在＿＿。平板已經登入，現在顯示『無法使用』。我們今天可以開始接單，想請您確認資料是否齊全，協助開通。」</blockquote>
    </div>
   </div>
   <p>撥號後依語音提示轉接商家客服，準備好登記的店名、聯絡電話與信箱。依實際畫面說明狀況，請客服確認是否還要補件，以及何時能開始接單。</p>
   <aside className="lesson-note"><MessageCircle size={21}/><p><b>電話忙線？</b>若平板左下角有「客服」，點「客服聊天」→「開始對談」。也可從商家後台右下角的訊息圖示聯絡客服。請勿提供密碼或驗證碼。<a href={url('merchantHelp','pin')}>找不到 PIN 碼或手機打不通？</a></p></aside>
  </>},
 {id:'status',short:'確認能否接單',heading:'看右上角，確認能不能接單',body:<>
   <dl className="status-list">
    <div><dt className="available">營業中</dt><dd>目前可接單。保持網路穩定、螢幕亮著、接單 App 在前景，並確認聽得到提示音。</dd></div>
    <div><dt className="unavailable">無法使用</dt><dd>新店可能還沒開通。確認後台待辦已完成，準備開賣時<a href="#activate">請客服確認開通狀態</a>。</dd></div>
    <div><dt>已關閉</dt><dd>先確認今天是否已<a href={url('operations','holiday')}>設定休假</a>，再比對目前的菜單供應時段。若已到營業時間且沒有休假，請檢查網路和門市設定。</dd></div>
    <div><dt>暫停接單</dt><dd>營業時段臨時無法接單才使用，暫停期間會影響上線率。確認可以出餐後，依前台提示恢復接單。先前已接的訂單仍要處理。</dd></div>
   </dl>
   <p className="lesson-hint">還沒開幕？請先通知原申辦專員。若已上線，請將確定無法接單的日期<a href={url('operations','holiday')}>設定為全天休息</a>。<br/><a href={url('applicationTime','opening-delay')}>看開幕延期通知範例 →</a></p>
  </>},
 {id:'first-order',short:'接第一筆訂單',heading:'第一筆訂單來了',body:<>
   <div className="lesson-split">
    <ul className="check-steps">
     <li><Check/><span>點綠色的新訂單通知，依畫面提示接單。部分版本點通知就會接受訂單。</span></li>
     <li><Check/><span>核對品項、數量、加料和備註，留意備餐時間與預計取餐時間。</span></li>
     <li><Check/><span>備好餐點後依畫面標示「已備妥」，交餐前和外送夥伴核對訂單編號。</span></li>
    </ul>
    <TutorialImage file="frontdesk/first-order.png" caption="訂單畫面圖解" alt="圖中 ① 是訂單編號，③ 是備餐時間，④ 是餐點明細。請依實際版本的接單提示操作。"/>
   </div>
   <a className="topic-arrow" href={url('operations','availability')}>品項賣完了，怎麼暫停供應？<span aria-hidden="true">→</span></a>
  </>}
];

export default function Frontdesk(){
 return <Tutorial tool="frontdesk" lead="收到平板後，先準備店內 Wi-Fi 密碼和隨箱手冊。跟著步驟登入，再看營業狀態，確認是否需要打電話開通。" lessons={lessons}/>
}
