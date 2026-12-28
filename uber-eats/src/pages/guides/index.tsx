import {useEffect,useState} from 'react';
import {Files,ArrowRight,ArrowUpRight,CalendarDays,ClipboardList,Monitor,Search,Tablet,Utensils,X} from 'lucide-react';
import {topicPath,topicGroups,topicInfo} from '../../shared/menu-topics';
import {support,articles,guidePosts,url,type Page} from '../../site';

type Task=[title:string,page:Page,hash:string,keywords:string];
const groups:{title:string;icon:typeof Tablet;links:Task[]}[]=[
 {title:'平板開通與接單',icon:Tablet,links:[
  ['連接 Wi-Fi、登入接單平板','frontdesk','wifi','網路 wifi 開機 接單前台 帳號'],
  ['聯絡客服開通，接第一筆訂單','frontdesk','activate','電話 打電話 開店 啟用 上線'],
  ['看今天的訂單紀錄','operations','history','營業額 訂單記錄 歷史 訂單查詢'],
  ['開啟忙碌模式或暫停接單','operations','busy','備餐時間 暫停營業 臨時休息 暫停訂單 忙不過來 暫停接單 先關店 提早打烊 提早收店']
 ]},
 {title:'營業時間與店休',icon:CalendarDays,links:[
  ['修改每週固定營業時間','operations','hours','改營業時間 星期 營業時段 開店'],
  ['設定或取消指定日期的店休','operations','holiday','公休 休假 放假 臨時休息 明天休息 今天不開店 過年休息 放一天假 臨時店休 店休一天 假日營業時間 全日未營業 重新開店'],
  ['用平板設定售完與恢復供應','operations','availability','缺貨 已售完 供應中 補貨 賣完 賣光 平板售完']
 ]},
 {title:'常用工具',icon:Files,links:[
  ['照片大小調整','tools','','餐點照 封面照 調整尺寸 放大 縮小 壓縮 裁切'],
  ['浮水印工具','watermark','','申請文件 照片 身分證 存摺 用途 加註'],
  ['轉檔工具','converter','','常用檔案互轉器 JPG JPEG PNG WebP PDF 圖片 照片 轉檔 合併 文件 轉換 批次']
 ]},
 {title:'後台登入與帳號管理',icon:Monitor,links:[
  ['第一次登入 Uber Eats Manager','backend','login','後台 歡迎信 帳密 商家登入'],
  ['雙步驟驗證與通行金鑰','twoStep','','2FA 兩步驟驗證 二階段驗證 雙重驗證 passkey 後台安全性 Face ID 指紋 PIN 簡訊 SMS 驗證器 App 備援代碼 換手機 換機 收不到驗證碼 金鑰 登入失敗'],
  ['忘記接單平板密碼','backend','users','前台 重設密碼 登入 帳號 忘記密碼 平板登不進去'],
  ['後台登入失敗、分店與權限','backend','help','後台登不進去 登入失敗 登入不了 無法登入 忘記後台密碼 登不進去 找不到分店 登入 驗證碼 信箱'],
  ['設定收款帳戶','bankSetup','','帳款 入帳 存摺 銀行 帳號'],
  ['核對發票資訊','invoiceSetup','','統編 發票 稅籍 免用統一發票 統一編號 更新收據資訊'],
  ['上傳洗錢防制文件','aml','upload','文件 上傳 驗證 補件 洗錢防制']
 ]},
 {title:'操作問題排解',icon:ClipboardList,links:[
   ['商家客服專線、線上客服與信箱','merchantHelp','',support.phone.replaceAll('-','')+' 0080 找客服 聯繫客服 訂單客服 PIN 碼 電話 手機打不通 客服電話 Email 個資'],
   ['沒收到款項，怎麼查帳？','paymentTrace','','沒收到錢 沒收到帳款 錢沒進來 沒拿到錢 匯款日 雙週匯款 沒入帳 未入帳 收不到款項 撥款 付款異常 對帳 查帳'],
   ['更換收款銀行帳戶','bankChange','','換銀行 帳務 收款帳戶'],
   ['大量調價與修改菜單','menuBatch','','整批 菜單客服 菜單修改 整份換菜單 全部漲價'],
   ...guidePosts.map((k):Task=>[articles[k].headline,k,'',('keywords' in articles[k] ? String(articles[k].keywords) : articles[k].description)]),
   ['有新訂單，平板卻沒響？','operations','help','平板沒聲音 訂單沒聲音 沒有聲音 平板沒響 音量 音效 靜音 通知 訂單提示音 出單機 列印'],
   ['文件已提交，還需要補件嗎？','aml','review','驗證 送件 進度']
 ]}
];
const normalize=(v:string)=>v.normalize('NFKC').toLowerCase().replace(/[\s-]/g,'');
const simplify=(s:string)=>normalize(s)
 .replace(/^(客人說|請問|我想要|我想|我要|要|請|可以|如何|怎麼樣|怎麼|店裡|餐點|商品|今天|幫我|想要|想)+/g,'')
 .replace(/(要怎麼|怎麼|如何|要如何|了|嗎|呢|該|的|怎辦|怎樣|哪裡|在哪|要去哪|要怎樣|要怎|辦$|[?？!！。，])/g,'')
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
 const q=simplify(term);
 if(/^(換手機|換機|收不到驗證碼|沒收到驗證碼|收不到簡訊|舊手機|移除通行金鑰)$/.test(q))
  return [['換手機或收不到驗證碼，怎麼登入？',url('twoStep','help')],['雙步驟驗證與通行金鑰',url('twoStep')]];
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
 if(/^(店休|公休|休假|休息|假日店休)$/.test(q))
  return [['指定日期整天不營業',url('operations','holiday')],['今天提早收店或臨時暫停',url('operations','busy')],['每週固定休息日',url('operations','hours')]];
 if(/^(午休|中午休息|中午店休|午休時間)$/.test(q))
  return [['今天臨時午休，用平板暫停接單',url('operations','busy')],['每天固定午休，設定分段供餐',topicPath('hours')]];
 if(/^(已經|已)?(售完|賣完|賣光|缺貨)$/.test(q))
  return [['用平板立即設為售完或恢復供應',url('operations','availability')],['從後台檢查售完同步、恢復供應與下架',topicPath('stock')]];
 if(/^(改|設定)?(加蛋|加購|加料|加價)(費用|價|金額|加價)?$/.test(q))
  return [['設定加蛋等加購選項的價格與數量',topicPath('options')],['建立加料群組，讓顧客選配料',topicPath('modifiers')]];
 if(/^(改菜單|菜單修改|編輯菜單|菜單編輯)$/.test(q))
  return [['自己修改餐點、價格與分類',url('editing')],['請菜單客服一次修改多個品項',url('menuBatch')]];
}
export default function Guides(){
 const [q,search]=useState('');
 useEffect(()=>{
  let frame=0;
  function reveal(){
   const id=location.hash.slice(1);
   if(!['trouble','daily-guides','menu-lessons'].includes(id))return;
   search('');
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start'}));
  }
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
 const direct=directResults(key);
 const count=direct?.length??(topics.length+matches.reduce((n,g)=>n+g.links.length,0));
 return <>
  <section className="directory-intro">
   <div className="wrap">
    <div><a href={url('home')}>申辦首頁</a><h1>商家操作指南</h1>
     <p>查平板接單、店休、菜單與帳款。輸入想做的事，或從下方選擇圖文教學。</p></div>
    <div role="search"><div className="guide-search"><Search aria-hidden="true" size={22}/>
     <input type="search" aria-label="搜尋操作教學" placeholder="例如「賣完了」或「怎麼改價」" value={q} onChange={e=>filter(e.target.value)}/>
     {q&&<button type="button" aria-label="清除搜尋" onClick={()=>search('')}><X size={20}/></button>}
    </div>
    <div className="guide-popular">常用功能{['改價','新增餐點','賣完','換照片','店休','菜單排序','沒收到錢'].map(tag=><button type="button" key={tag} onClick={()=>filter(tag)}>{tag}</button>)}</div></div>
   </div>
  </section>
  <div className="wrap directory">
   {!key&&<div className="directory-shortcuts">
    <a href={url('editing')}>菜單設定全攻略 <ArrowRight size={18}/></a>
    <a href={url('frontdesk')}>平板開通 <ArrowRight size={18}/></a>
    <a href="#daily-guides" onClick={()=>search('')}>接單與店休 <ArrowRight size={18}/></a>
    <a href="#trouble"  onClick={()=>{search('');requestAnimationFrame(()=>document.getElementById('trouble')?.scrollIntoView())}}>我遇到操作問題 <ArrowRight size={18}/></a>
   </div>}
   <div role="status">{key&&(count?'找到 '+count+' 項相關教學':'找不到這個詞。可以換個關鍵字，或查看全部操作教學。')}</div>
   {key&&<button className="text-link clear-guide" onClick={()=>search('')}>顯示全部教學</button>}
   {key&&!count&&<div className="finder-row"><a href={url('merchantHelp')}>聯絡商家客服 <ArrowRight size={18}/></a></div>}
   {direct?<section className="lesson-finder" aria-label="相關教學">
    {direct.map(([label,href])=><div className="finder-row" key={href}><a href={href}>{label}<ArrowUpRight size={16} aria-hidden="true"/></a></div>)}
   </section>:<>
   {topics.length>0&&<section id="menu-lessons" className="lesson-finder">
    <div className="finder-title"><h2><Utensils size={21}/>菜單單篇教學</h2><span>{topics.length} 篇</span></div>
    <div className="finder-columns">
     {sections.filter(s=>s.ids.length).map(group=><section key={group.title}>
      <h3>{group.title}</h3>
      {group.ids.map(id=><div className="finder-row" key={id}>
       <a href={topicPath(id)}>{topicInfo[id][0]}<ArrowUpRight size={16} aria-hidden="true"/></a>

      </div>)}
     </section>)}
    </div>
   </section>}
   <div className="directory-grid" id="daily-guides">
   {matches.map(g=><section key={g.title} hidden={!g.links.length} id={g.icon===ClipboardList?'trouble':undefined}>
    <h2><g.icon size={24}/>{g.title}</h2>
    {g.links.map(([title,page,hash])=><div className="finder-row" key={title}><a href={url(page,hash)}>{title}<ArrowUpRight size={16} aria-hidden="true"/></a></div>)}
   </section>)}
   </div>
   </>}
  </div>
 </>
}
