import {ApplicationEntry} from '../../shared/application-entry';
import {Phone,Store,ReceiptText,Route,Clock3,MessagesSquare, ClipboardList, Camera, Check, ZoomIn,ArrowRight,Tablet} from 'lucide-react';
import {FeatureArt} from '../../shared/art';
import {LineLink,event} from '../../shared/contact';
import {PricePreview} from '../../shared/menu-guide';
import {ShopFeedback} from '../../shared/restaurant-guide';
import {Questions} from '../../shared/questions';
import type {ActionProps} from '../../shared/types';
import {dial,signup,dishes,image,url} from '../../site';

const features=[
 ['免上架費','免費諮詢合作方案'],
 ['專員建菜單','設定套餐與加購'],
 ['免費借用平板','專員教您接單'],
 ['免費拍攝','5 張餐點＋1 張封面']
];
const steps=[
 {headline:'聯絡專員，開始申辦',owner:'用 LINE 或電話詢問，也能直接填寫申請表。',agent:'依店況說明合作費用，確認申請資料。'},
 {headline:'簽署合約，準備上架',owner:'確認條件後親簽電子合約，拍下店內價目表傳給專員。',agent:'和您討論外送品項與售價，協助建菜單、安排拍攝及核對上線資料。'},
 {headline:'完成審核，開始接單',owner:'確認菜單、售價和接單時段，準備開店。',agent:'協助確認審核進度，說明平板登入與開通方式。'}
];
const photography=[
 ['挑出店裡的招牌菜','選好 5 道招牌餐點，再交給專員安排免費拍攝，連店家封面照一起拍好。'],
 ['已有餐點照？也可申請 AI 修圖','提供原始照片和對應品名，請專員確認是否適用。預約拍攝和自備照片擇一即可。'],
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
           <div className="eyebrow"><Store size={22} strokeWidth={2.2}/>台灣商家申辦・免上架費</div>
           <h1>加入 <span className="hero-name">Uber <em>Eats</em></span><span className="desktop-promise"><br/>專員陪您<span className="underline">上線<svg viewBox="0 0 230 22" preserveAspectRatio="none" aria-hidden="true">
             <path fill="currentColor" d="M2 16Q75 0 138 3C176 3 208 6 228 10Q232 12 227 14C167 7 87 9 8 21Q1 22 2 16Z"/>
            </svg></span></span></h1>
           <p className="hero-desc"><span className="desktop-promise">先傳店名和地區，菜單還沒做好也能問。<br/>專員幫您算費用、建菜單、安排拍攝。</span><span className="home-mobile">專員為您說明費用、<br/>建菜單、安排拍攝。<br/>資料未齊也能先問。</span></p>
           <div ref={actionBar} className="actions hero-actions">
            <LineLink intent="signup">加 LINE 找專員申辦</LineLink>
            <a href={dial(signup.phone)} onClick={()=>event("click_phone")} className="btn dark"><Phone size={21} strokeWidth={2.15}/>電話諮詢</a>
           </div>
           <div role="navigation" className="hero-paths" aria-label="申辦常用連結">
             <a href="#fees"><ReceiptText aria-hidden="true"/>合作費用</a>
             <a href="#steps"><Route aria-hidden="true"/><span className="desktop-promise">申辦圖解</span><span className="home-mobile">申辦步驟</span></a>
             <a href={url('applicationTime','stages')}><Clock3 aria-hidden="true"/>申請進度<span className="desktop-promise">說明</span></a>
             <a href="#feedback"><MessagesSquare aria-hidden="true"/>店家回饋</a>
           </div>
           <button className="trust" type="button" aria-haspopup="dialog" onClick={proof}>
            <span className="bites" aria-hidden="true">{[0,2,1,3].map(i=><img key={i} src={image('dishes/thumbs/'+dishes[i]+'.webp')} alt="" width="42" height="42"/>)}</span>
            <span className="friends">LINE 好友 <b>{signup.friends}</b></span>
            <span className="look"><ZoomIn size={17}/>查看截圖</span>
           </button>
         </div>
       </div>
     </section>
     <ApplicationEntry/>
     <section className="benefits" id="benefits" aria-label="合作優勢">
       <h2 className="wrap home-mobile">申辦能獲得哪些協助？</h2><div className="wrap benefit-grid">{features.map(([name,description],i)=><div className="benefit" key={name}>
         <FeatureArt i={i}/><div><h3>{name}</h3><p>{description}</p></div>
       </div>)}</div>
     </section>
     <section id="steps" className="steps wrap">
       <div className="steps-image"><img loading="lazy" width="1448" height="1086" src={image("merchants/kitchen.webp")} alt="餐盒店老闆在出餐前確認平板訂單"/></div>
       <div className="steps-content">
         <span className="eyebrow"><ClipboardList size={21}/>新店與分店申請</span>
         <h2>Uber Eats <span>商家申請三步驟</span></h2>
         <ol>{steps.map(({headline,owner,agent},i)=><li key={headline}>
           <span aria-hidden="true">{i+1}</span><div><h3>{headline}</h3><p><b>店家</b>{owner}</p><p><b>專員</b>{agent}</p></div>
         </li>)}</ol>
         <div className="learn-actions" id="prepare"><LineLink intent="signup">聯絡申辦專員</LineLink><a className="text-link" href={url("join","process")}>查看完整申辦流程</a></div>
       </div>
     </section>
     <section id="fees" className="home-fees" aria-labelledby="fees-title">
      <div className="wrap">
       <div>
        <h2 id="fees-title">免上架費，接單後怎麼算？</h2>
        <p>諮詢、菜單建檔和上架都免費。簽約前，可以拿店裡一道招牌餐點，請專員依合作方案算給您看。</p>
        <LineLink intent="signup">詢問合作費用</LineLink>
       </div>
       <div className="fee-example">
        <h3>假設一份便當賣 120 元</h3>
        <dl>
         <div><dt>每筆訂單</dt><dd>外送和外帶自取，各扣多少平台服務費？</dd></div>
         <div><dt>每月支出</dt><dd>有沒有系統維護費？從哪個月開始計收？</dd></div>
         <div><dt>合作期限</dt><dd>如果有期間限定的方案，到期後如何計費？</dd></div>
        </dl>
        <a className="text-link" href={url('join','fees')}>查看合作費用說明 <ArrowRight size={16}/></a>
       </div>
      </div>
     </section>
     <ShopFeedback/>
     <PricePreview/>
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
        <div className="learn-actions"><LineLink intent="photos">詢問餐點拍攝</LineLink><a href={url("photos")} className="text-link">看拍攝範例</a></div>
       </div>
      </div>
     </section>

     <Questions showForm={showForm} onHome/>
     <div className="wrap quick-guides" id="orders">
      <h2><Tablet aria-hidden="true"/>已經收到平板了？</h2>
      <a href={url('frontdesk')}>登入與開通<ArrowRight size={17}/></a>
      <a href={url('operations')}>接單與店休<ArrowRight size={17}/></a>
      <a href={url('guides')}>商家操作指南<ArrowRight size={17}/></a>
      <a href={url("merchantHelp")}>聯絡商家客服<ArrowRight size={17}/></a>
     </div>
 </>
}
