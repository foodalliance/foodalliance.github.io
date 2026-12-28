import {Check,Clock3,FileText,MessageCircle,Plus,Receipt,ShieldCheck,Users} from 'lucide-react';
import {support,url} from '../../site';
import {Tutorial,TutorialImage,type Lesson} from '../../shared/tutorial';

const lessons:Lesson[]=[
 {id:'login',short:'第一次登入',heading:'到簽約信箱找歡迎信',body:<>
   <div className="lesson-split">
    <ol className="how-to">
     <li><strong>找出正確的信箱</strong><p>店主請用簽約時登記的電子信箱。受邀的店長或同事，請用管理者寄出邀請時填寫的信箱。</p></li>
     <li><strong>搜尋「歡迎使用 Uber Eats」</strong><p>也可以搜尋店名或 Uber Eats，並檢查垃圾郵件。歡迎信可用來登入後台，平板接單帳密會另外提供。</p></li>
     <li><strong>從信中按「登入」</strong><p>確認是寄給你店家的歡迎信，用 Chrome 或 Safari 開啟。後台可以直接用網頁操作，免下載 App。</p></li>
    </ol>
    <TutorialImage file="backend/welcome.jpg" caption="歡迎信範例" alt="歡迎信內文中間有綠色「登入」按鈕。請從自己信箱收到的歡迎信開啟。"/>
   </div>
   <ul className="account-cases">
    <li><b>這個信箱用過 Uber 或 Uber Eats</b><p>沿用同一個 Uber 帳號的登入方式，若畫面要求密碼，輸入原本設定的密碼。</p></li>
    <li><b>這個信箱第一次使用 Uber</b><p>從歡迎信依指示完成帳號設定及驗證。店家已送件就不用重新申請上架。</p></li>
   </ul>
  </>},
 {id:'sign-in',short:'日後登入',heading:'下次登入，直接開後台',body:<>
   <div className="lesson-split">
    <div>
      <p>已經有帳號？按下方按鈕登入 Uber Eats Manager，可將登入頁存成書籤。</p>
      <p className="manager-address"><a href="https://restaurant.uber.com" target="_blank" rel="noopener noreferrer">登入商家後台 ↗</a></p>
      <p>輸入有管理權限的信箱，按「繼續」，再依提示完成驗證。若自動帶入其他帳號，先切換回管理門市的帳號。</p>
    </div>
    <TutorialImage file="backend/login.png" caption="後台登入畫面" alt="在電子信箱欄位輸入簽約或受邀的信箱，再按「繼續」。請勿填入隨箱手冊上的平板接單帳號。"/>
   </div>
   <aside className="lesson-note"><ShieldCheck size={22}/><p><b>帳號安全</b>只在 Uber 登入頁輸入密碼和驗證碼。這個教學頁不會要求你登入或提供銀行資料。<a href={url('twoStep')}>設定雙步驟驗證與通行金鑰</a>　<a href="#help">查看登入問題</a></p></aside>
  </>},
 {id:'setup',short:'上線前檢查',heading:'登入後，先確認這三件事',body:<>
   <ul className="check-steps">
    <li><Check/><span><b>選對分店。</b>核對店名與地址。有多家店時，先從店家選單切換到要設定的門市。</span></li>
    <li><Check/><span><b>完成首頁待辦。</b>若看到「尚未完成設定」，依提示補齊上線資料及<a href={url('aml','upload')}>洗錢防制驗證文件</a>。到「付款」確認<a href={url('bankSetup')}>銀行帳戶</a>和<a href={url('invoiceSetup')}>發票設定</a>都已完成，並留意審核結果。</span></li>
    <li><Check/><span><b>核對菜單和供應時間。</b>檢查餐點、價格、加購選項及可接單時段。先修正差異，再通知現場同事準備接單。</span></li>
   </ul>
   <a href={url('frontdesk','activate')} className="topic-arrow">已經登入平板，但還不能接單？看開通步驟<span aria-hidden="true">→</span></a>
  </>},
 {id:'features',short:'後台能做什麼',heading:'改售價、看營業額，要去哪裡？',body:<>
   <div className="lesson-split menu-feature">
    <div>
     <h3>到「價目表」修改菜單</h3>
     <p>從「概覽」找到餐點，點進「價格及販售方式」即可修改售價，確認後按「儲存」。也能<a href={url('editing','items')}>新增餐點</a>、更新照片，或<a href={url('editing','modifiers')}>設定甜度、冰量和加料選項</a>。</p>
     <a href={url('menu','menu')} className="topic-arrow">看修改菜單與價格的圖解<span aria-hidden="true">→</span></a>
    </div>
    <TutorialImage file="menu/price.png" caption="調整售價的位置" alt="在餐點的「價格及販售方式」調整售價。若由總部或 POS 統一管理菜單，請先確認更新方式。"/>
   </div>
   <ul className="manager-tools">
    <li><Clock3/><div><h3>設定營業時間</h3><p>在「價目表」選「菜單」設定平日供應時段。指定日期要休一整天，可在「設定」的「假日營業時間」選「全日未營業」，也能<a href={url('operations','holiday')}>用平板設定或取消店休</a>。</p></div></li>
    <li><FileText/><div><h3>查訂單與銷售報表</h3><p>首頁可看今日銷售摘要。現場查單可直接看<a href={url('operations','history')}>平板的當日訂單紀錄</a>。想知道上週哪幾天生意最好，在「成效」或「報告」選擇門市和日期區間。</p></div></li>
    <li><Receipt/><div><h3>核對收款和費用</h3><p>選「付款」查詢各期款項、訂單明細與收據。核帳時先對照同一期間，再查個別訂單。</p></div></li>
    <li><Users/><div><h3>管理員工權限</h3><p>在「使用者」邀請店長或同事，依工作需要選角色。每個人用自己的帳號登入，店主不用分享密碼。</p></div></li>
   </ul>
   <p className="lesson-hint">功能名稱會依畫面版本和管理權限而異。已串接 POS 或由總部管理菜單的門市，先確認要在哪個系統更新。已經排好餐點，顧客看到的順序卻不同？<a href={url('menuOrder')}>檢查菜單自動調整設定</a>。</p>
  </>},
 {id:'users',short:'重設平板密碼',heading:'忘記前台密碼，從後台重設',body:<>
   <div className="lesson-split">
    <ol className="how-to">
     <li><strong>由管理者選「使用者」</strong><p>在電腦版後台確認分店，再點左側的「使用者」。</p></li>
     <li><strong>找接單平台的那一列</strong><p>上方「Uber Eats 接單平台」或「餐廳控制台」是平板帳號。下方「餐廳管理平台」列的是後台管理人員。</p></li>
     <li><strong>按「重設密碼」</strong><p>依提示設定新密碼，儲存後回平板，用原本的接單帳號和新密碼登入。</p></li>
    </ol>
    <TutorialImage file="backend/users.jpg" caption="使用者與重設密碼" alt="紅框標示左邊的「使用者」及接單平台帳號旁的「重設密碼」。請確認門市後再操作。"/>
   </div>
   <a href={url('frontdesk','login')} className="topic-arrow">回前台教學看平板登入步驟<span aria-hidden="true">→</span></a>
  </>},
 {id:'help',short:'登入疑難排解',heading:'登入卡住了怎麼辦？',body:<>
   <a className="topic-arrow" href={url('twoStep')}>雙步驟驗證與通行金鑰教學<span aria-hidden="true">→</span></a>
   <div className="tutorial-help">
    <details><summary>找不到歡迎信，或原本的信箱不能用了<Plus/></summary>
     <p>確認簽約信箱和垃圾郵件，若為受邀同事，先請管理者核對受邀的信箱。仍無法登入，請向商家客服說明店名、地址與狀況，請客服協助確認帳號權限。免重複申請。</p>
    </details>
    <details><summary>忘記後台密碼<Plus/></summary>
     <p>在登入頁按「忘記密碼」，依提示到登記信箱查看重設通知。</p>
    </details>
    <details><summary>沒收到驗證碼，或換手機後無法登入<Plus/></summary>
     <p>先核對畫面顯示的信箱或手機末碼。若要求使用通行金鑰，請確認金鑰存在哪部裝置。<a href={url('twoStep','help')}>排除驗證碼與換機問題</a></p>
    </details>
    <details><summary>從 LINE 開啟網頁，一直繞回登入畫面<Plus/></summary>
     <div className="browser-help"><p>點 LINE 內建瀏覽器的選單或分享圖示，選「使用預設瀏覽器開啟」，改在 Chrome 或 Safari 繼續。</p><TutorialImage file="backend/browser.png" caption="切換預設瀏覽器" alt="點瀏覽器右下方的選單，再選「使用預設瀏覽器開啟」。不同手機的選單位置可能不同。"/></div>
    </details>
    <details><summary>登入後找不到我的店，或沒有修改權限<Plus/></summary>
     <p>先確認使用的是簽約或受邀的電子信箱，再切換到正確分店。若仍沒看到門市，請店主或管理者在「使用者」確認權限。只有平板接單需求，請改看<a href={url('frontdesk','login')}>前台登入教學</a>。</p>
    </details>
   </div>
   <aside className="lesson-note"><MessageCircle size={22}/><p><b>需要商家客服協助？</b>若可登入，點後台右下角的訊息圖示。若無法登入，請由店家登記信箱寄信到 <b>{support.general}</b>，或<a href={url('frontdesk','activate')}>查看商家客服電話</a>。寄信時請附上店名和登入時出現的錯誤訊息，方便客服查詢。</p></aside>
  </>}
];

export default function Backend(){
 return <Tutorial tool="backend" lead="用簽約信箱登入後，就能改餐點售價、設定供應時段、查帳款，也能幫店員重設平板密碼。" lessons={lessons}/>
}
