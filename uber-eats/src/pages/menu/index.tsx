import {useState} from 'react';
import type {ActionProps} from '../../shared/types';
import {LineLink} from '../../shared/contact';
import {ArrowRight,ArrowDown,Clock3,Copy,ChevronRight,Store} from 'lucide-react';
import {pages,url,image} from '../../site';

const examples=[
 {file:'dishes/egg-sandwich.webp',alt:'起司蛋三明治',title:'早餐店｜單點搭套餐',copy:'三明治可以單點，也能搭紅茶。客人想換奶茶，只要補飲料的價差。',link:'看早餐店怎麼配',href:url('breakfast')},
 {file:'merchant-home/tea.webp',alt:'多款手搖飲料',title:'飲料店｜加料與甜度',copy:'奶茶加珍珠多收 10 元，半糖、少冰不加價。把加料和甜度分開選。',link:'看飲料選項範例',href:url('teaOptions')},
 {file:'merchant-home/fried.webp',alt:'炸雞排飯與配菜',title:'便當店｜單品售完',copy:'炸雞排賣完了？先把用到炸雞排的單點和套餐設為售完，其他餐點繼續賣。',link:'看售完與恢復供應',href:url('operations','availability')}
];
const messages=[
 ['新店申辦','您好，我想申請加入 Uber Eats。店名是【店名】，地點在【縣市、區】，想先了解合作費用和菜單怎麼準備。'],
 ['新增分店','您好，我想申請新增分店。原店是【原店名】，新分店是【分店名】，地點在【縣市、區】。想確認能否沿用原店菜單和餐點照片。']
];
function MenuMessage(){
 const [selected,select]=useState(0);
 const [status,report]=useState('');
 const text=messages[selected][1];
 async function copy(){
  try{await navigator.clipboard.writeText(text);report('已複製，貼到 LINE 後再填入店家資料。')}
  catch{report('請選取上方文字，手動複製到 LINE。')}
 }
 return <section className="wrap plan-message" id="assist">
  <div><h2>菜單還沒定案，也能先問</h2>
   <p>先告訴專員店名和營業地區。已經有菜單的話，拍清楚品名和價格，再補充哪些餐點只在特定時段供應。</p>
   <a className="text-link" href={url('newBranch')}>分店能沿用原店菜單嗎？</a>
  </div>
  <div className="plan-sample">
   <h3>第一則 LINE 怎麼寫？</h3>
   <div className="plan-options" role="group" aria-label="申辦情境">{messages.map(([label],i)=>
    <button key={label} type="button" aria-pressed={selected===i} onClick={()=>{select(i);report('')}}>{label}</button>
   )}</div>
   <p aria-live="polite">{text}</p>
   <div className="plan-send"><button type="button" onClick={copy}><Copy size={17} aria-hidden="true"/>複製範例</button><LineLink intent="signup" inline>加 LINE 找申辦專員 ↗</LineLink></div>
   <span role="status">{status}</span>
  </div>
 </section>
}

export default function MenuPage(actions:ActionProps){
 return <div className="menu-plan">
  <section className="wrap plan-intro">
   <div className="plan-copy">
    <div className="plan-label"><Store size={20} aria-hidden="true"/>新店・分店申辦</div>
    <h1>菜單自己掌握<br/><span>價格靈活調整</span></h1>
    <p>申辦新店或分店時，把店內菜單交給承辦專員，由專員協助建檔。<strong>上線後，就能在商家後台調整售價、推出新品或設計套餐。</strong></p>
   </div>
   <figure><img src={image(pages.menu.cover)} width="1280" height="1023" fetchPriority="high" alt="炸豬排搭配白飯、味噌湯與小菜"/>
    <figcaption>豬排套餐 <small>調價範例</small><s>$150</s><ArrowRight size={17} aria-label="調整為"/><strong>$160</strong></figcaption>
   </figure>
   <div ref={actions.actionBar} className="plan-actions">
    <LineLink intent="signup">加 LINE 詢問新店或分店申辦</LineLink>
    <div><a href="#assist">看 LINE 詢問範例</a><a href="#menu">已上線，想改菜單<ArrowDown size={15} aria-hidden="true"/></a></div>
   </div>
  </section>
  <section className="plan-examples" id="examples"><div className="wrap">
   <h2>套餐、加料、售完怎麼設？</h2>
   <div className="plan-scenes">{examples.map(item=><a key={item.file} href={item.href}>
    <img src={image(item.file)} alt={item.alt} loading="lazy" width="360" height="240"/>
    <div><h3>{item.title}</h3><p>{item.copy}</p><span>{item.link}<ArrowRight size={17} aria-hidden="true"/></span></div>
   </a>)}</div>
   <div className="plan-hours"><div><h3><Clock3 size={21} aria-hidden="true"/>午休兩小時，分段接單</h3>
    <p>固定午休請分段設定。臨時忙不過來才用「<a className="text-link" href={url('operations','busy')}>暫停接單</a>」，營業中暫停會影響上線率。</p></div>
    <div className="plan-times"><span>午餐<b>11:00–14:00</b></span><span>晚餐<b>16:00–20:00</b></span></div>
   </div>
  </div></section>
  <MenuMessage/>
  <section className="wrap plan-live" id="menu">
   <div><h2>已經上線，想改菜單？</h2>
    <p>平台售價依合作條件設定。若總部或 POS 會同步菜單，請先確認修改權限，避免調整後又被覆蓋。</p>
    <a className="text-link" href={url('editing')}>菜單設定全攻略 →</a>
   </div>
   <div className="plan-steps">{[
    ['修改售價',url('editing','prices')],['設定加購規則',url('editing','rules')],
    ['更換照片',url('editing','photos')],['調整供應時段',url('editing','hours')],
    ['售完與恢復',url('operations','availability')],['請客服改菜單',url('menuBatch')]
   ].map(([label,href])=><a key={label} href={href}>{label}<ChevronRight aria-hidden="true" size={18}/></a>)}</div>
  </section>
 </div>
}
