import {MenuMail} from '../../shared/menu-mail';
import {Phone,MessageCircle,Mail,ChevronRight,Tablet} from 'lucide-react';
import {ShortArticle} from '../../shared/short-article';
import {articles,image,url,SUPPORT_PHONE} from '../../site';
import {LineLink} from '../../shared/contact';

const contact='https://www.uber.com/tw/zh-tw/blog/restaurant-partners-contact-us/';
const letters={
 info:{email:'tw-eats@uber.com',title:'更改店家或聯絡資料',body:'註冊店名與分店：\n註冊電話：\n註冊信箱：\n要更改的項目：\n請告知身分核對方式與下一步。'},
 payment:{email:'tw-eats-payment@uber.com',title:'更換銀行帳戶或查帳',body:'註冊店名與分店：\n註冊電話：\n註冊 Email：\n負責人姓名：\n目前收款戶名：\n目前帳號末兩碼：\n問題或帳款期間：\n請告知後續安全提交資料的方式與生效時間。'},
};
function Letter({kind}:{kind:keyof typeof letters}){
 const {email,title,body}=letters[kind];
 const link='mailto:'+email+'?subject='+encodeURIComponent('【請填店名】'+title)+'&body='+encodeURIComponent('客服您好，\r\n'+body.replaceAll('\n','\r\n'));
 return <div className="letter"><b>{title}</b><span>{email}</span>
 <a href={link}><Mail size={18}/>開啟信件草稿</a>
 <details><summary>查看信件範本</summary><p>{body}</p></details>
 {kind==='payment'&&<a href={url('bankChange')}>看換帳戶注意事項 →</a>}</div>
}
function Photo({id,alt}:{id:'breakfast'|'menuBatch'|'bankChange';alt:string}){
 const a=articles[id];
 return <figure className="column-photo"><img src={image(a.cover)} alt={alt} width={a.width} height={a.height}/></figure>
}
export function MerchantHelp(){
 return <ShortArticle page="merchantHelp" lead={<>
  <p>正在處理訂單？備好店名、註冊電話和訂單編號，直接打商家專線。忙線時可稍後再撥，或改用線上客服。</p>
  <a className="help-call" href={'tel:'+SUPPORT_PHONE.replaceAll('-','')}><Phone size={23}/>{SUPPORT_PHONE}</a>
  <div className="call-tips"><a href="#pin">找不到 PIN 碼？</a><a href="#mobile">手機打不通？</a></div>
 </>} visual={<div role="navigation" className="help-options" aria-label="商家客服管道">
   <a href="#chat"><MessageCircle/><span>24 小時線上客服<small>用接單平板或商家後台對談</small></span><ChevronRight/></a>
   <a href="#email"><Mail/><span>寄 Email 給客服<small>改聯絡資料、換銀行、整批改菜單</small></span><ChevronRight/></a>
   <a href="#device"><Tablet/><span>平板故障<small>找設備廠商、改用網頁接單</small></span><ChevronRight/></a>
 </div>}>
 <div className="column-body help-body">
  <h2 id="pin">電話要 PIN 碼，去哪裡找？</h2>
  <p>在接單平板打開有問題的訂單，點「聯絡支援」。如果畫面列出專線與一次性 PIN 碼，就依語音輸入這筆訂單的 PIN。</p>
  <figure className="story-shot"><img src={image('frontdesk/first-order.png')} alt="平板訂單明細中的訂單編號及餐點位置" width="1068" height="543" loading="lazy"/><figcaption>先核對訂單編號，再聯絡支援。此圖示範訂單明細，未顯示 PIN 碼。</figcaption></figure>
  <h3>手邊沒有 PIN 碼怎麼辦？</h3>
  <p>以下是店家實際撥打經驗。聽到對應選項再按鍵，語音或順序可能調整。</p>
  <ol className="ivr"><li><b>2</b>沒有 PIN 碼</li><li><b>2</b>不知道註冊電話時，選「不知道」</li><li><b>3</b>身分類別選「商家」</li></ol>
  <p>接通後仍需核對身分。可以這樣說：「我是＿＿店＿＿分店，註冊電話是＿＿，訂單編號＿＿，目前遇到＿＿。」</p>
  <h2 id="mobile">手機打不通 0080 開頭的電話？</h2>
  <p>請完整撥 0080-185-7210，開頭有兩個 0。這支號碼前五碼是 00801，屬於國際受話方付費服務。手機無法接通時，先用店裡的市話試撥，或直接用下方線上客服。</p>
  <p>可以問電信業者：「我的門號能撥 00801 嗎？有沒有國際去話限制？需要另開功能或付費嗎？」確認原因後再決定是否開通。</p>
  <h2 id="chat">24 小時線上真人客服</h2>
  <dl><div><dt>用接單平板</dt><dd>左下角「客服」→「客服聊天」→「開始對談」。聊天時仍可能有新訂單，記得回去看接單畫面。</dd></div>
  <div><dt>用商家管理後台</dt><dd><a href="https://merchants.ubereats.com/">登入商家後台</a>，選對門市，點右下角的訊息圖示，輸入問題。</dd></div></dl>
  <h2 id="email">要改資料，該寄哪個信箱？</h2>
  <p>建議用店家註冊信箱寄出，方便追蹤。點下方按鈕只會開啟草稿，填好並確認收件人後再送出。沒有設定郵件 App，也能展開範本自行複製。</p>
  <p>第一次聯繫請勿附上完整帳號、證件照片、密碼或簡訊驗證碼。需要補件時，先確認官方提交方式。</p>
  <Letter kind="info"/><p>更換聯絡人、店名或負責人，也可以先找線上客服核對身分。若涉及頂讓，請一併說明是否要換約。</p>
  <Letter kind="payment"/><MenuMail/><a href={url('menuBatch','draft')}>看甜度、加購與加辣範例 →</a>
  <p>官方列出的信箱回覆時間為 1 至 3 個工作天，實際完成時間另計。訂單正在進行中，請先打專線或用線上客服。</p>
  <h2 id="device">平板故障，還能接單嗎？</h2>
  <p>螢幕損壞或無法開機，可撥平板廠商 <a href="tel:0277249362">02-7724-9362</a>。先試用<a href="https://restaurant-dashboard.uber.com/">網頁版接單平台</a>，確認門市、登入狀態與通知音效。若只是忘記密碼，請看<a href={url('backend','users')}>重設接單密碼</a>。</p>
  <p className="refs">資料來源｜<a href={contact}>Uber 台灣客服管道</a>、<a href="https://www.uber.com/tw/zh/blog/restaurant-partners-info/">商家資訊更改說明</a>、<a href="https://www.rootlaw.com.tw/Attach/L-Doc/A040110071006100-1051007-1000-002.pdf#page=27">電信網路編碼計畫說明書（PDF）</a>。電話按鍵依實際語音為準。本站提供新店申辦協助，無法代查訂單或帳款。</p>
 </div></ShortArticle>
}
export function MenuBatch(){
 return <ShortArticle page="menuBatch" visual={<Photo id="menuBatch" alt="豬排套餐搭配檸檬茶的餐點示意"/>} lead={<><p>調整售價可以<a href={url('editing','prices')}>自己在後台改</a>。想請客服一起改甜度、加料或套餐？把「哪一道、能選幾樣、加多少錢」分開寫。</p><a className="text-link" href="#draft">直接看 Email 範例</a></>}>
 <div className="column-body help-body">
 <h2 id="draft">請客服修改菜單</h2>
 <MenuMail expanded/>
 <h2>改完怎麼檢查？</h2>
 <p>到顧客端選對門市，試著點一次餐，不用送出訂單。</p>
 <dl><div><dt>蜂蜜檸檬｜必選 1 項</dt><dd>沒選甜度要提示選擇。從正常換成半糖時，只能保留半糖。</dd></div>
 <div><dt>豬排套餐｜可以不選，最多 2 樣</dt><dd>試選紅茶和海帶，小計應增加 30 元。再選豆干時，不能同時保留三樣。</dd></div>
 <div><dt>炸雞排｜可選加辣，免費</dt><dd>不勾也能點餐，勾了加辣，價格應維持不變。</dd></div></dl>
 <a href={url('editing','rules')}>看必選、選填和數量設定圖解 →</a>
 <h2>早餐店換菜單，這三行怎麼寫？</h2>
 <p>假設「中山店」只改平日早餐，另一家分店和週末菜單維持原樣。請在檔名加上分店與日期，第一行註明適用範圍。下列金額僅供示範。</p>
 <dl><div><dt>改價｜原味蛋餅</dt><dd>單點從 35 元改為 40 元。蛋餅加紅茶套餐仍是 55 元，套餐內不調價。</dd></div>
 <div><dt>新增｜升級鮮奶茶</dt><dd>只套用到早餐套餐。原紅茶不加價，換鮮奶茶加 20 元，兩者限選一項。</dd></div>
 <div><dt>下架｜玉米吐司</dt><dd>單點與套餐主餐選項一併移除。若今天只是玉米用完，改用<a href={url('operations','availability')}>本日售完</a>即可。</dd></div></dl>
 <p>整批異動可附清楚的菜單照片或異動表，寫明希望生效日。若是整份替換，請註明舊品項是否全部停用。</p>
 <h2>改完先試選一份套餐</h2><p>在顧客端選對門市和供應時段。用上例檢查單點 40 元、套餐 55 元，換鮮奶茶後餐點小計應為 75 元，不用送出訂單。若結果不同，截下選項和小計，回覆同一封信說明差異。</p>
 <p className="refs">菜單信箱依據<a href="https://www.uber.com/tw/zh/blog/merchant-onboarding-process/">Uber 商家上線流程</a>。上述整理方式為寄信建議。</p></div></ShortArticle>
}
export function BankChange(){
 return <ShortArticle page="bankChange" visual={<Photo id="bankChange" alt="商家準備收款帳戶資料示意"/>} lead={<><p>原本有在收款，現在想換銀行？先用註冊信箱寫給帳務客服，確認要走哪個流程。第一封信只需要目前帳號末兩碼，先別寄完整存摺。</p><a className="text-link" href="#draft">直接看帳務信件範本</a></>}>
 <div className="column-body help-body"><h2>先看你的店是哪種情況</h2><dl>
 <div><dt>新店第一次設定</dt><dd>依<a href={url('aml','bank')}>首次收款帳戶設定教學</a>完成資料，還沒設定過就不需要填舊帳號末兩碼。</dd></div>
 <div><dt>同一位負責人，想換收款帳戶</dt><dd>確認是哪一家分店。若有三家分店只改一家，請寫清楚另外兩家維持原狀。</dd></div>
 <div><dt>店面頂讓，負責人也變了</dt><dd>先找<a href={url('merchantHelp','email')}>營運客服</a>說明交接日和簽約人變更，確認換約及帳款歸屬後，再依指示辦理收款變更。</dd></div></dl>
 <h2 id="draft">先核對舊帳戶，再問生效時間</h2><p>範本中的戶名和末兩碼請填目前平台登記的帳戶。若查不到，請註明需要協助核對，避免猜填。</p><Letter kind="payment"/>
 <h2>下一筆款項會匯到哪裡？</h2><p>請在同一封信確認變更完成日、已結算但尚未撥款的款項會匯到哪個帳戶，以及如何安全提供新資料。收到回信後，再對照後台付款紀錄與實際入帳。</p>
 <p className="refs">核對欄位參考<a href={contact}>Uber 台灣帳務客服說明</a>。不要把銀行資料傳給本站申辦 LINE。</p></div></ShortArticle>
}
export function Breakfast(){
 return <ShortArticle page="breakfast" visual={<Photo id="breakfast" alt="早餐三明治"/>} lead={<p>假設早上只有兩個人，一位顧煎台，一位包餐、做飲料又要收錢。先試做一張外送單，看看哪一步最容易讓現場客人等。</p>}>
 <div className="column-body help-body"><h2>先試一張兩人份早餐單</h2>
 <p>客人點一份蛋餅、一份火腿蛋吐司和兩杯紅茶。煎台要煎餅皮、蛋和火腿，另一位同時烤吐司、裝兩杯飲料，再分裝核單。若你發現兩份主餐都在等同一個煎台，就先把需要額外煎製的配料留到離峰。</p>
 <dl><div><dt>主餐｜先留做得快的兩款</dt><dd>蛋餅和吐司各挑一款招牌口味。醬料另放、切不切等需求，保留店裡能穩定做到的選項。</dd></div>
 <div><dt>套餐｜讓客人一次選完</dt><dd>主餐配一杯紅茶。若可換奶茶，把價差寫在同一組飲料選項，避免客人多點一杯。</dd></div>
 <div><dt>缺料｜確認所有用到的品項</dt><dd>吐司賣完時，一併檢查單點和套餐。蛋餅還能出餐，就只調整<a href={url('operations','availability')}>缺料餐點的供應狀態</a>。</dd></div></dl>
 <figure className="story-shot"><img src={image('merchants/kitchen.webp')} loading="lazy" width="1220" height="915" alt="出餐時在備餐區查看接單平板"/><figcaption>備餐和核單分開，先看哪一步占用最多時間。</figcaption></figure>
 <h2>明早用一個尖峰時段驗證</h2><p>記下每張單從接單到裝袋的時間，圈出等待最久的步驟。若內用、外帶同時塞車，可先<a href={url('operations','busy')}>暫停新單</a>。若每天都卡在相同時間，再考慮<a href={url('editing','hours')}>分開設定供應時段</a>。</p>
 <h2>還沒整理好外送菜單？</h2><p>先傳店名、地區和店內菜單照片，告訴專員哪幾樣最常賣完，一起整理第一版上架品項。</p><LineLink intent="signup">用 LINE 問新店申辦</LineLink></div></ShortArticle>
}
