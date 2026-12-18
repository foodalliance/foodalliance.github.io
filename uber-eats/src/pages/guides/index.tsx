import {useEffect,useState} from 'react';
import {ArrowRight,ArrowUpRight,CalendarDays,ClipboardList,Monitor,Search,Tablet,Utensils,X} from 'lucide-react';
import {support,articles,guidePosts,url,type Page} from '../../site';

type Task=[title:string,page:Page,hash:string,keywords:string];
const groups:{title:string;icon:typeof Tablet;links:Task[]}[]=[
 {title:'平板開通與接單',icon:Tablet,links:[
  ['連接 Wi-Fi、登入接單平板','frontdesk','wifi','網路 wifi 開機 接單前台 帳號'],
  ['聯絡客服開通，接第一筆訂單','frontdesk','activate','電話 打電話 開店 啟用 上線'],
  ['看今天的訂單紀錄','operations','history','營業額 訂單記錄 歷史 訂單查詢'],
  ['開啟忙碌模式或暫停接單','operations','busy','備餐時間 暫停營業 臨時 暫停訂單']
 ]},
 {title:'營業時間與店休',icon:CalendarDays,links:[
  ['修改每週固定營業時間','operations','hours','星期 營業時段 開店'],
  ['設定或取消指定日期的店休','operations','holiday','公休 休假 放假 假日營業時間 全日未營業 重新開店'],
  ['調整早午餐及單品供應時段','editing','hours','菜單時間 營業時間 午餐 晚餐'],
  ['餐點售完與恢復供應','operations','availability','缺貨 已售完 供應中 補貨 下架']
 ]},
 {title:'後台登入與帳號管理',icon:Monitor,links:[
  ['第一次登入 Uber Eats Manager','backend','login','後台 歡迎信 帳密 商家登入'],
  ['忘記接單平板密碼','backend','users','前台 重設密碼 登入 帳號'],
  ['檢查門市與使用者權限','backend','help','找不到分店 登入 驗證碼 信箱'],
  ['收款帳戶與發票設定','aml','invoice','帳款 入帳 文件 上傳 銀行 帳號 洗錢防制']
 ]},
 {title:'菜單與餐點照片',icon:Utensils,links:[
  ['新增餐點與調整排列順序','editing','items','商品 分類 品項 菜單編輯 排序'],
  ['修改售價與加購金額','editing','prices','改價 調整價格 定價 金額'],
  ['上傳或更換餐點照片','editing','photos','換圖 圖片 送審'],
  ['設定甜度、冰量與加料選項','editing','drinks','飲料 加購 套餐 必選 選填']
 ]},
 {title:'操作問題排解',icon:ClipboardList,links:[
   ['商家客服專線、線上客服與信箱','merchantHelp','',support.phone.replaceAll('-','')+' 0080 找客服 聯繫客服 訂單客服 PIN 碼 電話 手機打不通 客服電話 Email 個資'],
   ['沒收到款項，怎麼查帳？','paymentTrace','','沒收到錢 沒入帳 未入帳 收不到款項 撥款 退匯 對帳 查帳'],
   ['更換收款銀行帳戶','bankChange','','換銀行 帳務 收款帳戶'],
   ['大量調價與修改菜單','menuBatch','','整批 菜單客服 菜單修改'],
   ...guidePosts.map((k):Task=>[articles[k].headline,k,'',('keywords' in articles[k] ? String(articles[k].keywords) : articles[k].description)]),
   ['營業中，客人卻沒有餐點可點？','editing','help','無法訂購 沒有菜單 不能下單 時間'],
   ['有新訂單，平板卻沒響？','operations','help','音量 音效 靜音 通知 訂單提示音 出單機 列印'],
   ['文件已提交，還需要補件嗎？','aml','review','驗證 送件 進度']
 ]}
];
const normalize=(v:string)=>v.normalize('NFKC').toLowerCase().replace(/[\s-]/g,'');
export default function Guides(){
 const [q,search]=useState('');
 useEffect(()=>{
  const clear=()=>{if(location.hash==='#trouble')search('')};
  window.addEventListener('hashchange',clear);
  return ()=>window.removeEventListener('hashchange',clear);
 },[]);
 const key=normalize(q);
 const matches=groups.map(group=>({...group,links:group.links.filter(([title,, ,keywords])=>normalize(title+keywords).includes(key)||normalize(group.title)===key)}));
 const count=matches.reduce((n,g)=>n+g.links.length,0);
 return <>
  <section className="directory-intro">
   <div className="wrap">
    <div><a href={url('home')}>申辦首頁</a><h1>商家操作指南</h1>
     <p>從平板開通到修改菜單，找到店裡今天要做的事。</p></div>
    <div role="search"><div className="guide-search"><Search aria-hidden="true" size={22}/>
     <input type="search" aria-label="搜尋操作教學" placeholder="搜尋店休、售完、改價…" value={q} onChange={e=>search(e.target.value)}/>
     {q&&<button type="button" aria-label="清除搜尋" onClick={()=>search('')}><X size={20}/></button>}
    </div>
    <div className="guide-popular">常用功能{['開通','店休','菜單排序'].map(tag=><button type="button" key={tag} onClick={()=>search(tag)}>{tag}</button>)}</div></div>
   </div>
  </section>
  <div className="wrap directory">
   <div className="directory-shortcuts">
    <a href={url('frontdesk')}>第一次開店，從這裡開始 <ArrowRight size={18}/></a>
    <a href="#trouble" onClick={()=>{search('');requestAnimationFrame(()=>document.getElementById('trouble')?.scrollIntoView())}}>我遇到操作問題 <ArrowRight size={18}/></a>
   </div>
   <div role="status">{key&&(count?'找到 '+count+' 項操作教學':'找不到這個詞。可以換個關鍵字，或查看全部操作教學。')}</div>
   {key&&<button className="text-link clear-guide" onClick={()=>search('')}>顯示全部教學</button>}
   <div className="directory-grid">
   {matches.map(g=><section key={g.title} hidden={!g.links.length} id={g.icon===ClipboardList?'trouble':undefined}>
    <h2><g.icon size={24}/>{g.title}</h2>
    {g.links.map(([title,page,hash])=><a key={title} href={url(page,hash)}>{title}<ArrowUpRight size={18} aria-hidden="true"/></a>)}
   </section>)}
   </div>
  </div>
 </>
}
