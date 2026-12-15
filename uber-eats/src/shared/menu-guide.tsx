import {image, url} from '../site';
'use client';
import { useState } from 'react';
import { BookOpen, SlidersHorizontal, ImageIcon, CalendarClock, ListChecks, Tags, ZoomIn } from 'lucide-react';
import { LineLink } from './contact';
import { PhotoViewer, type GuidePhoto } from './guide-viewer';
const topics=[
 {title:'價格',label:'靈活調整餐點售價',file:'price',icon:Tags,
  description:'選好餐點後，在圖中 ②「價格及販售方式」修改售價，再按「儲存」。'},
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
      <h2 id="guide-title">菜單價格，靈活調整</h2>
      <p>上線後，老闆可以在 Uber Eats Manager 隨時調整餐點售價，也能更新照片、設定供應時段。</p>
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
 {title:'菜單和價格自己調',description:'套餐換配菜、飲料想調價？從商家後台改品名、售價和照片，依合作條件設定平台價格。',src:photos[0].src,alt:'商家後台的餐點售價欄位',href:url('menu','menu'),link:'看菜單設定'},
 {title:'單一餐點賣完，其他照賣',description:'雞腿賣完了？在接單平板把雞腿飯設為「本日售完」，其他餐點照常接單。補貨後可改回「供應中」。',src:image('frontdesk/operations/availability.jpg'),alt:'接單前台的個別餐點供應狀態',href:url('operations','availability'),link:'看售完與補貨'},
 {title:'接單時間隨店況調整',description:'午休兩小時，就把午餐、晚餐分開設定。臨時忙不過來也能暫停接單，不必改掉每週的營業時間。',src:image('frontdesk/operations/weekly-hours.jpg'),alt:'接單平板設定每週菜單供應時間',href:url('operations','hours'),link:'看營業時間設定'}
].map(item=>({...item,credit:'Uber Eats 操作教學截圖'}));
export function PricePreview(){
 const [active,set]=useState<number|null>(null);
 return <section className="menu-guide" id="menu" aria-labelledby="daily-title"><div className="wrap daily-tools">
  <h2 id="daily-title">接單方式，跟著店況調整</h2>
  <div>{daily.map((item,i)=><article key={item.title}>
    <button className="daily-shot" type="button" aria-label={'放大'+item.alt} aria-haspopup="dialog" onClick={()=>set(i)}>
      <img src={item.src} alt={item.alt} loading="lazy"/><ZoomIn size={20}/>
    </button>
    <h3>{item.title}</h3><p>{item.description}</p>
    <a href={item.href} className="text-link">{item.link}</a>
  </article>)}</div>
  <a className="text-link" href={url('menuOrder')}>顧客看到的餐點順序不同？看菜單排序教學</a>
  {active!==null&&<PhotoViewer photos={daily} initial={active} startFit close={()=>set(null)}/>}
 </div></section>
}
