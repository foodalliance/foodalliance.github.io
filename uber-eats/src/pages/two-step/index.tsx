import {ChevronDown,ChevronRight,KeyRound,MailCheck,MessageSquareText,MonitorSmartphone,ShieldCheck,Smartphone,LifeBuoy} from 'lucide-react';
import {url} from '../../site';
import {TutorialImage} from '../../shared/tutorial';

const routes=[
 {id:'manager',icon:MailCheck,label:'收到後台安全提醒',action:'從設定信開始'},
 {id:'passkey',icon:KeyRound,label:'用指紋或臉部登入',action:'建立通行金鑰'},
 {id:'verification',icon:MessageSquareText,label:'想用簡訊驗證',action:'開啟雙步驟驗證'},
 {id:'help',icon:LifeBuoy,label:'換機、收不到簡訊',action:'排除登入問題'}
];
const pictures={
 request:['確認已寄出設定信','後台彈出視窗顯示「已成功傳送電子郵件」。'],
 mail:['設定信中的按鈕','在自己剛申請的設定信中找到「加強帳戶安全性」。'],
 option:['選擇驗證方式','上方是通行金鑰，下方是驗證器 App，依畫面選擇一項。'],
 done:['後台完成提示','商家後台上方出現綠色的安全設定完成提示。'],
 security:['帳戶的安全性入口','Uber 帳戶頁面中間的盾牌圖示是「安全性」。'],
 choose:['找到通行金鑰','「登入 Uber」區塊的第一個選項是「通行金鑰」。'],
 create:['確認建立通行金鑰','點畫面下方黑色的「建立通行金鑰」按鈕，再依裝置提示驗證。'],
 saved:['查看已建立的金鑰數量','安全性頁面在「通行金鑰」下方顯示「已建立 1 個通行金鑰」。'],
 sms:['開始設定與選擇簡訊','左圖是立即開始按鈕，右圖可選傳送簡訊或驗證器 App。'],
 manage:['查看金鑰清單','Google 密碼管理工具範例。既有金鑰右側有垃圾桶，下方加號可新增金鑰。']
};
function Shot({name}:{name:keyof typeof pictures}){
 const [caption,alt]=pictures[name];
 return <TutorialImage file={'two-step/'+name+'.webp'} caption={caption} alt={alt}/>;
}
function KeyArt(){
 return <svg viewBox="0 0 250 172" className="ts-art" fill="none" stroke="#103729" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
  <ellipse cx="125" cy="154" rx="106" ry="9" fill="#dbefe0" stroke="none"/>
  <rect x="84" y="10" width="88" height="144" rx="15" fill="#124833"/>
  <rect x="79" y="7" width="88" height="144" rx="15" fill="white"/>
  <path d="M111 18h24M114 140h18"/>
  <path d="M123 38q12 10 31 12v21q0 30-31 45-31-15-31-45V50q19-2 31-12Z" fill="#78df98"/>
  <path d="m108 75 11 11 19-23" strokeWidth="6"/>
  <g transform="rotate(-36 70 108)"><path d="M69 117H19v-19h12v-9h14v9h24a26 26 0 1 1 0 19Z" fill="#c1f5cb"/><circle cx="99" cy="107" r="7" fill="white"/></g>
  <g stroke="#11864c"><path d="M193 18v22m-11-11h22M49 44v14m-7-7h14"/></g>
  <circle cx="187" cy="113" r="33" fill="white"/>
  <path d="M170 111a17 17 0 0 1 34 0m-26 17q3-8 3-17a6 6 0 1 1 12 0q0 11-3 20m-3-20q0 11-3 19m-13-7 2-7m26-3-2 12m-22-20q12-16 24 0" strokeWidth="3" stroke="#097544"/>
 </svg>;
}
export default function TwoStep(){
 return <>
  <div role="navigation" className="wrap crumb ts-crumb" aria-label="導覽路徑"><a href={url('home')}>申辦首頁</a><span>／</span><a href={url('guides')}>操作教學</a><span>／</span><span>雙步驟驗證</span></div>
  <article className="ts wrap">
   <div className="ts-intro">
    <div><p className="ts-tag"><ShieldCheck size={20}/>商家後台帳戶安全</p>
    <h1>雙步驟驗證與通行金鑰</h1></div>
    <KeyArt/>
    <p>請用管理門市的信箱登入，先確認沒有選到私人叫餐帳戶。通行金鑰請存在自己的手機或電腦上。</p>
   </div>
   <div role="navigation" aria-label="依照目前畫面選擇教學" className="ts-routes">
    {routes.map(({id,icon:Icon,label,action})=><a href={'#'+id} key={id}><Icon size={24} aria-hidden="true"/><span>{label}<b>{action}</b></span><ChevronRight size={17} aria-hidden="true"/></a>)}
   </div>
   <section id="manager">
    <h2><MailCheck/>後台出現「加強帳戶的安全性」</h2>
    <p>請用管理員帳號<a href={url('backend','sign-in')}>登入商家後台</a>。如果已收到自己剛申請的設定信，直接從第 2 步開始。</p>
    <ol className="ts-sequence">
     <li><h3>寄出設定信</h3><p>在首頁提醒中按「傳送電子郵件」。看到寄送成功後，打開管理門市的信箱。</p><Shot name="request"/></li>
     <li><h3>從信件進入設定</h3><p>找出 Uber 剛寄來的設定信，按「加強帳戶安全性」。依提示登入，沒有密碼時再建立。</p><Shot name="mail"/></li>
     <li><h3>選擇驗證方式</h3><p>建議選「通行金鑰」，用臉部、指紋或裝置解鎖碼確認。也可以選<a href="#authenticator">驗證器 App</a>。</p><Shot name="option"/></li>
    </ol>
    <div className="ts-success"><div><h3><ShieldCheck/>怎麼知道設定好了？</h3><p>回到後台，查看「完成安全設定」提示和確認信。已經完成就不用再照下方的手機步驟重做。</p></div><Shot name="done"/></div>
   </section>
   <section id="passkey">
    <h2><KeyRound/>用手機建立通行金鑰</h2>
    <p>通行金鑰讓你用平常解鎖手機的方式確認身分。以下以 Uber Eats 點餐 App 為例，請先核對帳戶信箱。</p>
    <ol className="ts-sequence">
     <li><h3>進入「安全性」</h3><p>點右下角「帳戶」，往下找「管理 Uber 帳戶」。部分版本可點右上角頭像，再選「編輯帳戶」。</p><Shot name="security"/></li>
     <li><h3>點「通行金鑰」</h3><p>在「登入 Uber」下方選「通行金鑰」。若已有金鑰，可先查看清單，確認手機能否使用。</p><Shot name="choose"/></li>
     <li><h3>依手機提示確認</h3><p>按「建立通行金鑰」，依手機提示用 Face ID、指紋或螢幕解鎖碼確認。</p><Shot name="create"/></li>
    </ol>
    <div className="ts-success"><div><h3><ShieldCheck/>回到「安全性」確認</h3><p>「已建立 1 個通行金鑰」表示帳戶已有金鑰。若你剛新增另一把，請點進清單核對儲存位置。</p></div><Shot name="saved"/></div>
    <details><summary>在電腦上怎麼設定或登入？<ChevronDown/></summary><p>用管理門市的信箱登入 Uber 帳戶，在「安全性」選「通行金鑰」並建立。下次登入後台，若看到「使用通行金鑰繼續」，依電腦提示驗證。若金鑰存在手機，可在畫面提供跨裝置選項時，用手機掃描自己電腦登入頁上的 QR Code。</p></details>
   </section>
   <section id="verification">
    <h2><Smartphone/>用簡訊開啟雙步驟驗證</h2>
    <p>這是手機帳戶裡另一個設定選項。若商家後台要求建立通行金鑰，請依<a href="#manager">後台的安全提醒</a>完成設定。</p>
    <div className="ts-pair">
     <ol className="ts-lines">
      <li><span>到<a href="#passkey">帳戶的「安全性」</a>，選「雙步驟驗證」，按「立即開始」。</span></li>
      <li>依畫面確認身分。若有「傳送簡訊（SMS）」選項，請選取並確認手機號碼與國碼。</li>
      <li>在 Uber 畫面輸入收到的驗證碼。若出現備援代碼，請存到只有自己能取用、手機遺失時也能開啟的安全位置。</li>
     </ol>
     <Shot name="sms"/>
    </div>
    <div id="authenticator"><h3>選了「驗證器 App」怎麼做？</h3>
    <p>開啟 Google Authenticator 或 Duo Mobile，新增帳戶並掃描 Uber 設定頁上的 QR Code。若同一支手機無法掃描，可依畫面提供的選項手動輸入設定金鑰。回到 Uber，輸入驗證器剛產生的動態驗證碼。</p></div>
    <aside><ShieldCheck/><p><strong>請自行完成驗證，避免使用共用平板。</strong>不要把密碼、簡訊驗證碼、備援代碼、設定金鑰或 QR Code 傳給任何人，包括專員和客服。</p></aside>
   </section>
   <section id="help">
    <h2><MonitorSmartphone/>換手機或登入卡住了？</h2>
    <div id="change-device" className="ts-pair">
     <div><h3>先確認能登入，再移除舊金鑰</h3>
      <p>若還能用舊手機，先保留登入狀態。在新手機確認是否使用相同帳號和密碼管理工具（如 iCloud 鑰匙圈或 Google 密碼管理工具），再檢查金鑰是否已同步。</p>
      <p>若未同步，先用畫面提供的其他方式登入，在新手機建立金鑰。確認可以登入後，再處理不再使用的金鑰。</p>
     </div><Shot name="manage"/>
    </div>
    <details><summary>舊手機不在身邊，無法用通行金鑰<ChevronDown/></summary><p>在登入畫面找「更多選項」或其他驗證方式。若有備援代碼選項，可使用先前妥善保存、尚未使用的代碼，每組只能用一次。沒有可用方式時，請<a href={url('merchantHelp')}>聯絡商家客服</a>。</p></details>
    <details><summary>怎麼移除舊的通行金鑰？<ChevronDown/></summary><p>到「安全性」→「通行金鑰」，核對名稱及建立日期，確認要移除的是哪一把，再點該列的垃圾桶並確認。無法辨認時先保留。從 Uber 移除後，密碼管理工具仍可能保留紀錄。</p></details>
    <details><summary>看不到後台安全提醒，或收不到設定信<ChevronDown/></summary><p>這個後台申請入口限管理員使用。先核對權限和信箱，再搜尋 no-reply@uber.com 並檢查垃圾郵件。若沒有主動申請，請直接從後台確認帳戶狀態，避免點開來路不明的連結。</p></details>
    <details><summary>收不到登入驗證碼<ChevronDown/></summary><p>看清楚畫面要求的是簡訊、電子郵件或驗證器。核對手機末碼或收件信箱，倒數結束後再按重新傳送。選擇驗證器時，請開啟當初綁定的 App 查看動態碼。</p></details>
    <details><summary>忘記後台密碼，或店內平板無法登入<ChevronDown/></summary><p>後台密碼請在<a href={url('backend','help')}>登入頁申請重設</a>。如果是接單平板，請由門市管理員<a href={url('backend','users')}>重設平板接單密碼</a>。</p></details>
    <p className="ts-support">仍然無法登入？請向<a href={url('merchantHelp')}>商家客服</a>說明店名和卡住的步驟。附圖前先遮住個資和驗證資訊。</p>
   </section>
  </article>
 </>;
}
