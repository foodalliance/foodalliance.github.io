import {topicPath} from './menu-topics';
import {Search,X,Plus,ChevronRight} from 'lucide-react';
import {LineLink} from './contact';
import {useEffect,useRef,useState} from 'react';
import {url} from '../site';
import type {ActionProps} from './types';

const faq=[
 ['免上架費，還有哪些費用？','申辦諮詢、菜單建檔和上架都免費。接單會有平台服務費，是否另有月費及適用條件，會由專員在簽約前逐項說明，實際費用以合約為準。'],
 ['上線後，餐點價格可以自己改嗎？','可以。從商家後台的「價目表」選擇餐點，在「價格及販售方式」更新售價並儲存。若門市由總部統一管理、已串接 POS 或有特定合作條件，請先確認操作權限和更新方式。'],
 ['接單需要自己買平板嗎？','不用特地購買。申辦時可以向專員提出免費借用接單平板的需求，借用與歸還方式由專員向你說明。'],
 ['免費拍攝包含幾張？之後能換照片嗎？','請專員預約免費拍攝 5 張餐點照和 1 張封面合照，或自備照片申請 AI 修圖，兩種方式擇一。上線後可從商家後台換圖，審核通過後就會更新。請保持至少 5 樣餐點有照片。'],
 ['菜單還沒做好，現在能申請嗎？','可以先告訴專員店名、開店地區和預計開幕日期。等餐點品項與價格確定後，再拍張清楚的菜單傳過來。'],
 ['小吃攤、飲料店和連鎖品牌都能問嗎？','可以。單店或攤商先提供營業地點和販售品項。品牌展店請提供門市數量及所在區域，方便專員協助確認適用方案。合作資格由平台審核。'],
 ['只能在離峰時段接外送，可以嗎？','可以依照店裡的人力設定菜單供應時段。臨時忙不過來時，也能從接單平板暫停接受新訂單。'],
 ['申請文件一定要自己上傳嗎？','可以請申辦專員協助設定及上傳文件，也可以自行登入商家後台操作。電子合約及本人驗證仍由您親自完成。'],
 ['要多久才能上線接單？','實際時間會受文件準備、菜單建檔和平台審核進度影響。若希望配合開幕日期，請先告訴專員，方便一起安排送件和拍攝。'],
 ['已經申請過，還要再填一次嗎？','不用重複填寫。本站無法即時查件。請提供店名、地區和送件日期，向原申辦窗口確認。'],
 ['已是合作商家，遇到帳款或訂單問題怎麼辦？','請從接單前台的「客服」或後台右下角訊息圖示聯繫商家客服，並備妥相關訂單編號或帳款期間，方便查詢。'],
 ['平板的接單帳號可以拿來改菜單嗎？','改菜單請用簽約或受邀的信箱登入 Uber Eats Manager。平板手冊上的帳號主要用於前台接單。'],
 ['已經登入平板，為什麼還顯示「無法使用」？','請先核對後台的上線資料、收款和發票設定。都已完成且準備營業時，請聯繫商家客服確認是否需要開通。'],
 ['沒有統編，也可以申請嗎？','可以先找專員確認是否適用個人名義申辦。告訴專員店名、地區和賣什麼即可，實際資格依店況及平台審核結果而定。'],
 ['店還沒開幕，可以先談合作嗎？','可以。先提供預計開幕日、營業地區和餐點類型，讓專員確認適合的送件時間。開幕日有變動，記得一起更新。'],
 ['同一品牌想增加分店，怎麼辦？','每家分店都要另外申請接單帳號並簽約，外送員才會到正確的門市取餐。可直接填寫分店資料，或先用 LINE 詢問專員。若兩店品項相近，可以請專員複製原店菜單。'],
 ['我的店有什麼申辦優惠？','先說明店址所在區域和店型，請專員確認適用方案。簽約前核對優惠起訖日、適用門市及到期後的費率。'],
 ['外送和外帶自取的抽成一樣嗎？','兩種服務的費率可能不同。挑一道常賣的餐點，請專員按你的方案分別列出服務費與扣費後金額。'],
 ['電子合約要由誰簽？','專員能協助整理資料與送件。簽約人應親自核對門市、費率、月費和期限，再依合約通知完成電子簽署。'],
 ['合作有綁約嗎？想終止合作怎麼辦？','請先查看你簽署的合約，確認期限、通知方式及設備歸還條件。已合作店家可聯絡商家客服確認終止流程，暫停接單不等於解約。'],
 ['留了電話就算正式送件嗎？','留下電話是預約聯繫。請向原申辦窗口確認是否已送件，並查看申請信箱有沒有收件或補件通知。'],
 ['收到補件通知，要全部重傳嗎？','先核對通知上的門市和文件名稱，依指定欄位補交。保留補件日期，查進度時可請專員協助核對。'],
 ['證件照片可以加浮水印嗎？','請先確認文件要求。如果允許加註用途，請放在空白處，避開姓名、文字和證件邊緣。送出前放大確認資料清晰。'],
 ['第一筆訂單來了，怎麼接？','打開接單平板的新訂單，先看品項、數量、備註和預計取餐時間。確認能供餐後依畫面接單，備妥餐點再核對訂單編號。'],
 ['只賣完一道菜，其他餐點還能接單嗎？','可以。在平板的價目表找到該餐點，把供應狀態改為本日售完。補貨後可恢復供應，已接的訂單要另外處理。'],
 ['臨時公休一天，怎麼設定？','到平板的商店營業時間，選假日營業時間，指定日期並設為全日未營業。若只是暫時忙不過來，可先暫停接單。'],
 ['忘記平板接單密碼怎麼辦？','請門市管理者登入商家後台，在「使用者」找到對應的平板帳號重設密碼。確認門市正確後，再回平板用新密碼登入。'],
 ['收到的款項和銷售額不同，怎麼核對？','先在商家後台查看同一門市、同一期間的付款明細，逐筆確認服務費和調整項目。若還有落差，備妥期間及訂單編號聯絡商家客服。'],
 ['收款帳戶要用誰的名字？','先確認這家店的簽約名義，再依後台要求核對銀行戶名。個人、商號及公司要提供的資料可能不同，不確定時先請專員協助確認。'],
 ['免用統一發票，代表沒有統編嗎？','兩者不同。填寫發票資訊前請核對實際登記資料。若有統編，請勿只因免用統一發票就選擇無統編。拿不準時請先詢問記帳人員或國稅局。'],
 ['可以用自己拍的餐點照片嗎？','可以。先把每張照片對應到菜單品名，註明哪張要當封面。新店可請專員協助上傳，已上線可從商家後台更新。'],
 ['飲料的甜度、冰量和加料怎麼設？','在後台價目表分別建立甜度、冰量及加料選項，設定必選或可選、數量與加價，再套用到需要的飲品。'],
 ['怎麼查今天接過的訂單？','在接單平板打開「所有訂單」，依時間或訂單編號找到該筆紀錄。要核對銀行入帳金額，請另看商家後台付款明細。'],
 ['合約上的店名或方案寫錯了怎麼辦？','先不要簽署，告訴專員哪一項需要更正。若收到新版合約，先核對門市與合作條件，再依最新通知簽署。'],
 ['商家後台怎麼登入？','請用簽約或受邀的信箱登入 Uber Eats Manager。第一次使用先找歡迎信，已有帳號可從登入教學進入後台。'],
 ['沒收到帳款，怎麼查？','先核對分店和結算期間，再看後台有沒有撥款紀錄。已撥款就比對預計入帳日，若出現付款異常，請依提示核對收款資料。'],
 ['店面搬家，可以用新店點簽約嗎？','符合平台規範時可以另行簽約。請先用 LINE 告訴專員原店名、新店地區、預計開幕日，以及原店是否繼續營業。'],
 ['推薦朋友開店，誰可以領 1,000 元？','獎金發給符合資格的推薦店家。請新店申請前用 LINE 告知推薦店名。兩店負責人須不同，部分連鎖品牌不適用，最終以公司審核結果為準。'],
 ['頂讓接手店面，需要重新申辦嗎？','接手後改用自己的品牌，即使地址沒變，也可能需要重新申辦。若原店已歇業、很久沒接單，或不確定合作狀況，可先加 LINE 請專員確認。若品牌不變、餐廳持續接單，僅更換負責人，可向商家客服詢問換約流程。']
];

const groups=[
 {id:'new-shop',title:'申請資格',numbers:[14,6,15,16,37,39]},
 {id:'fees',title:'費用與優惠',numbers:[1,18,17,3,4,38]},
 {id:'progress',title:'申辦與進度',numbers:[9,10,21,8,22,23]},
 {id:'food',title:'菜單與價格',numbers:[2,5,31,32]},
 {id:'orders',title:'平板與接單',numbers:[7,24,25,26,12,27]},
 {id:'billing',title:'帳款與發票',numbers:[36,28,29,30]},
 {id:'contract',title:'合約與終止',numbers:[19,34,20]},
 {id:'support',title:'商家客服',numbers:[11,35,13,33]}
];
const quick=[
 {n:1,q:'加入 Uber Eats 要多少錢？',a:'免上架費。接單後的平台服務費、每月系統維護費與適用條件，以簽署的合作方案為準。',href:url('join','fees'),label:'了解合作費用'},
 {n:14,q:'沒有統編也能申請嗎？',a:'可以先請專員依店況確認能否以個人名義申辦。先說明營業地區和販售品項，實際資格依平台審核結果而定。',href:url('signupContact'),label:'第一次聯絡要準備什麼'},
 {n:9,q:'申請後多久可以開始接單？',a:'要看資料是否齊全、審核進度及門市設定。若有試營運日期，可先告訴專員。本站無法即時查件，已送件請向原窗口確認。',href:url('applicationTime','stages'),label:'依申請階段查看下一步'},
 {n:8,q:'申請文件要自己上傳嗎？',a:'可以請專員協助設定和上傳，也可以自行登入商家後台操作。電子合約和本人驗證仍由您親自完成。',href:url('join','process'),label:'查看申辦流程與分工'},
 {n:3,q:'接單需要自己買平板嗎？',a:'申辦時可以提出免費借用接單平板的需求。請向專員確認借用與歸還方式。',href:url('frontdesk'),label:'看平板開通教學'},
 {n:2,q:'外送菜單可以自己定價嗎？',a:'可依合作條件設定餐點售價。若由總部或收銀系統統一管理，先確認調價窗口。',href:url('menu'),label:'看調價與套餐範例'},
 {n:6,q:'已有合作門市，想再開分店怎麼辦？',a:'新分店要另辦接單帳號並簽約。建議至少預留一週，可直接填寫分店資料，或先用 LINE 詢問專員。',href:url('newBranch'),label:'看分店申請流程與時程'}
];
const related:Record<number,[string,string]>={
 39:[url('takeover'),'看頂讓申辦與交接對帳清單'],
 37:[url('signupContact','relocation'),'看搬遷聯絡範例'],38:[url('referral'),'查推薦條件與獎金入帳時間'],
 1:[url('join','fees'),'看簽約前要確認的費用'],2:[topicPath('prices'),'看修改價格圖解'],3:[url('frontdesk'),'看平板登入教學'],
 4:[url('photos'),'看免費拍攝與自備照片說明'],5:[url('join','prepare'),'看菜單準備範例'],6:[url('signupContact','first-contact'),'看不同店型的聯絡範例'],
 7:[topicPath('hours'),'看供應時段設定'],8:[url('aml','upload'),'看自行上傳教學'],9:[url('applicationTime'),'了解影響上線時間的因素'],
 10:[url('applicationTime','stages'),'看送件後的詢問範本'],12:[url('backend','sign-in'),'看後台登入教學'],13:[url('frontdesk','activate'),'看開通電話與步驟'],
 14:[url('signupContact','first-contact'),'看第一次聯絡範例'],15:[url('join','process'),'看開幕前申辦流程'],16:[url('newBranch'),'看分店申辦流程與時間'],
 17:[url('join','fees'),'看合作條件與費用'],20:[url('merchantHelp'),'查看商家客服窗口'],21:[url('applicationTime','stages'),'看預約後的詢問範本'],
 34:[url('join','process'),'確認簽約人與專員的分工'],36:[url('paymentTrace'),'看入帳日與查帳步驟'],
 11:[url('merchantHelp'),'查看客服電話、線上客服與信箱'],35:[url('backend','sign-in'),'後台登入教學與網址'],28:[url('paymentTrace'),'看帳款核對步驟'],18:[url('join','fees'),'查看費用說明'],19:[url('join','process'),'看申辦流程'],
 22:[url('aml','review'),'看補件教學'],23:[url('aml','watermark'),'開啟浮水印工具'],
 24:[url('frontdesk','first-order'),'看接單圖解'],25:[topicPath('stock'),'看售完及補貨設定'],
 26:[url('operations','holiday'),'看店休設定'],27:[url('backend','users'),'看重設密碼步驟'],
 29:[url('bankSetup'),'依店家類型核對帳戶'],30:[url('invoiceSetup'),'看發票設定'],
 31:[topicPath('photos'),'看換圖教學'],32:[url('teaOptions'),'看加料設定'],33:[url('operations','history'),'看訂單紀錄']
};
const aliases:Record<number,string>={
 37:'搬遷 搬店 遷址 換店面',38:'介紹朋友 推薦店家 推薦獎金 1000 家人開店 雲端廚房 轉介紹',
 2:'改價格 改價 修改價格 調價 改菜單價格',1:'抽成 多少錢 費率 成本 維護費',3:'借用 設備',6:'路邊攤 市場 夜市 餐車 早餐店',7:'忙不過來 一個人 營業時間',
 9:'申請多久 申請要多久 幾天 上架時間',10:'查進度 查詢進度 申請進度 申辦進度 查件 已送件 怎麼查進度 沒消息 已經送件 送件進度',11:'客服電話',13:'平板開通',14:'無統編 沒統編 沒有統一編號 個人戶',15:'籌備 試營運',16:'加盟 展店 第二家店 第二間店 開第二家 新增門市 加盟店 直營店 連鎖品牌 申請分店',
 18:'佣金 抽幾趴 抽多少',20:'解約 退租 停用 取消合作 違約金',22:'審核 退件 AML 洗錢防制',25:'賣光 缺貨 下架',26:'休假 放假 店休 關店',27:'忘記密碼 登不進去',28:'對帳 金額不對 少收到 入帳金額 少匯',36:'沒收到錢 未入帳 沒入帳 沒有入帳 沒收到款項 錢沒進來 沒收到款 沒收到匯款 雙週 雙周 匯款 收帳日 付款異常 撥款',29:'存摺 銀行',30:'統一編號',33:'歷史訂單',35:'登入後台 後台登入 網址 管理後台 登入商家後台'
};
const normalize=(v:string)=>v.normalize('NFKC').toLowerCase().replace(/統一編號/g,'統編').replace(/臺/g,'台').replace(/沒有收到/g,'沒收到').replace(/[？?！!]/g,'').replace(/帐号|帳戶號碼/g,'帳號');
function Answers({numbers}:{numbers:number[]}){
 return <div className="questions">{numbers.map(n=>{
   const [question,answer]=faq[n-1];
   return <details name="faq" key={n} id={'question-'+n}><summary>{question}<Plus size={22} aria-hidden="true"/></summary>
    <p>{answer}</p>
    <div className="answer-links">
     <a href={related[n][0]} className="text-link">{related[n][1]}</a>
     {[1,5,6,14,15,17].includes(n)&&<LineLink inline intent="signup">聯繫申辦專員</LineLink>}
    </div>
   </details>
 })}</div>
}

export function Questions({showForm,onHome=false}:{showForm:ActionProps['showForm'];onHome?:boolean}){
 const [query,setQuery]=useState('');
 const [category,setCategory]=useState('');
 const input=useRef<HTMLInputElement>(null);
 useEffect(()=>{
  let frame=0;
  function reveal(){
   const id=location.hash.slice(1);
   if(!/^question-\d+$/.test(id)&&!groups.some(g=>g.id===id))return;
   if(onHome&&/^question-\d+$/.test(id)&&!document.getElementById(id)){
    if([3,4,5].includes(Number(id.slice(9))))location.replace(url('faq',id));
    return;
   }
   setQuery('');setCategory('');
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{
    const target=document.getElementById(id);
    if(target instanceof HTMLDetailsElement)target.open=true;
    target?.scrollIntoView({block:'start',behavior:'instant'});
   });
  }
  reveal();window.addEventListener('hashchange',reveal);
  return ()=>{cancelAnimationFrame(frame);window.removeEventListener('hashchange',reveal)};
 },[onHome]);
 if(onHome)return <section className="wrap quick-faq" id="faq">
  <h2>Uber Eats 商家申請常見問題</h2>
  <div className="questions">{quick.map(({n,q,a,href,label})=><details name="faq" id={'question-'+n} key={n}>
    <summary>{q}<Plus size={22} aria-hidden="true"/></summary><p>{a} <a className="text-link" href={href}>{label}</a></p>
  </details>)}</div>
  <div className="quick-more"><a className="text-link" href={url('faq')}>查看全部問題<ChevronRight size={17}/></a>
   <LineLink intent="signup">聯繫申辦專員</LineLink></div>
 </section>;
 const words=normalize(query.trim()).split(/\s+/).filter(Boolean);
 const results=groups.filter(g=>!category||category===g.id).map(g=>({...g,numbers:g.numbers.filter(n=>{
  const text=normalize([g.title,...faq[n-1],aliases[n]||''].join(' '));
  return words.every(w=>text.includes(w));
 })})).filter(g=>g.numbers.length);
 const total=results.reduce((sum,g)=>sum+g.numbers.length,0);
 function filter(value:string,group:string){
  if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);
  setCategory(group);setQuery(value);
 }
 return <div className="wrap all-answers" id="faq">
  <div className="faq-controls">
   <div className="faq-search"><Search size={22} aria-hidden="true"/>
    <input ref={input} type="search" aria-label="搜尋商家常見問題" placeholder="搜尋抽成、統編、平板、補件…" value={query} maxLength={90} onChange={e=>filter(e.target.value,'')}/>
    {query&&<button aria-label="清除搜尋" onClick={()=>{filter('','');input.current?.focus()}}><X size={21}/></button>}
   </div>
   <div className="faq-filters" role="group" aria-label="問題分類">
    {[{id:'',title:'全部'},...groups].map(g=><button type="button" key={g.id} aria-pressed={category===g.id} onClick={()=>filter('',g.id)}>{g.title}</button>)}
   </div>
   <div className="faq-count" role="status">{words.length?'搜尋結果':'共'} {total} 題</div>
  </div>
  {!total&&<div className="faq-empty"><h2>找不到符合的問題</h2><p>換個短一點的詞，例如「月費」或「密碼」。</p>
   <button className="text-link" onClick={()=>{filter('','');input.current?.focus()}}>顯示全部問題</button>
   <LineLink inline>用 LINE 詢問申辦</LineLink><a href={url('merchantHelp')} className="text-link">找商家客服</a></div>}
  {results.map(g=><section key={g.id} id={g.id}>
   <div><h2>{g.title}</h2>
    {g.id==='fees'&&<a href="#apply" onClick={showForm} className="text-link">用 LINE 留言請專員回電</a>}
    {g.id==='new-shop'&&<><p><a className="text-link" href="#fees">看費用與平板設備 ↓</a></p><LineLink inline intent="signup">請新店申辦專員協助</LineLink></>}
    {g.id==='progress'&&<p>本站無法即時查件。已送件請找原申辦窗口。<br/><a className="text-link" href={url('applicationTime','stages')}>查看四種詢問範本</a></p>}
    {g.id==='support'&&<p><a className="text-link" href={url('merchantHelp')}>商家專線、線上客服與 Email</a></p>}
   </div>
   <Answers numbers={g.numbers}/>
  </section>)}
 </div>
}
