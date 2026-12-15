import {Phone,Store, ClipboardList, Camera, Check, ZoomIn,ArrowRight,Tablet} from 'lucide-react';
import {FeatureArt} from '../../shared/art';
import {LineLink,event} from '../../shared/contact';
import {PricePreview} from '../../shared/menu-guide';
import {ShopFeedback} from '../../shared/restaurant-guide';
import {Questions} from '../../shared/questions';
import type {ActionProps} from '../../shared/types';
import {dishes,image,url} from '../../site';

const features=[
 ['0 元上架','免費申辦與諮詢'],
 ['專員協助','菜單建檔到上線'],
 ['免費借用平板','專員教你接單'],
 ['免費拍攝','5 張餐點＋1 張封面']
];
const steps=[
 {headline:'先說店名和營業地區',copy:'有現成菜單就拍照傳給專員。還在籌備的店家，提供預計開幕日和餐點類型，就能先問合作方案。'},
 {headline:'專員幫你建檔、安排拍攝',copy:'確認方案後，依指引提供資料、簽約和驗證身分。專員會幫你整理菜單、設定價格、預約拍攝。'},
 {headline:'核對菜單，準備接單',copy:'審核通過後，專員陪你核對餐點、價格和營業時間，帶你熟悉接單平板的操作。'}
];
const photography=[
 ['挑出店裡的招牌菜','選好 5 道招牌餐點，再交給專員安排免費拍攝，連店家封面照一起拍好。'],
 ['有喜歡的照片，直接提供','已經拍好餐點照或封面照，傳給專員就能協助上傳。'],
 ['上線後想換照片也可以','換了擺盤，或想換一張更滿意的照片，隨時能從後台重新上傳，審核通過後就會更新。']
];

export default function Home({actionBar,showForm,proof}:ActionProps){
 return <>
     <section className="hero" id="home">
       <div className="hero-photo">
         <picture>
           <source media="(max-width: 760px)" srcSet={image("hero/owner-mobile.webp")}/>
           <img src={image("hero/owner.webp")} alt="餐廳老闆在櫃檯遞出 Uber Eats 外帶餐袋" width="1536" height="1024" fetchPriority="high"/>
         </picture>
         <svg className="sketch" viewBox="0 0 74 78" fill="none" aria-hidden="true">
           <path d="M16 32C23 20 24 16 27 7M31 43Q46 30 60 24M39 59l26-1" stroke="white" strokeWidth="6" strokeLinecap="round"/>
         </svg>
       </div>
       <div className="wrap hero-inner">
         <div className="hero-content">
           <div className="eyebrow"><Store size={22} strokeWidth={2.2}/>台灣餐飲商家・免上架費</div>
           <h1>加入 <span className="hero-name">Uber <em>Eats</em></span><br/>專員幫你<span className="underline">上架<svg viewBox="0 0 230 22" preserveAspectRatio="none" aria-hidden="true">
             <path fill="currentColor" d="M2 16Q75 0 138 3C176 3 208 6 228 10Q232 12 227 14C167 7 87 9 8 21Q1 22 2 16Z"/>
            </svg></span></h1>
           <p className="hero-desc">先傳店名和地區，菜單還沒定也能問。<br/>免費借平板、拍攝 <b>5 道餐點＋1 張封面</b>。</p>
           <div ref={actionBar} className="actions hero-actions">
            <LineLink intent="signup">加 LINE 找專員申辦</LineLink>
            <a href="tel:0921151220" onClick={()=>event("click_phone")} className="btn dark"><Phone size={21} strokeWidth={2.15}/>電話諮詢</a>
           </div>
           <div role="navigation" className="hero-paths" aria-label="申辦常用連結">
             <a href={url('join','fees')}>合作費用</a>
             <a href={url('join','prepare')}>準備清單</a>
             <a href={url('applicationTime','stages')}>查申請進度</a>
           </div>
           <button className="trust" type="button" aria-haspopup="dialog" onClick={proof}>
            <span className="bites" aria-hidden="true">{[0,2,1,3].map(i=><img key={i} src={image('dishes/thumbs/'+dishes[i]+'.webp')} alt="" width="42" height="42"/>)}</span>
            <span className="friends">LINE 好友 <b>12,000+</b></span>
            <span className="look"><ZoomIn size={17}/>查看截圖</span>
           </button>
         </div>
       </div>
     </section>
     <section className="benefits" id="benefits" aria-label="合作優勢">
       <div className="wrap benefit-grid">{features.map(([name,description],i)=><div className="benefit" key={name}>
         <FeatureArt i={i}/><div><h3>{name}</h3><p>{description}</p></div>
       </div>)}</div>
     </section>
     <section id="steps" className="steps wrap">
       <div className="steps-image"><img loading="lazy" width="1448" height="1086" src={image("merchants/kitchen.webp")} alt="餐盒店老闆在出餐前確認平板訂單"/></div>
       <div className="steps-content">
         <span className="eyebrow"><ClipboardList size={21}/>申辦流程</span>
         <h2>三步驟，專員陪你上線</h2>
         <ol>{steps.map(({headline,copy},i)=><li key={headline}>
           <span aria-hidden="true">{i+1}</span><div><h3>{headline}</h3><p>{copy}</p></div>
         </li>)}</ol>
         <div className="learn-actions" id="prepare"><LineLink intent="signup">用 LINE 傳菜單給專員</LineLink><a href={url("join","prepare")} className="text-link">看申辦準備清單</a></div>
       </div>
     </section>
     <section id="photos" className="photography" aria-labelledby="photo-title">
      <div className="wrap photo-content">
       <div className="photo-title">
        <span className="eyebrow"><Camera size={22}/>免費餐點拍攝</span>
        <h2 id="photo-title"><b>5</b> 張餐點照＋<b>1</b> 張封面照</h2>
       </div>
       <div className="dish-photos" role="group" aria-label="餐點照片示意">
        {['半熟蛋滷肉飯','珍珠鮮奶和水果茶','蔬菜蛋三明治','草莓奶油可頌'].map((description,n)=>
         <img loading="lazy" key={n} alt={description+'示意照'} src={image('dishes/'+dishes[n]+'.webp')} width="625" height="625"/>
        )}
       </div>
       <div className="photo-copy">
        <ul>{photography.map(([heading,caption])=><li key={heading}>
          <span><Check size={17} strokeWidth={3}/></span><div><h3>{heading}</h3><p>{caption}</p></div>
        </li>)}</ul>
        <div className="learn-actions"><LineLink intent="photos">用 LINE 詢問拍攝</LineLink><a href={url("photos")} className="text-link">看拍攝準備指南</a></div>
       </div>
      </div>
     </section>
     <PricePreview/>
     <div className="wrap quick-guides" id="orders">
      <h2><Tablet aria-hidden="true"/>已經收到平板了？</h2>
      <a href={url('frontdesk')}>登入與開通<ArrowRight size={17}/></a>
      <a href={url('operations')}>接單與店休<ArrowRight size={17}/></a>
      <a href={url('guides')}>商家操作指南<ArrowRight size={17}/></a>
     </div>
     <ShopFeedback/>
     <Questions showForm={showForm} onHome/>
 </>
}
