import {useState,useEffect,useRef} from 'react';
import {ArrowRight,Search,X,ArrowUp} from 'lucide-react';
import {support,articles,columns,columnTopics,liveTopics,image,url,type Article} from '../../site';

const aliases:Partial<Record<Article,string>>={
 bankMerger:'銀行合併 京城銀行 新光銀行 台新銀行 永豐銀行 改帳 054 103 807 812',
 takeover:'頂讓 重簽 重新簽約 換品牌 改品牌 接手店面 接手餐廳 接手別人的店 轉讓 換老闆 變更負責人 更換負責人 換負責人 換約 對帳 交接 盤店',
 referral:'介紹朋友 推薦朋友 推薦店家 商家推薦 推薦餐廳 推薦人 被推薦人 轉介紹 家人開店 推薦資格 推薦獎勵金 推薦獎金 獎金入帳 推薦登記 連鎖品牌 虛擬廚房',
 newBranch:'分店申辦 第二家店 第二間店 分店帳號 接單帳號 複製菜單 新增門市 加開分店 申請分店 連鎖品牌 加盟店 直營 展店 沿用菜單',
 applicationTime:'申請多久 申辦多久 幾天上線 查件 補件 已送件 查進度 申請進度 申辦進度 申請時間',
 breakfast:'早餐店 早午餐 蛋餅 漢堡',lunchRush:'忙不過來 尖峰時段 暫停接單 午餐時間',
 combo:'套餐 組合餐 換飲料 加購 升級',
 signupContact:'家人開店 雲端廚房 推薦資格 推薦人 推薦新店 搬家 搬店 店面搬遷 遷址 換店面 新店址 另店簽約 連鎖品牌推薦 獎金 推薦獎金 推薦店家 推薦餐廳 1000 1,000 推薦朋友 介紹朋友 轉介紹 業務電話 申辦專線 加入專線 窗口 分店 重新申請 業務LINE 申請電話',
 hotpot:'火鍋 小火鍋 刷刷鍋 涮涮鍋 肉盤 菜盤 肉品 加價 湯底 換肉',
 luwei:'滷味 滷菜 鹵味 分袋 分裝 分碗 兩碗 自選菜單 火鍋料 第一碗 第二碗 辣度',
 teaOptions:"珍奶 珍珠奶茶 冰塊 冷熱 溫度 多層選項 重複選取 布丁 手搖飲 加料 甜度 冰量",
 generalEmail:'寄信 一般客服信箱 '+support.general+' 案件編號 收不到信 回覆 範本 Email',
 storeInfo:'改電話 換電話 修改聯絡電話 改信箱 換信箱 更新聯絡方式',paymentTrace:'沒收到錢 沒收到款項 沒收到帳款 沒入帳 未入帳 查帳 付款異常 對帳 雙周 雙週 撥款日 入帳日 收帳日 匯款日',
 merchantHelp:support.phone.replaceAll('-','')+' 客服電話 真人客服 客服信箱 PIN碼 聯絡客服 聯繫客服 電話打不通 個資 平板故障',
 menuBatch:'改菜單 大量調價 批次修改 菜單客服 甜度 加辣 豆干 客服修改菜單',bankChange:'銀行帳號 改銀行 更換帳戶 帳務客服 換銀行'
};
const normalize=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/沒有收到/g,'沒收到').replace(/[？?！!、，,。-]/g,'').replace(/\s+/g,'');
const picks:Article[]=['applicationTime','breakfast','paymentTrace'];
// The columns list is newest first. Prefer titles not already featured.
const dates=[...new Set(columns.map(k=>articles[k].published))];
const recent=dates.slice(0,4).map(date=>{
 const day=columns.filter(k=>articles[k].published===date);
 return day.find(k=>!picks.includes(k))??day[0];
});
// Publish rankings only after receiving a measured, dated list of article views.
function ranking(data?:{period:string;views:Partial<Record<Article,number>>}){
 if(!data)return null;
 const top=columns.filter(k=>(data.views[k]??0)>0).sort((a,b)=>data.views[b]!-data.views[a]!).slice(0,5);
 return top.length>1?<section id="popular"><h2>最多人觀看 · {data.period}</h2>
 {top.map((k,i)=><a className="post-row" key={k} href={url(k)}><b>{i+1}</b>{articles[k].headline}<ArrowRight size={18}/></a>)}</section>:null
}
export default function Blog(){
 const [query,setQuery]=useState('');
 const input=useRef<HTMLInputElement>(null);
 // Keep the directory state in this history entry only. Article links stay canonical.
 useEffect(()=>{
  let frame=0;
  function restore(){
   const saved=history.state?.journal;
   setQuery(saved?.query||'');
   cancelAnimationFrame(frame);
   if(saved)frame=requestAnimationFrame(()=>window.scrollTo({top:saved.y,behavior:'instant'}));
  }
  restore();
  window.addEventListener('popstate',restore);
  return ()=>{cancelAnimationFrame(frame);window.removeEventListener('popstate',restore)};
 },[]);
 function remember(value:string){
  history.replaceState({...history.state,journal:{query:value,y:window.scrollY}},'',location.href);
 }
 function search(value:string){
  if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);
  setQuery(value);
  remember(value);
 }
 const words=query.trim().split(/\s+/).map(normalize).filter(Boolean);
 const results=columns.filter(k=>{
  if(k==='signupContact'&&/推薦|介紹|獎金|家人|廚房|1000/.test(words.join(''))&&matches('referral'))return false;
  return matches(k);
 });
 function matches(k:Article){
  const a=articles[k];
  const text=normalize([a.headline,a.description,a.category,a.title,aliases[k]].join(' '));
  return words.every(w=>text.includes(w));
 }
 const intent=/搬|遷|換店面|新店址|另店簽約/.test(query)?'relocation':'';
 const row=(k:Article,dated=false)=>{
  const section=k==='signupContact'?intent:'';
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
   <div><h1>餐飲商家專欄</h1><p>從申辦開店、設計菜單到核對帳款，依照店裡遇到的問題找文章。</p></div>
   <div className="journal-search"><Search size={20} aria-hidden="true"/>
    <input type="search" ref={input} aria-label="搜尋專欄" placeholder="搜尋申請進度、套餐、沒收到錢…" maxLength={80} value={query} onChange={e=>search(e.target.value)}/>
    {query&&<button aria-label="清除搜尋" onClick={()=>{search('');input.current?.focus()}}><X size={20}/></button>}
   </div>
  </div>
  {words.length?<section className="matches">
   <div className="journal-heading"><h2 role="status">找到 {results.length} 篇文章</h2><button className="text-link" onClick={()=>search('')}>顯示全部文章</button></div>
   {results.map(k=>row(k))}
   {!results.length&&<p>試試「申辦」「付款異常」等關鍵字。要找平板或後台的操作步驟，請看<a className="text-link" href={url('guides')}>操作教學</a>，也可以查看<a className="text-link" href={url('faq')}>常見問題</a>。</p>}
  </section>:<>
   <nav className="topics" aria-label="專欄分類"><a href="#catalog">全部 {columns.length} 篇</a>
    {liveTopics.map(t=><a key={t} href={'#'+t}>{columnTopics[t]}</a>)}
   </nav>
   <section id="featured"><div className="journal-heading"><h2>精選文章</h2><a className="text-link" href="#latest">近期選讀</a></div>
    <div className="picks">{picks.map(k=>{
     const a=articles[k];
     return <a href={url(k)} key={k}><img src={image(a.cover)} alt="" width={a.width} height={a.height}/><div><span>{a.category}</span><h3>{a.headline}</h3></div></a>
    })}</div>
   </section>
   <section id="latest"><h2>近期選讀</h2>{recent.map(k=>row(k,true))}</section>
   {ranking()}
   <div id="catalog"><h2>文章目錄</h2><span>{liveTopics.length} 個主題 · {columns.length} 篇文章</span></div>
   {liveTopics.map(topic=>{
    const items=columns.filter(k=>articles[k].topic===topic);
    return <section id={topic} className="journal-group" key={topic}>
     <div className="journal-heading"><h3>{columnTopics[topic]} <small>{items.length} 篇</small></h3>
      <a href="#directory">回頂端 <ArrowUp size={16} aria-hidden="true"/></a></div>
     <div>{items.map(k=>row(k))}</div>
    </section>
   })}
  </>}
 </div>
}
