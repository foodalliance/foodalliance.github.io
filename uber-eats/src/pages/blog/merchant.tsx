import {useState} from 'react';
import {GlassWater,Utensils,Flame,Paperclip} from 'lucide-react';
import {MenuMail,CopyLetter} from '../../shared/menu-mail';
import {Phone,MessageCircle,Mail,ChevronRight,Tablet} from 'lucide-react';
import {ShortArticle} from '../../shared/short-article';
import {dial,support,articles,image,url,SUPPORT_PHONE} from '../../site';
import {SignupLinks} from './signup-contact';
import {Store,Headphones,Wallet,ArrowDown,ChevronDown,CalendarDays} from 'lucide-react';
import {LineLink,event} from '../../shared/contact';

function Photo({id,alt}:{id:'storeInfo'|'paymentTrace'|'breakfast'|'menuBatch'|'bankChange';alt:string}){
 const a=articles[id];
 return <figure className="column-photo"><img src={image(a.cover)} alt={alt} width={a.width} height={a.height}/></figure>
}
export function MerchantHelp(){
 return <ShortArticle page="merchantHelp" lead={<>
  <div className="support-routing">
   <a href="#new-store"><Store/><span>我要加入 Uber Eats<small>新店、分店申辦</small></span><ArrowDown/></a>
   <a href="#existing"><Headphones/><span>我已經是合作商家<small>訂單、帳款與設備</small></span><ArrowDown/></a>
  </div>
  <div className="urgent-order">
   <b>正在出餐，訂單有問題？</b>
   <a className="help-call" href={dial(SUPPORT_PHONE)} onClick={()=>event('support_phone')}><Phone size={20}/>商家客服 {SUPPORT_PHONE}</a>
   <div className="call-tips"><a href="#pin">找不到 PIN 碼？</a><a href="#mobile">手機打不通？</a></div>
  </div>
 </>} visual={<div id="existing" role="navigation" className="help-options" aria-label="已合作商家客服管道">
   <a href="#chat"><MessageCircle/><span>24 小時線上客服<small>用接單平板或商家後台對談</small></span><ChevronRight/></a>
   <a href={url('paymentTrace')}><Wallet/><span>沒收到款項<small>查付款狀態、退匯及帳務信箱</small></span><ChevronRight/></a>
   <a href="#email"><Mail/><span>寄 Email 給客服<small>一般客服、帳務、菜單修改</small></span><ChevronRight/></a>
   <a href="#device"><Tablet/><span>平板故障<small>設備廠商電話與登入排解</small></span><ChevronRight/></a>
 </div>}>
 <section id="new-store" className="signup-panel">
  <div>
   <h2>新店申辦與新增分店</h2>
   <p>加 LINE 傳店名和營業地區，本站申辦專員會說明合作方式，協助準備資料、建立菜單及安排上線。</p>
   <p><a href={url('signupContact')}>第一次聯絡要準備什麼？</a>　<a href={url('join','process')}>查看申辦流程</a></p>
  </div>
  <SignupLinks/>
 </section>
 <div className="column-body help-body">
  <h2 id="pin">電話要 PIN 碼，去哪裡找？</h2>
  <p>準備店名、註冊電話和訂單編號。在接單平板打開有問題的訂單，點「聯絡支援」。如果畫面列出專線與一次性 PIN 碼，就依語音輸入這筆訂單的 PIN。</p>
  <figure className="story-shot"><img src={image('frontdesk/first-order.png')} alt="平板訂單明細中的訂單編號及餐點位置" width="1068" height="543" loading="lazy"/><figcaption>先核對訂單編號，再聯絡支援。此圖示範訂單明細，未顯示 PIN 碼。</figcaption></figure>
  <h3>手邊沒有 PIN 碼怎麼辦？</h3>
  <p>以下是店家實際撥打經驗。聽到對應選項再按鍵，語音或順序可能調整。</p>
  <ol className="ivr"><li><b>2</b>沒有 PIN 碼</li><li><b>2</b>不知道註冊電話時，選「不知道」</li><li><b>3</b>身分類別選「商家」</li></ol>
  <p>接通後仍需核對身分。可以這樣說：「我是＿＿店＿＿分店，註冊電話是＿＿，訂單編號＿＿，目前遇到＿＿。」</p>
  <h2 id="mobile">手機打不通 0080 開頭的電話？</h2>
  <p>請完整撥 {SUPPORT_PHONE}，開頭有兩個 0。這支號碼前五碼是 00801，屬於國際受話方付費服務。手機無法接通時，先用店裡的市話試撥，或直接用下方線上客服。</p>
  <p>可以問電信業者：「我的門號能撥 00801 嗎？有沒有國際去話限制？需要另開功能或付費嗎？」確認原因後再決定是否開通。</p>
  <h2 id="chat">24 小時線上真人客服</h2>
  <dl><div><dt>用接單平板</dt><dd>左下角「客服」→「客服聊天」→「開始對談」。聊天時仍可能有新訂單，記得回去看接單畫面。</dd></div>
  <div><dt>用商家管理後台</dt><dd><a href={url('backend','sign-in')}>查看後台登入教學</a>，選對門市，點右下角的訊息圖示，輸入問題。</dd></div></dl>
  <h2 id="email">依問題選擇客服信箱</h2>
  <div className="support-index">
   <div><b>一般客服信箱</b><span>{support.general}</span>
    <p>一般營運問題，或不確定該找哪個窗口，都可以寄到這個信箱。</p>
    <a href={url('generalEmail')}>寄信教學與一般客服範本 <ChevronRight/></a></div>
   <div><b>帳務與收款</b><span>{support.payment}</span>
    <a href={url('bankChange')}>更換銀行帳戶 <ChevronRight/></a>
    <a href={url('paymentTrace')}>查詢未入帳的款項 <ChevronRight/></a></div>
   <div id="menu-email"><b>菜單修改</b><span>{support.menu}</span>
    <a href={url('menuBatch')}>請客服改菜單｜教學與範本 <ChevronRight/></a></div>
  </div>
  <h2 id="device">平板設備客服</h2>
  <p>螢幕損壞或無法開機，請撥設備廠商 <a href={dial(support.device)} onClick={()=>event('support_phone')}>{support.device}</a>。若忘記密碼，請看<a href={url('backend','users')}>重設接單密碼</a>。</p>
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
  <p>想整批調價、增加套餐選項，或換一張新菜單？把要改的內容寄到 <strong>{support.menu}</strong>，請菜單客服協助。</p>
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
const payment=support.payment;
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
身分證字號或統一編號（客服確認需要時再提供）：
銀行帳戶類型（個人戶／公司戶）：

${callback}

附件：新銀行帳戶存摺封面
請來電核對身分，並於變更完成後通知我，謝謝！`;

export function BankChange(){
 return <ShortArticle page="bankChange" visual={<Photo id="bankChange" alt="準備新帳戶存摺與資料"/>} lead={<>
  <p>同一家店換收款帳戶，先備妥新存摺，從店裡登記的信箱聯絡帳務客服。收到變更通知後，還要核對後台和文件狀態。</p>
  <div className="call-tips"><a href="#prepare">資料怎麼填？</a><a href="#draft">複製換帳戶信件</a><a href="#after">寄出後怎麼做？</a></div></>}>
 <div className="column-body help-body">
  <aside className="bank-note">原本用京城或新光收款？<a href={url('bankMerger')}>先查合併後的新帳號與通知時機 →</a></aside>
  <h2 id="prepare">先確認要改的是哪一筆資料</h2>
  <p>如果是第一次設定，請看<a href={url('aml','bank')}>新店收款教學</a>。若只是這期沒收到錢，先用<a href={url('paymentTrace','draft')}>查帳範本</a>，只需提供帳號末兩碼。</p>
  <p>同時換負責人、統編或收款人？請先告訴帳務客服有哪些資料變動，確認需要的文件，再決定是否只辦理銀行異動。</p>
  <h2>對照新存摺，找出這些欄位</h2>
  <figure className="passbook">
   <figcaption>台幣存摺封面示意 <small>虛構資料</small></figcaption>
   <div><span>開戶行</span><b>範例銀行　中央分行</b></div>
   <div><span>戶名</span><b>阿禾食堂有限公司</b></div>
   <div><span>帳號</span><b>••••　••••　••••　08</b></div>
   <div><span>行庫代碼</span><b><em>銀行 3 碼</em> ＋ <em>分行 4 碼</em></b></div>
  </figure>
  <dl>
   <div><dt>戶名要填招牌名嗎？</dt><dd>個人戶照存摺填本人姓名，公司戶照存摺填登記全名。先核對簽約資料與收款戶名，切勿自行把店名當戶名。</dd></div>
   <div><dt>分行代碼跟帳號有什麼不同？</dt><dd>銀行代碼與分行代碼合計 7 碼，開頭的 0 要保留。另填完整台幣帳號。存摺沒列分行代碼時，請向開戶分行查詢，別從帳號猜。</dd></div>
   <div><dt>英文資料與 SWIFT 去哪裡找？</dt><dd>查看銀行提供的「外幣匯入匯款指示」，或請開戶分行確認國際匯款代碼與英文戶名拼法。英文地址填帳戶持有人的地址，別填成銀行地址。</dd></div>
  </dl>
  <h2 id="draft">修改銀行帳號信件範本</h2>
  <p>以下依店家辦理經驗整理。若新帳戶還不能收款，先詢問送件時機。身分證字號等敏感資料請先確認客服要求與安全提供方式，按需提供。</p>
  <p><strong>舊帳號只填末兩碼，新帳號填完整台幣帳號。</strong> 請在自己的郵件程式填寫，附上新存摺封面，寄出前核對收件人為 {support.payment}。</p>
  <CopyLetter to={payment} title="修改銀行帳號" body={bankBody}/>
  <aside className="bank-note">附檔前確認存摺四角清楚，銀行、戶名和帳號看得清楚。使用網銀截圖時，遮住餘額與無關交易。本站不代收帳戶資料。</aside>
  <h2 id="after">寄出後，照這個順序確認</h2>
  <ol className="bank-flow"><li>電話核對</li><li>確認帳戶</li><li>核對文件</li><li>查看入帳</li></ol>
  <dl>
   <div><dt>1　留意客服來電</dt><dd>依店家實務經驗，帳務客服會先來電核對身分，再處理變更。請保持電話暢通，勿提供密碼、簡訊驗證碼或操作網銀轉帳。</dd></div>
   <div><dt>2　先確認後台已換帳戶</dt><dd>依<a href={url('backend','sign-in')}>後台登入教學</a>進入正確門市，打開「付款」核對戶名與帳號末碼。若還是舊帳戶，先回覆原信確認進度。</dd></div>
   <div><dt>3　查看「文件」是否需更新</dt><dd>確認後台已改好，再查看「文件」。存摺資料要與後台一致，若仍是舊資料或顯示待補件，請依指示上傳新存摺封面。<a href={url('aml','upload')}>看文件上傳圖解</a></dd></div>
   <div><dt>4　確認文件通過，再查下一期撥款</dt><dd>若變更期間剛好遇到結算，先問清楚這一期匯到哪個帳戶。超過預計時間還沒收到，請<a href={url('paymentTrace','sent')}>核對撥款紀錄及銀行明細</a>。</dd></div>
  </dl>
  <p>若門市同時頂讓或更換負責人，請先看<a href={url('takeover','payment')}>交接當期的對帳清單</a>，和對方約好對帳時間。</p>
 </div></ShortArticle>
}

export function StoreInfo(){
 return <ShortArticle page="storeInfo" visual={<Photo id="storeInfo" alt="餐廳門市內的用餐環境"/>} lead={<>
 <p>門市換了電話或信箱，請寄信給營運客服，寫清楚門市名稱、要更新的聯絡方式和希望生效的日期。</p>
 <a className="text-link" href="#draft">直接使用客服信件範本</a></>}>
 <div className="column-body help-body store-guide">
  <h2>同一間店有好幾支電話，怎麼寫才清楚？</h2>
  <p>在新舊資料旁註明用途，並說明哪些聯絡方式要保留。多家分店共用信箱時，也要寫清楚這次涉及哪些門市。</p>
  <dl>
   <div><dt>只換取餐電話</dt><dd>中山店的取餐電話從今天起改用新號碼，舊號碼已停用。負責人電話和其他分店的取餐電話都不變。</dd></div>
   <div><dt>只換聯絡信箱</dt><dd>請從下個月 1 日起，將中山店的營運通知寄到新信箱。其他分店仍使用原信箱。</dd></div>
  </dl>
  <h2 id="draft">寄給營運客服的信怎麼寫？</h2>
  <p>把範本中的門市資料填好，刪掉不需要更新的欄位，並留下能接聽的電話，方便客服核對。</p>
  <CopyLetter to={support.general} title="更新門市聯絡電話或信箱" body={`營運客服您好，請協助更新本店的聯絡電話或信箱。

${identity}

【聯絡方式】
原聯絡電話：
新聯絡電話：
原聯絡信箱：
新聯絡信箱：
希望生效日期：
其他分店是否維持原樣：

${callback}

請協助確認變更方式及所需文件，謝謝！`}/>
  <h3>寄出後，怎麼確認已更新？</h3>
  <p>收到客服回覆後，請核對門市名稱和新的聯絡方式。若仍有出入，直接回覆原信，指出需要再確認的欄位。</p>
  <h2>如果是搬家或接手店面呢？</h2>
  <p>更新聯絡方式不會完成換約。搬家前請先<a href={url('signupContact','relocation')}>確認新店點能否另行簽約</a>。若是頂讓，請先<a href={url('takeover')}>確認要重新申辦或變更負責人</a>，並核對交接當期的訂單和付款紀錄。</p>
 </div></ShortArticle>
}
function PaymentCalendar(){
 const calendar=image('backend/payment-2026.webp');
 // The source runs Sunday to Saturday. Clip the original cells into Monday-first rows.
 return <section id="calendar" className="pay-example">
  <h2>雙週匯款，哪一天會收到錢？</h2>
  <p>以下用 2026 年雙週結算的帳期示範，跨年請以當期帳款通知為準。從第一週的週一到第二週的週日，<strong>連續 14 天的訂單合併結算一次</strong>。Uber Eats 通常在結算後的週一撥款，銀行作業約需 3～5 天，常見週四入帳。遇到假日可能順延，實際入帳日以銀行為準。</p>
  <figure className="pay-nov">
   <figcaption>2026 年 11 月<span>這兩週的訂單一起結算</span></figcaption>
   <div className="pay-days" aria-hidden="true">{Array.from('一二三四五六日',d=><span key={d}>{d}</span>)}</div>
   {['第一週　11/9（一）至 11/15（日）','第二週　11/16（一）至 11/22（日）','結算後　11/23（一）撥款'].map((label,row)=><div key={row}>
    <div className="pay-label">{label}</div>
    <div className={'pay-days pay-row row-'+row} aria-hidden="true">
     {Array.from({length:7},(_,col)=>{
      const day=9+row*7+col;
      return <span key={day} style={{backgroundImage:'url('+calendar+')',backgroundPosition:((421+(day-1)%7*44.65)/11.08)+'% '+((1190+Math.floor((day-1)/7)*42.9)/14.95)+'%'}}/>;
     })}
    </div>
   </div>)}
   <div className="pay-result">預計 11/26（四）或 11/27（五）入帳</div>
  </figure>
  <p>假設您在 <strong>11/9 和 11/22</strong> 各接了一筆訂單，兩筆都算在這一期。圖中 11/12、11/13 的綠格是上一期的預計入帳日。11/23 起的訂單則算下一期。</p>
  <details id="annual"><summary>
    <span className="annual-thumb" aria-hidden="true" style={{backgroundImage:'url('+calendar+')'}}/>
    <span className="annual-label">2026 年收帳日曆<small>綠色日期為預計入帳日</small>
     <strong><span>點選查看全年日曆</span><ChevronDown size={17}/></strong>
    </span>
   </summary>
   <p>點圖開啟原圖，可用雙指放大查看各月份。</p>
   <a href={calendar} target="_blank" rel="noopener"><img loading="lazy" src={calendar} width="1151" height="1536" alt="2026 年 Uber Eats 商家收帳日年曆，點選另開原圖"/></a>
  </details>
 </section>
}
export function PaymentTrace(){
 return <ShortArticle page="paymentTrace" lead={<>
  <p>先核對分店和付款期間，再看後台是否有撥款紀錄。查單筆款項不用重新提供完整銀行帳號。</p>
  <div className="trace-links">
   <a className="trace-schedule" href="#calendar">
    <CalendarDays aria-hidden="true"/><span>雙週匯款怎麼算？<small>看 2026 收帳日曆與實例</small></span><ChevronRight/>
   </a>
   <a href="#missing">查不到撥款紀錄 <ChevronRight/></a>
   <a href="#sent">已撥款，銀行沒入帳 <ChevronRight/></a>
   <a href="#returned">付款異常或退匯 <ChevronRight/></a>
   <a href="#less">入帳金額較少 <ChevronRight/></a>
   <a href="#documents">換銀行或待補件 <ChevronRight/></a>
   <a href="#draft">複製帳務客服信件 <ChevronRight/></a>
  </div>
 </>} visual={<figure className="payment-map">
  <figcaption>商家後台查帳路徑</figcaption>
  <div><b>01</b><span>選分店<small>確認門市名稱及分店</small></span></div>
  <div><b>02</b><span>付款 → 選擇期間<small>看付款狀態、日期與實付金額</small></span></div>
  <div><b>03</b><span>付款設定 → 帳戶資訊<small>核對收款戶名及帳號末兩碼</small></span></div>
 </figure>}>
 <div className="column-body help-body trace-body">

  <h2>到了預計入帳日，怎麼查帳？</h2>
  <p>新店首次收款，先確認銀行帳戶已完成設定及驗證。</p>
  <p>依照<a href={url('backend','sign-in')}>商家後台登入教學</a>進入正確門市，點「付款」選取期間，查看付款狀態與每日訂單。再到「付款設定」下方核對收款帳戶。</p>
  <h2 id="missing">查不到撥款紀錄</h2>
  <p>先用一筆已完成的訂單日期核對帳期，確認分店及期間選對。若有訂單卻沒有對應付款，查看註冊信箱有沒有銀行驗證或補件通知。新店可先查<a href={url('aml','bank')}>收款帳戶設定</a>。</p>
  <p>如果已停止合作或無法登入，整理原店名、最後接單日期與缺少的帳期，直接<a href="#draft">寄信給帳務客服</a>，註明無法登入。</p>
  <h2 id="sent">後台已撥款，銀行沒入帳</h2>
  <p>用這期的<strong>實付金額</strong>查銀行明細。撥款日與入帳日可能不同，記得往後查看幾天。若已超過當期預計入帳時間，請客服協助追查匯款結果。</p>
  <h2 id="less">有入帳，金額比預期少</h2>
  <p>先看當期帳款通知的「實付金額」，再對銀行明細。若兩者相同，回頭查服務費、退款或訂單錯誤調整。若兩者不同，請帳務客服核對匯款。</p>
  <figure className="bank-math"><figcaption>對帳範例 <small>假設其他項目已核對</small></figcaption>
   <div><span>調整前款項</span><b>8,000 元</b></div><div><span>訂單調整</span><b>− 120 元</b></div><div><span>本期實付</span><b>7,880 元</b></div>
  </figure>
  <p>如果銀行也收到 7,880 元，該查的是哪筆訂單調整了 120 元。進入後台「訂單數量」核對訂單編號與退款原因。對 30 天內已退款的訂單有疑問，可查看該筆訂單是否能「提出異議」。</p>
  <h2 id="documents">剛換銀行，或收到補件通知</h2>
  <p>先看「付款設定」的銀行和帳號末碼。若是<a href={url('bankMerger')}>京城或新光銀行合併</a>，請核對新帳號。若變更前款項已匯出，請客服確認當時的匯款帳戶。</p>
  <p>接著查看「文件」是否有待處理項目。若需更新存摺，請先確認戶名和帳號與後台相符，再依<a href={url('aml','review')}>文件補件教學</a>處理。</p>
  <h2 id="returned">付款異常或退匯</h2>
  <p>核對收款戶名、銀行和帳號。剛換過銀行請先看<a href={url('bankChange','after')}>換帳戶後的核對步驟</a>。收到退匯通知時，回覆原信詢問原因、是否須補件及重新撥款時間。</p>
  <PaymentCalendar/>
  <h2 id="draft">寄信查詢未入帳款項</h2>
  <p>用店家登記的信箱寄給帳務客服。每一期分開列出日期與金額，查不到的欄位填「無法查看」。只填帳號末兩碼，截圖請遮住無關交易和完整帳號。</p>
  <CopyLetter to={payment} title="【店名／分店】商家帳款未入帳查詢" body={`帳務客服您好，想請您協助確認以下款項的撥款狀態。

${identity}
商家負責人姓名：
目前收款戶名：
收款帳號末兩碼：

【要查詢的款項】
帳款期間：
後台顯示的付款狀態：
撥款日期及金額：
實際入帳日期與金額（未收到請填未入帳）：
如有差額，請列出差額及相關訂單編號：

${callback}

請協助確認原因、預計入帳時間及是否需補件，謝謝！`}/>
  <p>已經有案件編號？請回覆原信補充資料，並保留往來紀錄。若是正在進行中的訂單，請改用<a href={url('merchantHelp','chat')}>線上真人客服</a>。</p>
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
