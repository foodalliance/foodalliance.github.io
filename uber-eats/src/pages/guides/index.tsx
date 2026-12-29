import {useEffect,useState,useRef} from 'react';
import {Files,ChevronRight,ChevronDown,Store,Clock,CalendarDays,ClipboardList,Monitor,Search,Tablet,Utensils,X} from 'lucide-react';
import {topicPath,topicGroups,topicInfo} from '../../shared/menu-topics';
import {support,articles,guidePosts,url,type Page} from '../../site';

type Task=[title:string,page:Page,hash:string,keywords:string];
const groups:{id:string;title:string;icon:typeof Tablet;links:Task[]}[]=[
 {title:'平板開通與接單',id:"daily-guides",icon:Tablet,links:[
  ['連接 Wi-Fi、登入接單平板','frontdesk','wifi','網路 wifi 開機 接單前台 帳號'],
  ['聯絡客服開通，接第一筆訂單','frontdesk','activate','電話 打電話 開店 啟用 上線'],
  ['用手機或電腦接單','frontdesk','backup','平板故障 手機接單 電腦接單 備用 備援'],
  ['看今天的訂單紀錄','operations','history','營業額 訂單記錄 歷史 訂單查詢'],
  ['開啟忙碌模式或暫停接單','operations','busy','備餐時間 暫停營業 臨時休息 暫停訂單 忙不過來 暫停接單 先關店 提早打烊 提早收店']
 ]},
 {title:'營業時間與店休',id:"hours-guides",icon:CalendarDays,links:[
  ['修改每週固定營業時間','operations','hours','改營業時間 星期 營業時段 開店'],
  ['設定或取消指定日期的店休','operations','holiday','公休 休假 放假 臨時休息 明天休息 今天不開店 過年休息 放一天假 臨時店休 店休一天 假日營業時間 全日未營業 重新開店'],
  ['用平板設定售完與恢復供應','operations','availability','缺貨 已售完 供應中 補貨 賣完 賣光 平板售完']
 ]},
 {title:'後台登入與帳號管理',id:"account-guides",icon:Monitor,links:[
  ['登入商家後台','backend','sign-in','後台登入 管理後台 登入後台'],
  ['第一次登入 Uber Eats Manager','backend','login','後台 歡迎信 帳密 商家登入'],
  ['雙步驟驗證與通行金鑰','twoStep','','2FA 兩步驟驗證 二階段驗證 雙重驗證 passkey 後台安全性 Face ID 指紋 PIN 簡訊 SMS 驗證器 App 備援代碼 換手機 換機 收不到驗證碼 金鑰 登入失敗'],
  ['忘記商家後台密碼','backend','manager-password','重設後台密碼'],
  ['忘記接單平板密碼','backend','users','前台 重設密碼 登入 帳號 忘記密碼 平板登不進去'],
  ['後台登入失敗、分店與權限','backend','help','後台登不進去 登入失敗 登入不了 無法登入 忘記後台密碼 登不進去 找不到分店 登入 驗證碼 信箱'],
  ['設定收款帳戶','bankSetup','','帳款 入帳 存摺 銀行 帳號'],
  ['核對發票資訊','invoiceSetup','','統編 發票 稅籍 免用統一發票 統一編號 更新收據資訊'],
  ['上傳洗錢防制文件','aml','upload','文件 上傳 驗證 補件 洗錢防制']
 ]},
 {title:'操作問題排解',id:"trouble",icon:ClipboardList,links:[
   ['商家客服專線、線上客服與信箱','merchantHelp','',support.phone.replaceAll('-','')+' 0080 找客服 聯繫客服 訂單客服 PIN 碼 電話 手機打不通 客服電話 Email 個資'],
   ['沒收到款項，怎麼查帳？','paymentTrace','','沒收到錢 沒收到帳款 錢沒進來 沒拿到錢 匯款日 雙週匯款 沒入帳 未入帳 收不到款項 撥款 付款異常 對帳 查帳'],
   ['更換收款銀行帳戶','bankChange','','換銀行 帳務 收款帳戶'],
   ['大量調價與修改菜單','menuBatch','','整批 菜單客服 菜單修改 整份換菜單 全部漲價'],
   ...guidePosts.map((k):Task=>[articles[k].headline,k,'',('keywords' in articles[k] ? String(articles[k].keywords) : articles[k].description)]),
   ['有新訂單，平板卻沒響？','operations','help','平板沒聲音 訂單沒聲音 沒有聲音 平板沒響 音量 音效 靜音 通知 訂單提示音 出單機 列印'],
   ['文件已提交，還需要補件嗎？','aml','review','驗證 送件 進度']
 ]},
 {title:'常用工具',id:"guide-tools",icon:Files,links:[
  ['照片大小調整','tools','','餐點照 封面照 調整尺寸 放大 縮小 壓縮 裁切'],
  ['浮水印工具','watermark','','申請文件 照片 身分證 存摺 用途 加註'],
  ['轉檔工具','converter','','常用檔案互轉器 JPG JPEG PNG WebP PDF 圖片 照片 轉檔 合併 文件 轉換 批次']
 ]},
];
const normalize=(v:string)=>v.normalize('NFKC').toLowerCase().replace(/[\s-]/g,'');
const simplify=(s:string)=>normalize(s)
 .replace(/^(客人說|請問|我想要|我想|我要|要|請|可以|如何|怎麼樣|怎麼|店裡|餐點|商品|今天|幫我|想要|想)+/g,'')
 .replace(/(怎麼辦|要怎麼|怎麼|如何|要如何|了|嗎|呢|該|的|怎辦|怎樣|哪裡|在哪|要去哪|要怎樣|要怎|[?？!！。，])/g,'')
 .replace(/修改|更改|調整/g,'改').replace(/價錢|售價|價格/g,'價').replace(/圖片|相片/g,'照片')
 .replace(/改(?:餐點|商品|菜單|品項|單點)價/g,'改價')
 .replace(/改(?:餐點|商品|菜單)照片/g,'改照片');
function accepts(query:string,source:string){
 if(!query||normalize(source).includes(query))return true;
 const plain=simplify(query);
 if(plain.length<2)return false;
 const text=simplify(source);
 const parts=plain.split(/(?:要|可以|幫我|想)/).filter(t=>t.length>=2);
 return text.includes(plain)||(parts.length>1&&parts.every(t=>text.includes(t)));
}
// Prioritize specific merchant tasks before falling back to the directory keyword search.
function directResults(term:string):[string,string][] | undefined {
 const q=simplify(term).replace(/(教學影片|教學|影片|圖解)$/,'');
 if(/^(?:我|手機)?(?:沒有收到|沒有|沒|收不到|無法收到|沒收到)(?:簡訊|登入)?(?:驗證碼|簡訊|sms)$/.test(q))
  return [['收不到簡訊驗證碼',url('twoStep','sms')],['其他登入問題',url('twoStep','help')]];
 if(/^(?:換手機|換機|換新手機|舊手機|手機遺失|手機不見|舊手機不在身邊)$/.test(q))
  return [['換手機，舊手機還能登入',url('twoStep','new-phone')],['舊手機不在身邊或已無法登入',url('twoStep','lost-phone')]];
 if(/^(?:(?:重設|忘記|改)?(?:商家)?(?:後台|前台|接單|接單平板|平板)?密碼(?:忘記|重設)?)$/.test(q)){
  const manager:[string,string]=['忘記商家後台密碼',url('backend','manager-password')];
  const tablet:[string,string]=['重設接單平板密碼',url('backend','users')];
  return /平板|前台|接單/.test(q)?[tablet,manager]:[manager,tablet];
 }
 if(/^(登入|登錄|後台|登入(?:商家)?後台|(?:商家)?後台登入|商家後台|manager|ubereatsmanager)$/.test(q))
  return [['登入商家後台',url('backend','sign-in')],['第一次登入，找歡迎信',url('backend','login')],['忘記後台密碼',url('backend','manager-password')],['登入接單平板',url('frontdesk','login')]];
 if(/^(用)?(手機|電腦|其他裝置|備援|備用)(版|來|怎麼)?接單$|^平板(壞掉|不能用|故障|壞)$/.test(q))
  return [['用手機或電腦接單',url('frontdesk','backup')],['設備故障，聯絡設備客服',url('merchantHelp','device')]];
 if(/^(?:(?:設定|改|取消)?(?:臨時|指定日期|過年|春節|元旦|假日|明天)?(?:店休|公休|休假|放假|休息|不營業|不開店)(?:一天)?|假日營業時間)$/.test(q))
  return [['指定日期店休、縮短營業或取消店休',url('operations','holiday')],['今天提早收店或臨時暫停',url('operations','busy')],['每週固定休息日',url('operations','hours')]];
 if(/^(?:改|設定)?(?:每週|固定|每週固定)?(?:營業時間|營業時段|開店時間|打烊時間|公休日|店休|休息日)$/.test(q))
  return [['設定每週固定營業時間',url('operations','hours')],['只改某一天的營業時間或店休',url('operations','holiday')],['菜單供應時間與固定午休',topicPath('hours')]];
 if(/^(?:更換|換|改|變更)(?:電話|電話號碼|聯絡電話|信箱|email)$/.test(q))
  return [['更新門市電話或聯絡信箱',url('storeInfo')]];
 if(/^(?:新店|開店)?(?:申請|申辦|加入)(?:ubereats)?(?:流程|資料|文件|條件|資格)$/.test(q))
  return [['準備申辦資料',url('join','application')],['新店申請流程',url('join','process')],['分店申請步驟',url('newBranch','owner')]];
 if(/^(?:ubereats)?(?:申請|申辦|加入|新店|新店申請|新店申辦|申請新店|申辦新店|申請流程|申辦流程|合作|開店|開新店|想加入)(?:ubereats|外送)?$/.test(q))
  return [['新店申辦流程與準備資料',url('join')],['聯絡申辦專員',url('signupContact')],['新增分店怎麼申請？',url('newBranch')]];
 if(/^(?:新增|開|申請|申辦|加開)?(?:分店|第二家店)(?:申請|申辦|開店)?(?:流程|資料)?$/.test(q))
  return [['新增分店申辦流程',url('newBranch','owner')],['分店菜單能沿用嗎？',url('newBranch','menu-differences')],['已上線，切換分店與菜單',topicPath('switch-menu')],['後台找不到分店',url('backend','help')]];
 if(/^(?:新店|分店|申辦中)?(?:(?:上傳|提供|交|送|傳|提交|建立|建)菜單|菜單(?:上傳|建檔|交給誰|提交|上架))$/.test(q))
  return [['申辦中，菜單交給承辦專員',url('editing','enrollment-title')],['申辦前準備菜單與照片',url('join','prepare')],['已上線，自己編輯菜單',url('editing','common')]];
 if(/^(?:找|聯絡|聯繫|找不到|聯絡不到)?(?:業務|業務員|申請專員|專員|申辦專員|業務電話|申辦電話)$/.test(q))
  return [['新店或分店，聯絡申辦專員',url('signupContact')],['已送件，查進度與詢問範本',url('applicationTime','stages')],['已上線，訂單與帳務問題找商家客服',url('merchantHelp')]];
 if(/^(?:費用|抽成|優惠|上架費|月費|合作費用|申辦費用|費率)$/.test(q))
  return [['了解合作費用與優惠',url('join','fees')],['向申辦專員詢問',url('signupContact')]];
 if(/^(?:平板|接單|前台)(?:登入|開通|登入開通)$|^登入(?:接單)?(?:前台|平板)$/.test(q))
  return [['登入接單平板',url('frontdesk','login')],['聯絡客服開通',url('frontdesk','activate')],['平板無法使用，改用手機或電腦接單',url('frontdesk','backup')]];
 if(/^(?:平板|接單)?(?:沒聲音|沒響|沒通知|沒有聲音|沒有通知)$/.test(q))
  return [['新訂單沒聲音，檢查音量與通知',url('operations','help')]];
 if(/^(?:找|聯絡|聯繫)?(?:商家|店家|訂單|線上|真人)?客服(?:電話|專線|中心|信箱)?$/.test(q))
  return [['商家客服電話與聯絡方式',url('merchantHelp','existing')],['線上客服與轉接真人',url('merchantHelp','chat')],['寄信給商家客服',url('merchantHelp','email')]];
 if(/銀行合併|京城|新光|台新銀行|永豐銀行/.test(q))
  return [['銀行合併後要換收款帳號嗎？',url('bankMerger',/京城|永豐/.test(q)?'kingstown':/新光|台新/.test(q)?'shinkong':'')],['更換收款帳戶',url('bankChange')]];
 if(/^(?:改|換|更換|變更)(?:收款|撥款|入帳)?(?:銀行|帳戶|帳號|存摺)(?:帳戶|帳號)?$/.test(q))
  return [['已上線，更換收款銀行帳戶',url('bankChange')],['第一次設定收款帳戶',url('bankSetup')]];
 if(/^(?:沒收到錢|沒收到款項|沒入帳|未入帳|錢沒進來|查帳|查款項|對帳|撥款|入帳時間|款項)$/.test(q))
  return [['查詢未入帳款項',url('paymentTrace')],['確認帳期與撥款時間',url('paymentTrace','calendar')]];

 if(q==='移除通行金鑰')
  return [['通行金鑰與登入問題',url('twoStep','help')],['雙步驟驗證與通行金鑰',url('twoStep')]];
 if(/^(2fa|通行金鑰|雙步驟驗證|passkey|兩步驟驗證|雙重驗證)$/.test(q))
  return [['雙步驟驗證與通行金鑰',url('twoStep')],['手機建立通行金鑰',url('twoStep','passkey')],['簡訊與驗證器 App',url('twoStep','verification')]];
 if(/^(改價|調價|調整售價|修改價格|改價格|漲價)$/.test(q))
  return [['修改單點售價',topicPath('prices')],['修改加購選項價格',topicPath('options')],['套餐換飲料，設定換購差額',topicPath('extras')],['大量調價，請菜單客服協助',url('menuBatch')]];
 if(/^(新增餐點|新增品項|新增商品|加一道菜|上新品)$/.test(q))
  return [['在現有類別快速加一道菜',topicPath('quick-add')],['設定單點或只供加購',topicPath('items')],['先建立新的類別',topicPath('categories')]];
 if(/^(菜單排序|排序|類別排序|調整順序)$/.test(q))
  return [['調整類別順序',topicPath('categories')],['顧客看到的餐點順序不同',url('menuOrder')]];
 if(/^(拍照|攝影師|拍攝|免費拍攝|餐點拍攝|預約拍攝|修圖|ai修圖|餐點照片|封面照)$/i.test(q))
  return [['免費拍攝與 AI 修圖',url('photos')],['餐點照與封面照規範',url('photos','requirements')]];
 if(/^(照片|改照片|換照片|照片尺寸|換圖)$/.test(q))
  return [['上傳或更換餐點照片',topicPath('photos')],['調整餐點照或封面照尺寸',url('tools')]];
 if(/^(查|查詢|看|追蹤)?(申辦|申請|審核|送件|開店)?進度(查詢)?$/.test(q))
  return [['查申請進度、補件與開通準備',url('applicationTime')]];
 if(/^(平板|店家|門市)?(無法接單|不能接單|接不了單|接不到單|沒辦法接單|無法上線|離線|突然下線|被下線|下線|不接單)$/.test(q))
  return [
   ['平板離線或連不上網路，檢查 Wi-Fi',url('frontdesk','wifi')],
   ['顯示暫停、已關閉或無法使用，確認接單狀態',url('frontdesk','status')],
   ['顯示營業中，顧客卻沒有餐點可選',topicPath('help')],
   ['收到文件補件通知，查看驗證進度',url('aml','review')]
  ];
 if(/^(午休|中午休息|中午店休|午休時間)$/.test(q))
  return [['今天臨時午休，用平板暫停接單',url('operations','busy')],['每天固定午休，設定分段供餐',topicPath('hours')]];
 if(/^(已經|已)?(售完|賣完|賣光|缺貨)$/.test(q))
  return [['用平板立即設為售完或恢復供應',url('operations','availability')],['從後台檢查售完同步、恢復供應與下架',topicPath('stock')]];
 if(/^(改|設定)?(加蛋|加購|加料|加價)(費用|價|金額|加價)?$/.test(q))
  return [['設定加蛋等加購選項的價格與數量',topicPath('options')],['建立加料群組，讓顧客選配料',topicPath('modifiers')]];
 if(/^(改菜單|菜單修改|編輯菜單|菜單編輯)$/.test(q))
  return [['自己修改餐點、價格與分類',url('editing')],['請菜單客服一次修改多個品項',url('menuBatch')]];
}
const frequent:[string,typeof Tablet,string][]=[
 ['固定營業時間',Clock,url('operations','hours')],
 ['臨時店休',CalendarDays,url('operations','holiday')],
 ['平板開通',Tablet,url('frontdesk')],
 ['登入商家後台',Monitor,url('backend')],
 ['菜單設定全攻略',Utensils,url('editing')],
 ['操作問題排解',ClipboardList,'#trouble']
];
export default function Guides(){
 const [q,search]=useState('');
 const input=useRef<HTMLInputElement>(null);
 useEffect(()=>{
  let frame=0;
  function reveal(){
   const id=location.hash.slice(1);
   if(!['trouble','daily-guides','menu-lessons','hours-guides','account-guides','guide-tools'].includes(id))return;
   search('');
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{
    const target=document.getElementById(id);
    if(target instanceof HTMLDetailsElement)target.open=true;
    target?.scrollIntoView({block:'start',behavior:'instant'});
   });
  }
  reveal();
  window.addEventListener('hashchange',reveal);
  return ()=>{cancelAnimationFrame(frame);window.removeEventListener('hashchange',reveal)};
 },[]);
 function filter(value:string){
  if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);
  search(value);
 }
 const key=normalize(q);
 const matches=groups.map(group=>({...group,links:group.links.filter(([title,, ,keywords])=>accepts(key,title+' '+keywords)||normalize(group.title)===key)}));
 const sections=topicGroups.map(group=>({...group,ids:group.ids.filter(id=>accepts(key,topicInfo[id][0]+' '+topicInfo[id][1])||key===normalize(group.title)||['菜單','菜單教學','菜單編輯'].includes(key))}));
 const topics=sections.flatMap(s=>s.ids);
 const direct=key?directResults(key):undefined;
 const count=direct?.length??(topics.length+matches.reduce((n,g)=>n+g.links.length,0));
 const row=(label:string,href:string)=><a key={href+label} href={href}>{label}<ChevronRight size={17} aria-hidden="true"/></a>;
 const menu=<div className="index-menu">{sections.filter(g=>g.ids.length).map(g=><section key={g.title}>
  <h3>{g.title}</h3>{g.ids.map(id=>row(topicInfo[id][0],topicPath(id)))}
 </section>)}</div>;
 const groupRows=(g:typeof groups[number])=>g.links.map(([title,page,hash])=>row(title,url(page,hash)));
 return <div className="guide-index">
  <header className="index-head wrap">
   <div><div className="index-crumb" role="navigation" aria-label="導覽路徑"><a href={url('home')}>申辦首頁</a> ／ 操作教學</div>
   <h1>商家操作指南</h1></div>
   <div role="search">
    <div className="guide-search"><Search aria-hidden="true" size={21}/>
     <input ref={input} type="search" enterKeyHint="search" aria-label="搜尋操作教學" placeholder="搜尋店休、改價、忘記密碼…" value={q} onChange={e=>filter(e.target.value)}
      onKeyDown={e=>{if(e.key==='Enter'&&!e.nativeEvent.isComposing)e.currentTarget.blur()}}/>
     {q&&<button type="button" aria-label="清除搜尋" onClick={()=>{filter('');input.current?.focus()}}><X size={20}/></button>}
    </div>
    <div className="index-tags"><span>常搜</span>{['改價','新增餐點','賣完','沒收到錢'].map(tag=><button type="button" key={tag} aria-pressed={q===tag} onClick={()=>filter(q===tag?'':tag)}>{tag}</button>)}</div>
   </div>
  </header>
  <div className="wrap directory">
   <div className="index-count"><span role="status">{key&&(count?'找到 '+count+' 項相關教學':'找不到相符的教學')}</span>
   {key&&<button className="text-link" onClick={()=>filter('')}>顯示全部教學</button>}</div>
   {key?<div className="index-results">
    {!count?<><p>試試「店休」或「改價」，也可以直接選擇聯絡方式。</p>
     {row('新店與分店申辦，找申辦專員',url('signupContact'))}
     {row('訂單、帳務與設備問題，找商家客服',url('merchantHelp'))}</>:
     direct?direct.map(([title,href])=>row(title,href)):<>
     {matches.filter(g=>g.links.length).map(g=><section key={g.title}><h2>{g.title}</h2>{groupRows(g)}</section>)}
     {!!topics.length&&<section><h2>菜單單篇教學</h2>{menu}</section>}</>}
   </div>:<>
    <div role="navigation" className="index-fast" aria-label="常用操作">
     {frequent.map(([title,Icon,href])=><a key={title} href={href} onClick={()=>{if(href==='#trouble'){const t=document.querySelector<HTMLDetailsElement>(href);if(t)t.open=true}}}><Icon size={21} aria-hidden="true"/>{title}<ChevronRight size={16} aria-hidden="true"/></a>)}
    </div>
    <aside className="index-new"><Store size={21} aria-hidden="true"/><strong>正在申辦新店或分店？</strong>
     <div><a href={url('join','process')}>了解申辦流程</a><a href={url('applicationTime','stages')}>查申請進度</a></div>
    </aside>
    <section className="index-catalog"><h2>依主題找教學</h2>
     {matches.map(g=><details key={g.id} id={g.id}>
       <summary><g.icon size={21} aria-hidden="true"/>{g.title}<ChevronDown size={19} aria-hidden="true"/></summary>
       <div className="index-list">{groupRows(g)}{g.id==='hours-guides'&&row('查看其他接單操作','#daily-guides')}</div>
     </details>).flatMap((item,i)=>i===2?[<details key="menu" id="menu-lessons">
      <summary><Utensils size={21} aria-hidden="true"/>菜單單篇教學 <small>{topics.length} 篇</small><ChevronDown size={19} aria-hidden="true"/></summary>
      {menu}</details>,item]:[item])}
    </section>
   </>}
  </div>
 </div>
}
