import {topicPath} from '../shared/menu-topics';
import {OPERATOR,url,image} from '../site';
import {Crop,ArrowRight,FileText,Images} from 'lucide-react';
import {LineLink,PhoneLink} from '../shared/contact';
import PhotoResizer from './photo-resizer';

export function About(){
 return <article className="resources">
  <strong>商家服務</strong><h1>網站說明與聯絡方式</h1>
  <p>{OPERATOR}為 Uber Eats 合作通路夥伴（Channel Partner），提供新店申辦、文件準備、菜單建檔與上架協助。</p>
  <section><h2>想申辦或確認進度？</h2>
   <p>第一次聯絡時，告訴專員店名與所在縣市即可。已經申請過的店家，請先<a href={url('applicationTime')}>看申辦進度說明</a>，避免重複送件。</p>
   <LineLink/> <PhoneLink signup/>
  </section>
  <h2>營業中的訂單需要協助？</h2><p>請依照<a href={url('merchantHelp')}>商家客服聯絡說明</a>尋求支援。申辦專員無法代為處理即時訂單。</p>
  <p>外送平台服務由 Uber Eats 提供。本網站非 Uber Eats 官方網站。Uber Eats 為 Uber Technologies, Inc. 之註冊商標。</p>
 </article>
}

export function Tools(){
 return <article className="resources photo-tool-page">
  <header className="pr-hero">
   <div className="pr-hero-copy">
    <p className="pr-eyebrow"><Crop size={18}/> 商家照片工具</p>
    <h1>餐點照片尺寸調整</h1>
    <p>選好照片，確認裁切範圍後下載。<br/>要請專員修圖？<a href={url('photos','ai-photo')}>直接提供原圖即可</a>。</p>
   </div>
   <div className="pr-art" role="img" aria-label="裁切示意，將豬排定食置中，裁成 5 比 4 的照片">
    <div className="pr-art-title"><i/><i/><i/><span>裁切示意</span></div>
    <div className="pr-art-from"><img src={image('merchant-home/set.webp')} alt=""/><div><b/><b/><b/><b/></div></div>
    <ArrowRight size={19}/>
    <div className="pr-art-to"><img src={image('merchant-home/set.webp')} alt=""/><span>5:4</span></div>
   </div>
  </header>
  <noscript>請開啟 JavaScript 後使用照片工具。也可以先看<a href={url('photos','requirements')}>照片規格</a>。</noscript>
  <PhotoResizer/>
  <div className="pr-related">
   <h2>其他實用工具</h2>
   <div className="pr-related-grid">
    <a href={url('converter')}><Images size={24} aria-hidden="true"/><div><strong>常用檔案互轉器</strong><span>圖片、PDF 互轉與合併</span></div><ArrowRight size={18} aria-hidden="true"/></a>
    <a href={url('watermark')}><FileText size={24} aria-hidden="true"/><div><strong>文件浮水印工具</strong><span>為申辦文件加註用途</span></div><ArrowRight size={18} aria-hidden="true"/></a>
   </div>
   <div className="pr-related-links"><a href={url('photos')}>免費餐點拍攝</a><a href={topicPath('photos')}>如何更換菜單照片</a></div>
  </div>
 </article>
}
