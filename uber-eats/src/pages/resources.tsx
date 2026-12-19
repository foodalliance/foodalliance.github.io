import {OPERATOR,url} from '../site';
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
 return <article className="resources">
  <strong>商家實用工具</strong><h1>餐點照片尺寸調整</h1>
  <p>直接選擇 Uber Eats 餐點照或封面照的建議尺寸，可自動裁切，也可以保留完整照片。照片可一次多選並逐張預覽調整。</p>
  <PhotoResizer/>
  <h2>需要合併照片或其他格式？</h2><p>請使用<a href={url('converter')}>常用檔案互轉器</a>，將多張菜單照片合成 PDF、PDF 轉圖片，或批次轉檔。</p>
  <h2>申辦文件要加註用途？</h2><p>使用<a href={url('aml','watermark')}>文件浮水印工具</a>加上「僅供申請加入 Uber Eats 商家」，記得避開姓名、證號與其他需辨識的欄位。</p>
  <p><a href={url('photos')}>了解免費餐點拍攝</a>　<a href={url('editing')}>如何更換菜單照片</a></p>
 </article>
}
