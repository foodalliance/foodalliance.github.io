import {useState,useEffect,useRef} from 'react';
import {ArrowRight,Search,X,ArrowUp,Store,MapPin,ClipboardCheck,ChevronDown,ArrowDown} from 'lucide-react';
import {support,articles,columns,columnTopics,liveTopics,image,url,type Article,type Page} from '../../site';

const aliases:Partial<Record<Article,string>>={
 bankMerger:'銀行合併 京城銀行 新光銀行 台新銀行 永豐銀行 改帳 054 103 807 812',
 takeover:'頂讓 重簽 重新簽約 換品牌 改品牌 接手店面 接手餐廳 接手別人的店 轉讓 換老闆 變更負責人 更換負責人 換負責人 換約 對帳 交接 盤店',
 referral:'介紹朋友 推薦朋友 推薦店家 商家推薦 推薦餐廳 推薦人 被推薦人 轉介紹 家人開店 推薦資格 推薦獎勵金 推薦獎金 獎金入帳 推薦登記 連鎖品牌 虛擬廚房',
 newBranch:'分店申請 開分店 新分店 第二間分店 第二家分店 分店申辦 第二家店 第二間店 分店帳號 接單帳號 複製菜單 新增門市 加開分店 申請分店 連鎖品牌 加盟店 直營 展店 沿用菜單',
 applicationTime:'送件了 送件後 審核多久 申請要多久 申請多久 申辦多久 幾天上線 查件 補件 已送件 查進度 申請進度 申辦進度 申請時間',
 breakfast:'早餐店 早午餐 蛋餅 漢堡',lunchRush:'忙不過來 尖峰時段 暫停接單 午餐時間',
 combo:'套餐 組合餐 換飲料 加購 升級',
 signupContact:'我要申請 申辦業務 新店申請 新店申辦 加入外送 外送平台 申請專員 找業務 初次申請 第一次申請 家人開店 雲端廚房 推薦資格 推薦人 推薦新店 搬家 搬店 店面搬遷 遷址 換店面 新店址 另店簽約 連鎖品牌推薦 獎金 推薦獎金 推薦店家 推薦餐廳 1000 1,000 推薦朋友 介紹朋友 轉介紹 業務電話 申辦專線 加入專線 窗口 分店 重新申請 業務LINE 申請電話',
 hotpot:'火鍋 小火鍋 刷刷鍋 涮涮鍋 肉盤 菜盤 肉品 加價 湯底 換肉',
 luwei:'滷味 滷菜 鹵味 分袋 分裝 分碗 兩碗 自選菜單 火鍋料 第一碗 第二碗 辣度',
 teaOptions:"珍奶 珍珠奶茶 冰塊 冷熱 溫度 多層選項 重複選取 布丁 手搖飲 加料 甜度 冰量",
 generalEmail:'寄信 一般客服信箱 '+support.general+' 案件編號 收不到信 回覆 範本 Email',
 storeInfo:'改電話 換電話 修改聯絡電話 改信箱 換信箱 更新聯絡方式',paymentTrace:'沒拿到錢 還沒匯款 沒有入帳 未收到款項 查款項 帳款 款項 查入帳 入帳金額 收款時間 沒收到錢 沒收到款項 沒收到帳款 沒入帳 未入帳 查帳 付款異常 對帳 雙周 雙週 撥款日 入帳日 收帳日 匯款日',
 merchantHelp:support.phone.replaceAll('-','')+' 訂單問題 取消訂單 錯單 退款 商家客服電話 連絡客服 找客服 轉真人 客服電話 真人客服 客服信箱 PIN碼 聯絡客服 聯繫客服 電話打不通 個資 平板故障',
 menuBatch:'改菜單 大量調價 批次修改 菜單客服 甜度 加辣 豆干 客服修改菜單',bankChange:'銀行帳號 換帳號 改帳戶 變更銀行帳戶 更換銀行 改銀行 更換帳戶 帳務客服 換銀行'
};
const normalize=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/沒有收到/g,'沒收到').replace(/[？?！!、，,。-]/g,'').replace(/\s+/g,'');
const picks:Article[]=['signupContact','breakfast','teaOptions'];
const shortcuts=[
 {page:'join',title:'新店申辦',hint:'申請流程與合作費用',Icon:Store},
 {page:'newBranch',title:'新增分店',hint:'分店資料與菜單沿用',Icon:MapPin},
 {page:'applicationTime',title:'申請進度',hint:'送件後的查詢方式',Icon:ClipboardCheck}
] as const;
const guides:{terms:string;page:Page;hash?:string;title:string}[]=[
 {terms:'新店 新店申辦 新店申請 加入UberEats 申請流程 申辦流程 第一次申請 申請資料 加入外送 申請資格 我要申請',page:'join',title:'新店申辦流程與準備資料'},
 {terms:'費用 費率 抽成 抽成多少 合作費用 上架費 月費 佣金',page:'join',hash:'fees',title:'合作費用與優惠怎麼問？'},
 {terms:'店休 休假 休息 放假 公休 臨時店休 特殊營業時間',page:'operations',hash:'holiday',title:'假日營業時間與店休'},
 {terms:'營業時間 改時間 調整時間 修改營業時間 固定營業時間',page:'operations',hash:'hours',title:'設定每週營業時間'},
 {terms:'平板 接單平板 平板登入 登入平板 平板開通',page:'frontdesk',title:'接單平板登入與開通'},
 {terms:'後台 後台登入 登入後台',page:'backend',title:'商家後台登入與帳號管理'},
 {terms:'登入問題 忘記密碼 忘記密碼了 忘記後台密碼 收不到驗證碼',page:'backend',hash:'help',title:'忘記後台密碼或收不到驗證碼'},
 {terms:'菜單 編輯菜單 修改菜單 改菜單 菜單設定 改價 修改價格 新增餐點',page:'editing',title:'菜單設定全攻略'},
 {terms:'照片 拍照 餐點照 餐點照片 拍攝 封面照',page:'photos',title:'餐點照片與拍攝準備'},
 {terms:'新店收款銀行 設定銀行 存摺 收款銀行設定',page:'bankSetup',title:'新店設定收款銀行'},
 {terms:'洗錢防制 補件 驗證文件 身分證',page:'aml',title:'洗錢防制文件準備'},
 {terms:'發票 發票資訊 抬頭',page:'invoiceSetup',title:'填寫發票資訊'},
 {terms:'售完 賣完 補貨 暫時售完 缺貨',page:'operations',hash:'availability',title:'餐點售完或補貨，怎麼改？'}
];
// Dates belong to the article, not to its position in the directory.
const recent=columns.filter(k=>!picks.includes(k)).filter((k,i,list)=>
 list.findIndex(other=>articles[other].published===articles[k].published)===i
).slice(0,4);
const priority:Article[]=['signupContact','newBranch','applicationTime','merchantHelp','paymentTrace','bankChange'];
function order(k:Article){
 const i=priority.indexOf(k);
 return i<0?priority.length:i;
}
// Publish rankings only after receiving a measured, dated list of article views.
function ranking(data?:{period:string;views:Partial<Record<Article,number>>}){
 if(!data)return null;
 const top=columns.filter(k=>(data.views[k]??0)>0).sort((a,b)=>data.views[b]!-data.views[a]!).slice(0,5);
 return top.length>1?<section id="popular"><h2>最多人觀看 · {data.period}</h2>
 {top.map((k,i)=><a className="post-row" key={k} href={url(k)}><b>{i+1}</b>{articles[k].headline}<ArrowRight size={18}/></a>)}</section>:null
}
export default function Blog(){
 const [query,setQuery]=useState('');
 const topics=useRef<HTMLDetailsElement>(null);
 const input=useRef<HTMLInputElement>(null);
 // Keep the directory state in this history entry only. Article links stay canonical.
 useEffect(()=>{
  let frame=0;
  function restore(){
   if(topics.current)topics.current.open=false;
   const saved=history.state?.journal;
   setQuery(saved?.query||'');
   cancelAnimationFrame(frame);
   if(saved)frame=requestAnimationFrame(()=>window.scrollTo({top:saved.y,behavior:'instant'}));
   else if(location.hash)frame=requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'}));
  }
  if(history.state?.journal)restore();
  window.addEventListener('popstate',restore);
  function dismiss(e:Event){
   const menu=topics.current;
   if(menu?.open&&!menu.contains(e.target as Node))menu.open=false;
  }
  document.addEventListener('pointerdown',dismiss);
  document.addEventListener('focusin',dismiss);
  return ()=>{
   cancelAnimationFrame(frame);window.removeEventListener('popstate',restore);
   document.removeEventListener('pointerdown',dismiss);document.removeEventListener('focusin',dismiss);
  };
 },[]);
 function remember(value:string){
  history.replaceState({...history.state,journal:{query:value,y:window.scrollY}},'',location.href);
 }
 function search(value:string){
  if(topics.current)topics.current.open=false;
  if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);
  setQuery(value);
  remember(value);
 }
 const words=query.trim().split(/\s+/).map(normalize).filter(Boolean);
 const related=words.length?guides.filter(g=>words.every(w=>
  normalize(g.title).includes(w)||g.terms.split(' ').some(term=>normalize(term).includes(w))
 )):[];
 // Prefer a direct match in the article title over a passing mention in the summary.
 const inTitle=(k:Article)=>words.every(w=>normalize(articles[k].headline+' '+articles[k].label).includes(w));
 const results=!words.length?[]:columns.filter(k=>{
  if(k==='signupContact'&&/推薦|介紹|獎金|家人|廚房|1000/.test(words.join(''))&&matches('referral'))return false;
  return matches(k);
 }).sort((a,b)=>Number(inTitle(b))-Number(inTitle(a)));
 function matches(k:Article){
  const a=articles[k];
  const text=[a.headline,a.description,a.category,a.title,aliases[k]||''].map(normalize).join(' ');
  return words.every(w=>text.includes(w));
 }
 const intent=/搬|遷|換店面|新店址|另店簽約/.test(query)?'relocation':'';
 const row=(k:Article,dated=false)=>{
  const section=k==='signupContact'?intent:k==='merchantHelp'&&/退款|訂單|錯單/.test(query)?'existing':'';
  const title=section==='relocation'?'店面搬家，可以用新店點簽約嗎？':articles[k].headline;
  return <a key={k} href={section?url(k,section):url(k)} className="post-row">
  {dated&&<time dateTime={articles[k].published}>{articles[k].published.replaceAll('-','.')}</time>}
  <span>{title}{!dated&&!section&&k==='newBranch'&&<small>分店申請表、菜單沿用與開幕時程</small>}{!dated&&!section&&k==='signupContact'&&<small>專員 LINE、店面搬遷與重新合作</small>}</span><ArrowRight aria-hidden="true" size={18}/>
 </a>};
 return <div className="wrap journal" id="directory" onClickCapture={e=>{
  if((e.target as Element).closest('a'))remember(query);
 }}>
  <div className="crumb"><a href={url('home')}>申辦首頁</a> ／ 商家專欄</div>
  <div className="journal-top">
   <h1>餐飲商家專欄</h1>
   <div className="journal-tools">
    <div className="journal-search" role="search"><Search size={20} aria-hidden="true"/>
     <input type="search" ref={input} aria-label="搜尋專欄與教學" placeholder="搜尋分店、菜單、帳款" maxLength={80} value={query}
      onKeyDown={e=>{if(!e.nativeEvent.isComposing&&e.key==='Escape')search('')}} onChange={e=>search(e.target.value)}/>
     {query&&<button aria-label="清除搜尋" onClick={()=>{search('');input.current?.focus()}}><X size={20}/></button>}
    </div>
    <details ref={topics} className="journal-filter" onKeyDown={e=>{if(e.key==='Escape'){e.currentTarget.open=false;e.currentTarget.querySelector('summary')?.focus()}}}>
     <summary>分類<ChevronDown aria-hidden="true" size={17}/></summary>
     <nav className="topics" aria-label="專欄分類" onClick={e=>{
      const link=(e.target as Element).closest('a');
      if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      if(topics.current)topics.current.open=false;
      if(query)setQuery('');
     }}>
      <a href="#catalog">全部 {columns.length} 篇</a>
      {liveTopics.map(t=><a key={t} href={'#'+t}>{columnTopics[t]}</a>)}
     </nav>
    </details>
   </div>
  </div>
  {words.length?<section className="matches">
   <div className="journal-heading"><h2 role="status">{results.length+related.length?'找到 '+(results.length+related.length)+' 筆結果':'找不到相關內容'}</h2><button className="text-link" onClick={()=>{search('');input.current?.focus()}}>顯示全部</button></div>
   {related.map(g=><a key={g.page+(g.hash||'')} className="post-row journal-guide" href={url(g.page,g.hash)}><span><small>{g.page==='join'?'申辦指南':'操作教學'}</small>{g.title}</span><ArrowRight aria-hidden="true" size={18}/></a>)}
   {results.map(k=>row(k))}
   {!results.length&&!related.length&&<div className="journal-empty">
    <p>試試「分店」、「改菜單」或「查帳」，也可以直接前往下列頁面。</p>
    <a className="post-row" href={url('signupContact')}>新店或分店找申辦專員<ArrowRight size={18}/></a>
    <a className="post-row" href={url('guides')}>商家操作教學<ArrowRight size={18}/></a>
    <a className="post-row" href={url('merchantHelp','existing')}>聯絡商家客服<ArrowRight size={18}/></a>
    <a className="post-row" href={url('faq')}>常見問題<ArrowRight size={18}/></a>
   </div>}
  </section>:<>
   <div className="journal-open" role="navigation" aria-label="新店與分店申辦">
    {shortcuts.map(({page,title,hint,Icon})=><a key={page} href={url(page)}><Icon size={25} aria-hidden="true"/><span>{title}<small>{hint}</small></span></a>)}
   </div>
   <div className="journal-help" role="navigation" aria-label="已上線店家">
    <span>已上線？</span><a href={url('guides')}>操作教學</a><a href={url('paymentTrace')}>查入帳款項</a><a href={url('merchantHelp','existing')}>商家客服</a>
   </div>
   <section id="featured"><div className="journal-heading"><h2>精選文章</h2><a href="#latest">近期選讀</a><a href="#catalog">全部 {columns.length} 篇<ArrowDown aria-hidden="true" size={16}/></a></div>
    <div className="picks">{picks.map(k=>{
     const a=articles[k];
     return <a href={url(k)} key={k}><img src={image(k==='teaOptions'?'merchant-home/drinks.webp':a.cover)} alt="" width={k==='teaOptions'?1280:a.width} height={k==='teaOptions'?1023:a.height}/><div><span>{a.category}</span><h3>{a.headline}</h3></div></a>
    })}</div>
   </section>
   <section id="latest"><h2>近期選讀</h2>{recent.map(k=>row(k,true))}</section>
   {ranking()}
   <div id="catalog"><h2>文章目錄</h2><span>{liveTopics.length} 個主題 · {columns.length} 篇文章</span></div>
   {liveTopics.map(topic=>{
    const items=columns.filter(k=>articles[k].topic===topic).sort((a,b)=>order(a)-order(b));
    return <section id={topic} className="journal-group" key={topic}>
     <div className="journal-heading"><h3>{columnTopics[topic]} <small>{items.length} 篇</small></h3>
      <a href="#directory">回頂端 <ArrowUp size={16} aria-hidden="true"/></a></div>
     <div>{items.map(k=>row(k))}</div>
    </section>
   })}
  </>}
 </div>
}
