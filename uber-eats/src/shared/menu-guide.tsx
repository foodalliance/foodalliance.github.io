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

export function PricePreview(){
 const [expanded,show]=useState(false);
 return <section className="menu-guide" id="menu">
  <div className="wrap price-preview">
   <div><span className="eyebrow"><Tags size={21}/>商家後台</span>
    <h2>菜單價格，靈活調整</h2>
    <p>上線後想改售價、換餐點照片，或把早午餐分時段供應？在商家後台就能調整。第一次上架，專員也能幫你整理菜單和加購選項。</p>
    <div className="learn-actions">
     <a className="text-link" href={url('menu','menu')}>看後台能調整哪些內容</a>
     <a className="text-link" href={url('menuOrder')}>顧客看到的餐點順序不同？</a>
    </div>
   </div>
   <figure className="walk-figure">
    <button type="button" className="walk-image" onClick={()=>show(true)} aria-label="放大後台餐點價格畫面" aria-haspopup="dialog">
     <img src={photos[0].src} loading="lazy" width="1094" height="870" alt="商家後台的價格及販售方式欄位"/>
     <span><ZoomIn size={21}/></span>
    </button>
    <figcaption><span>Uber Eats 台灣教學截圖</span><button onClick={()=>show(true)} aria-haspopup="dialog">查看原圖</button></figcaption>
   </figure>
  </div>
  {expanded&&<PhotoViewer photos={photos} close={()=>show(false)}/>}
 </section>
}
