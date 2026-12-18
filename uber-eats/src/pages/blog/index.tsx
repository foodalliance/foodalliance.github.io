import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {support,articles,columns,columnTopics,liveTopics,image,url,type Article} from '../../site';

const aliases:Partial<Record<Article,string>>={
 signupContact:'業務電話 申辦專線 加入專線 窗口 分店 重新申請 業務LINE 申請電話',
 hotpot:'火鍋 小火鍋 刷刷鍋 涮涮鍋 肉盤 菜盤 肉品 加價 湯底 換肉',
 luwei:'滷味 滷菜 鹵味 分袋 分裝 分碗 兩碗 自選菜單 火鍋料 第一碗 第二碗 辣度',
 teaOptions:"珍奶 珍珠奶茶 冰塊 冷熱 溫度 多層選項 重複選取 布丁 手搖飲 加料 甜度 冰量", 
 generalEmail:'寄信 一般客服信箱 '+support.general+' 案件編號 收不到信 回覆 範本 Email',
 storeInfo:'改電話 變更個資 修改聯絡人 換負責人 頂讓',paymentTrace:'沒收到錢 未入帳 查帳 退匯 對帳',
 merchantHelp:support.phone.replaceAll('-','')+' 客服電話 真人客服 客服信箱 PIN碼 聯絡客服 聯繫客服 電話打不通 個資 更換負責人 平板故障',
 menuBatch:'改菜單 大量調價 批次修改 菜單客服 甜度 加辣 豆干 客服修改菜單',bankChange:'銀行帳號 改銀行 更換帳戶 帳務客服 換銀行'
};
const normalize=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/[\s-]/g,'');
const picks:Article[]=['merchantHelp','breakfast','applicationTime'];
// Publish rankings only after receiving a measured, dated list of article views.
function ranking(data?:{period:string;views:Partial<Record<Article,number>>}){
 if(!data)return null;
 const top=columns.filter(k=>(data.views[k]??0)>0).sort((a,b)=>data.views[b]!-data.views[a]!).slice(0,5);
 return top.length>1?<section id="popular"><h2>最多人觀看 · {data.period}</h2>
 {top.map((k,i)=><a className="post-row" key={k} href={url(k)}><b>{i+1}</b>{articles[k].headline}<ArrowRight size={18}/></a>)}</section>:null
}
export default function Blog(){
 const [query,setQuery]=useState('');
 const results=columns.filter(k=>normalize([articles[k].headline,articles[k].description,articles[k].category,articles[k].title,aliases[k]].join(' ')).includes(normalize(query)));
 const row=(k:Article)=><a key={k} href={url(k)} className="post-row"><time dateTime={articles[k].published}>{articles[k].published.slice(5).replace('-','/')}</time>{articles[k].headline}<ArrowRight size={18}/></a>;
 return <div className="wrap journal">
  <div className="crumb"><a href={url('home')}>申辦首頁</a> ／ 商家專欄</div>
  <div className="journal-top">
   <div><h1>餐飲商家專欄</h1><p>從開店申辦到日常接單，找店裡用得到的做法。</p></div>
   <input type="search" aria-label="搜尋專欄" placeholder="搜尋客服、換銀行、早餐店…" value={query} onChange={e=>setQuery(e.target.value)}/>
  </div>
  <div role="navigation" className="topics" aria-label="專欄分類"><a href="#featured">精選文章</a><a href="#latest">最新文章</a>{liveTopics.map(t=><a key={t} href={'#'+t}>{columnTopics[t]}</a>)}</div>
  {query.trim()&&<section className="matches"><h2 role="status">找到 {results.length} 篇文章</h2>{results.map(row)}{!results.length&&<p>換個短一點的關鍵字，或試試<a className="text-link" href={url('faq')}>常見問題</a>。</p>}<button className="text-link" onClick={()=>setQuery('')}>清除搜尋</button></section>}
  <section id="featured"><h2>精選文章</h2><div className="picks">{picks.map(k=>{
   const a=articles[k];
   return <a href={url(k)} key={k}><img src={image(a.cover)} alt="" width={a.width} height={a.height}/><div><span>{a.category}</span><h3>{a.headline}</h3></div></a>
  })}</div></section>
  <section id="latest"><h2>最新文章</h2>{columns.slice(0,5).map(row)}</section>
  {ranking()}
  {liveTopics.map(topic=><section id={topic} key={topic}>
   <h2>{columnTopics[topic]}</h2>
   {columns.filter(k=>articles[k].topic===topic).map(k=>{
    const a=articles[k];
    return <a className="story" href={url(k)} key={k}>
     <img loading="lazy" src={image(a.cover)} width={a.width} height={a.height} alt=""/>
     <div><time dateTime={a.published}>{a.published.replaceAll('-','.')}</time>
      <h3>{a.headline}</h3><p>{a.description}</p>
      <span>閱讀全文 <ArrowRight size={19}/></span></div>
    </a>
   })}
  </section>)}
 </div>
}
