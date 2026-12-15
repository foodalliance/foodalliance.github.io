import {useState} from 'react';
import {GlassWater,Utensils,Flame,Paperclip} from 'lucide-react';
import {MenuMail,CopyLetter} from '../../shared/menu-mail';
import {Phone,MessageCircle,Mail,ChevronRight,Tablet} from 'lucide-react';
import {ShortArticle} from '../../shared/short-article';
import {articles,image,url,SUPPORT_PHONE} from '../../site';
import {LineLink} from '../../shared/contact';

function Photo({id,alt}:{id:'storeInfo'|'paymentTrace'|'breakfast'|'menuBatch'|'bankChange';alt:string}){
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
   <a href="#email"><Mail/><span>寄 Email 給客服<small>一般問題、帳務與菜單修改</small></span><ChevronRight/></a>
   <a href="#device"><Tablet/><span>平板故障<small>設備廠商電話與登入排解</small></span><ChevronRight/></a>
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
  <div><dt>用商家管理後台</dt><dd><a href={url('backend','sign-in')}>查看後台登入教學</a>，選對門市，點右下角的訊息圖示，輸入問題。</dd></div></dl>
  <h2 id="email">依問題選擇客服信箱</h2>
  <div className="support-index">
   <div><b>一般客服信箱</b><span>tw-eats@uber.com</span>
    <p>一般營運問題，或不確定該找哪個窗口，都可以寄到這個信箱。</p>
    <a href={url('generalEmail')}>寄信教學與一般客服範本 <ChevronRight/></a></div>
   <div><b>帳務與收款</b><span>tw-eats-payment@uber.com</span>
    <a href={url('bankChange')}>更換銀行帳戶 <ChevronRight/></a>
    <a href={url('paymentTrace')}>查詢未入帳的款項 <ChevronRight/></a></div>
   <div id="menu-email"><b>菜單修改</b><span>tw-eats-menu@uber.com</span>
    <a href={url('menuBatch')}>請客服改菜單｜教學與範本 <ChevronRight/></a></div>
  </div>
  <h2 id="device">平板設備客服</h2>
  <p>螢幕損壞或無法開機，請撥設備廠商 <a href="tel:0277249362">02-7724-9362</a>。若忘記密碼，請看<a href={url('backend','users')}>重設接單密碼</a>。</p>
  <p className="refs">本站提供新店申辦協助。訂單、帳款及個資變更請直接聯絡上方商家客服。</p>
 </div></ShortArticle>
}
const examples=[
 {icon:GlassWater,dish:'蜂蜜檸檬',name:'甜度',rule:'必選 1 項',options:['正常','半糖','無糖'],prices:[0,0,0],limit:1,request:'請新增甜度選項，正常、半糖、無糖必選一項。'},
 {icon:Utensils,dish:'豬排套餐',name:'加購',rule:'可不選，最多 2 樣',options:['紅茶','豆干小菜','海帶'],prices:[10,10,20],limit:2,request:'請新增加購選項，可不選，最多選兩樣。紅茶、豆干小菜各加 10 元，海帶加 20 元。'},
 {icon:Flame,dish:'炸雞排',name:'辣度',rule:'可不選，最多 1 項',options:['加辣'],prices:[0],limit:1,request:'請新增「加辣」選項，不加價。客人可以不選，最多選一項。'}
];
function OrderExample({item}:{item:typeof examples[number]}){
 const [chosen,setChosen]=useState<number[]>([]);
 const required=item.name==='甜度';
 const total=chosen.reduce((sum,i)=>sum+item.prices[i],0);
 return <div className="choice-demo">
  <div className="choice-title"><item.icon aria-hidden="true"/><div><b>{item.dish}</b><span>{item.name} · {item.rule}</span></div></div>
  <div className="choice-options" role="group" aria-label={item.dish+item.name}>{item.options.map((label,i)=>{
   const on=chosen.includes(i);
   return <button type="button" key={label} aria-pressed={on} disabled={!required&&!on&&chosen.length===item.limit}
    onClick={()=>setChosen(required?[i]:on?chosen.filter(k=>k!==i):[...chosen,i])}>{on?'✓ ':''}{label}{item.prices[i]?' +'+item.prices[i]+' 元':''}</button>
  })}</div>
  <div className="choice-result" role="status">{required?(chosen.length?'已選「'+item.options[chosen[0]]+'」，可改選其他甜度':'請先選一種甜度'):item.limit===2?'已選 '+chosen.length+'／2 樣，合計加 '+total+' 元'+(chosen.length===2?'。先取消一樣才能換選。':''):chosen.length?'加辣，價格不變':'不加辣也能點餐'}</div>
  <div className="choice-text"><b>信裡這樣寫</b>{item.request}</div>
 </div>
}
export function MenuBatch(){
 return <ShortArticle page="menuBatch" visual={<Photo id="menuBatch" alt="豬排套餐與蜂蜜檸檬，示範可設定加購和甜度的餐點"/>} lead={<>
  <p>想整批調價、增加套餐選項，或換一張新菜單？把要改的內容寄到 <strong>tw-eats-menu@uber.com</strong>，請菜單客服協助。</p>
  <div className="call-tips"><a href="#draft">直接複製信件</a><a href="#try">試選餐點</a><a href="#verify">改完怎麼檢查？</a></div>
 </>}>
 <div className="column-body help-body menu-letter">
  <h2 id="try">① 先試選，看看客人會怎麼點</h2>
  <p>想讓客人一定要選甜度？還是可以自由加購？點點看下面的示意選項，再對照每道餐點的寫法。這裡不會送出訂單或修改店裡的菜單。</p>
  {examples.map(item=><OrderExample key={item.dish} item={item}/>)}
  <h2 id="draft">② 選一份範本，複製到信箱</h2>
  <p>要改甜度或加料，選「選項範例」。要改價格、新增或下架餐點，選「整批調價」。也可以從空白範本開始寫。</p>
  <MenuMail/>
  <aside className="letter-note"><Paperclip aria-hidden="true"/><div><strong>整份菜單換新，附件怎麼說明？</strong>
  <p>例如「附件是中山店新版午餐菜單，請依照附件更新價格。舊菜單裡沒列在新版的品項，請全部下架。晚餐菜單維持原樣。」</p>
  <p>寄出前確認照片裡的品名和價格都清楚。若只改部分品項，寫明其他品項不變。今天臨時缺貨，可直接設為<a href={url('operations','availability')}>本日售完</a>。</p></div></aside>
  <h2 id="verify">③ 收到完成通知，試點一次餐</h2>
  <p>從顧客端選對門市和供應時段，試選餐點並查看小計，不用送出訂單。</p>
  <dl><div><dt>必選和選填有沒有設反？</dt><dd>蜂蜜檸檬沒選甜度時應提示選擇。炸雞排不勾加辣也能點，勾選後價格不變。</dd></div>
  <div><dt>加購有沒有多算？</dt><dd>豬排套餐選紅茶和海帶，小計應增加 30 元。確認不能再加選第三樣。</dd></div>
  <div><dt>單點調價，有沒有改到套餐？</dt><dd>按整批調價範例，蛋餅單點應為 40 元，套餐仍是 55 元，換鮮奶茶後為 75 元。</dd></div></dl>
  <p>如果結果不同，直接回覆原信，附上畫面並說明差異。例如「中山店的蛋餅單點已改好，但套餐也漲了 5 元，請協助把套餐調回 55 元，謝謝。」</p>
  <a href={url('editing','rules')}>想自己調整？看後台選項設定圖解 →</a>
 </div></ShortArticle>
}
const payment='tw-eats-payment@uber.com';
const identity=`【目前在 Uber Eats 登記的資料】
合作商家登記全名（含分店）：
主要聯絡人電子信箱：
平台註冊聯絡人全名：
平台註冊的商家電話：`;
const callback=`方便聯繫電話：
方便聯繫時間：`;
const bankBody=`帳務客服您好，請協助修改本店的收款銀行帳號。

${identity}

【舊銀行帳號資料】
目前登記的銀行帳戶中文戶名：
目前登記的銀行帳號末兩碼：

【新銀行帳號資料】
修改銀行帳戶原因：
帳戶中文戶名：
帳戶英文戶名：
帳戶持有人英文地址：
中文銀行名稱及分行名：
銀行帳號（台幣帳戶）：
銀行代碼及分行代碼（共 7 碼）：
國際匯款代碼（SWIFT）：
身分證字號或統一編號：
銀行帳戶類型（個人戶／公司戶）：

${callback}

附件：新銀行帳戶存摺封面
請來電核對身分，並於變更完成後通知我，謝謝！`;

export function BankChange(){
 return <ShortArticle page="bankChange" visual={<Photo id="bankChange" alt="準備新帳戶存摺與資料"/>} lead={<>
  <p>換銀行要做兩件事。先寄信給帳務客服，等來電核對身分。確認後台已換成新帳戶後，再到「文件」上傳新存摺封面。</p>
  <div className="call-tips"><a href="#draft">複製換帳戶信件</a><a href="#after">寄出後怎麼做？</a></div></>}>
 <div className="column-body help-body">
  <h2 id="draft">修改銀行帳號信件範本</h2>
  <p>這份範本適用於同一家店更換收款帳戶。第一次設定請看<a href={url('aml','bank')}>新店收款教學</a>。如果只是找不到款項，請用<a href={url('paymentTrace')}>查帳範本</a>。</p>
  <p><strong>舊帳號只填末兩碼，新帳號填完整台幣帳號。</strong> 請在自己的郵件程式填寫，附上新存摺封面，寄出前核對收件人為 tw-eats-payment@uber.com。請勿將個資傳給申辦 LINE。</p>
  <CopyLetter to={payment} title="修改銀行帳號" body={bankBody}/>
  <h2 id="after">寄出後，照這個順序確認</h2>
  <dl>
   <div><dt>1　留意客服來電</dt><dd>依店家實務經驗，帳務客服會先來電核對身分，再處理變更。請保持電話暢通，勿提供密碼、簡訊驗證碼或操作網銀轉帳。</dd></div>
   <div><dt>2　先確認後台已換帳戶</dt><dd>依<a href={url('backend','sign-in')}>後台登入教學</a>進入正確門市，打開「付款」核對戶名與帳號末碼。若還是舊帳戶，先回覆原信確認進度。</dd></div>
   <div><dt>3　再到「文件」上傳新存摺</dt><dd>確認變更後，在商家後台的「文件」分頁上傳新存摺封面，供洗錢防制驗證。寄信時附過照片，這一步仍要做。<a href={url('aml','upload')}>看文件上傳圖解</a></dd></div>
   <div><dt>4　確認文件通過，再查下一期撥款</dt><dd>依店家辦理經驗，文件審核通常約 2～3 天，通過後預計於下一個撥款週期收到款項。若需補件、遇到結算截止或銀行作業延遲，入帳可能順延。請以後台付款狀態與帳務客服回覆為準。</dd></div>
  </dl>
  <p>若門市同時頂讓或更換負責人，請先<a href={url('storeInfo')}>聯繫營運客服確認換約</a>，說明交接日與帳款歸屬。</p>
 </div></ShortArticle>
}

export function StoreInfo(){
 return <ShortArticle page="storeInfo" visual={<Photo id="storeInfo" alt="餐廳門市內的用餐環境"/>} lead={<>
 <p>換了門市電話、搬家或更改聯絡信箱？把原本的登記資料和想換的新資料分開寫，客服才知道要修改哪一家分店。</p><a className="text-link" href="#draft">直接複製資料變更範本</a></>}>
 <div className="column-body help-body">
  <h2>先說清楚要換哪支電話</h2>
  <p>例如「中山店的取餐聯絡電話要換成新號碼，負責人電話、登入信箱和其他分店都維持原樣」。如果是搬家，請寫出原地址、新地址及希望切換的日期。</p>
  <h2 id="draft">商家資料變更範本</h2>
  <p>只填要變更的項目。若舊電話已停用，請註明並留下能接聽的號碼。客服可能需要另外核對戶名及帳號末兩碼。</p>
  <CopyLetter to="tw-eats@uber.com" title="商家資料變更" body={`營運客服您好，請協助更新下列門市資料。

${identity}

【希望變更的內容】
要修改的項目：
原本的資料：
更新後的資料：
希望生效日期：
其他分店是否維持原樣：

${callback}

請協助確認變更方式及所需文件，謝謝！`}/>
  <h2>店面頂讓或更換負責人</h2>
  <p>請另列交接日期、原負責人與新負責人的聯絡方式，先確認換約和收款安排。單純更新電話不代表已經完成換約。</p>
  <p>收到完成通知後，核對門市、取餐地點與聯絡資料。若仍有出入，回覆原信並指出哪一項沒有更新。</p>
 </div></ShortArticle>
}
export function PaymentTrace(){
 return <ShortArticle page="paymentTrace" visual={<Photo id="paymentTrace" alt="商家管理後台首頁示意"/>} lead={<>
 <p>先確認哪個門市、哪一期沒有入帳。只查一筆款項時，不需要填寫整套新銀行資料。</p><a href="#draft" className="text-link">複製查帳信件</a></>}>
 <div className="column-body help-body">
  <h2>先看「付款」頁的紀錄</h2>
  <p>跟著<a href={url('backend','sign-in')}>後台登入教學</a>選對分店，進入「付款」選取帳款期間，核對付款狀態、實付金額與收款帳號末碼。若後台已有撥款紀錄，請比對銀行入帳明細，撥款日與入帳日可能不同。</p>
  <h2 id="draft">查詢未入帳款項</h2>
  <p>若有多筆款項，請按期列出日期和金額。附上截圖時，請在信中註明要查哪一筆。</p>
  <CopyLetter to={payment} title="商家帳款未入帳查詢" body={`帳務客服您好，想請您協助確認以下款項的撥款狀態。

${identity}
商家負責人姓名：
目前收款戶名：
收款帳號末兩碼：

【要查詢的款項】
帳款期間：
後台顯示的付款狀態：
撥款日期及金額：
實際入帳情況：

${callback}

請協助確認原因、預計入帳時間及是否需補件，謝謝！`}/>
  <h2>最近剛換過銀行嗎？</h2>
  <p>先看<a href={url('bankChange','after')}>換帳戶後的核對步驟</a>，確認新存摺已通過驗證。若遇到退匯，請在同一串信件中詢問重新撥款的日期。</p>
 </div></ShortArticle>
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
