import {image, url} from '../site';
'use client';
import { useState } from 'react';
import { ArrowRight, ChevronDown, Sun, Moon, BookOpen, SlidersHorizontal, ImageIcon, CalendarClock, ListChecks, Tags, ZoomIn } from 'lucide-react';
import { LineLink } from './contact';
import { PhotoViewer, type GuidePhoto } from './guide-viewer';
const topics=[
 {title:'價格',label:'靈活調整餐點售價',file:'price',icon:Tags,
  description:'在圖中 ②「價格及販售方式」輸入新售價，再按「儲存」。'},
 {title:'概覽',label:'找到要修改的餐點',file:'overview',icon:ListChecks,
  description:'選「價目表」裡的「概覽」。點餐點名稱編輯，或在類別下方新增餐點。'},
 {title:'圖文',label:'更新餐點照片和說明',file:'dish',icon:ImageIcon,
  description:'在「餐點」裡選擇品項，更新照片或修改餐點說明。新的照片通過審核後，就會顯示在菜單上。'},
 {title:'時段',label:'分開設定早午餐時段',file:'hours',icon:CalendarClock,
  description:'到「菜單」選擇供應日期和時間。早餐賣到 11 點，午餐再換一份菜單，顧客就能依時段點餐。'},
 {title:'客製',label:'讓客人自己選甜度、冰量',file:'custom',icon:SlidersHorizontal,
  description:'在「自訂項目」建立甜度、冰量或加料選項，套用到對應的餐點，再設定可選幾項。'}
];
const photos:GuidePhoto[]=topics.map(t=>({...t,src:image('menu/'+t.file+'.png'),credit:'Uber Eats 台灣官方教學截圖'}));
export function MenuGuide(){
 const [selected,pick]=useState(0);
 const [viewer,show]=useState(false);
 const current=topics[selected];
 return <>
  <section id="menu" className="menu-guide" aria-labelledby="guide-title">
    <div className="wrap guide-grid">
     <div className="guide-title">
      <span className="eyebrow"><BookOpen size={22}/>商家後台</span>
      <h2 id="guide-title">找出要改的欄位</h2>
      <p>登入 Uber Eats Manager，打開「價目表」選擇餐點。點下方圖片可放大。</p>
     </div>
     <div className="walk-options" role="group" aria-label="商家後台功能教學">
       {topics.map((t,i)=><button key={t.file} className="walk-option" aria-pressed={i===selected} onClick={()=>pick(i)}>
         <t.icon size={20}/><span className="full-topic">{t.label}</span><span className="mini-topic">{t.title}</span>
       </button>)}
     </div>
     <div className="guide-board">
      <div className="guide-text" aria-live="polite"><strong>{current.label}</strong><p>{current.description}</p></div>
      <figure className="walk-figure">
        <button type="button" className="walk-image" aria-label={'放大官方截圖，'+current.label} aria-haspopup="dialog" onClick={()=>show(true)}>
          <img key={current.file} alt={'Uber Eats Manager 實際畫面，'+current.label} src={photos[selected].src} loading="lazy"/>
          <span><ZoomIn size={21}/></span>
        </button>
        <figcaption><span>Uber Eats 台灣教學截圖</span><button onClick={()=>show(true)} aria-haspopup="dialog">查看原圖</button></figcaption>
      </figure>
     </div>
     <div className="guide-ctas"><div>
      <LineLink intent="signup">加 LINE 請專員協助上架</LineLink>
      <a className="text-link" href={url('backend','login')}>第一次登入後台？</a>
      <a className="text-link" href={url('editing','prices')}>看售價與加購範例</a>
     </div><p className="small">畫面依版本及權限而異。若已串接 POS 或由總部管理，請先確認菜單更新方式。</p>
     <p className="small"><a href={url('menuOrder')}>為什麼顧客看到的菜單排序跟後台不同？</a></p></div>
    </div>
  </section>
  {viewer&&<PhotoViewer photos={photos} initial={selected} close={()=>show(false)} select={pick}/>}
 </>
}

const daily=[
 {title:'菜單價格自己改',description:'飲料漲了 5 元？可依合作條件調整售價，也能換照片、推新品。',src:photos[0].src,alt:'商家後台的餐點售價欄位',href:url('menu'),link:'看套餐與調價範例'},
 {title:'單品售完，其他照賣',description:'滷肉飯賣完了？在接單平板把滷肉飯設為「本日售完」，其他餐點照常接單。補貨後可改回「供應中」。',src:image('frontdesk/operations/availability.jpg'),alt:'接單前台的個別餐點供應狀態',href:url('operations','availability'),link:'看售完與補貨'},
 {title:'午餐、晚餐分開接單',description:'下午想休息，就把午餐、晚餐分開設定。臨時忙不過來也能暫停接單，不必改掉每週的營業時間。',src:image('frontdesk/operations/weekly-hours.jpg'),alt:'接單平板設定每週菜單供應時間',href:url('operations','hours'),link:'看營業時間設定'}
].map(item=>({...item,credit:'Uber Eats 操作教學截圖'}));
function ShopExample({index}:{index:number}){
 const dish=(name:string,label:string)=><img src={image('dishes/'+name+'.webp')} alt={label} width="58" height="58" loading="lazy"/>;
 if(index===0)return <span className="shop-demo demo-price">
  {dish('bubble-tea','珍珠奶茶')}<span>珍奶</span><s>$55</s><ArrowRight aria-label="改成" size={21}/><strong>$60</strong>
 </span>;
 if(index===1)return <span className="shop-demo demo-stock">
  <span>{dish('braised-pork-rice','滷肉飯')}<b>已售完</b></span>
  <span>{dish('egg-sandwich','三明治')}<b>供應中</b></span>
 </span>;
 return <span className="shop-demo demo-hours">
  <span><Sun aria-label="午餐" size={20}/>11:00–14:00</span>
  <span><Moon aria-label="晚餐" size={19}/>17:00–20:00</span>
 </span>;
}
export function PricePreview(){
 const [active,set]=useState<number|null>(null);
 return <section className="menu-guide" id="menu" aria-labelledby="daily-title"><div className="wrap daily-tools">
  <h2 id="daily-title">店裡怎麼賣，自己決定</h2>
  <p className="demo-note">第一次上架，專員幫你建菜單。上線後也能自己調整。</p>
  <div className="shop-examples">{daily.map((item,i)=><details key={item.title}>
    <summary>
     <span className="demo-heading">{item.title}<ChevronDown size={21} aria-hidden="true"/></span>
     <ShopExample index={i}/>
    </summary>
    <div className="demo-help">
     <p>{item.description}</p>
     {i!==0&&<button className="daily-shot" type="button" aria-label={'放大'+item.alt} aria-haspopup="dialog" onClick={()=>set(i)}>
      <img src={item.src} alt={item.alt} loading="lazy"/><span><ZoomIn size={19}/>放大</span>
     </button>}
     <a href={item.href} className="text-link">{item.link}</a>
     {i===0&&<a className="text-link" href={url('menuOrder')}>看菜單排序教學</a>}
    </div>
  </details>)}</div>
  <div className="learn-actions"><LineLink intent="signup">請專員協助上架</LineLink><a className="text-link" href={url('menu')}>看菜單與售價範例</a></div>
  {active!==null&&<PhotoViewer photos={daily} initial={active} startFit close={()=>set(null)}/>}
 </div></section>
}
