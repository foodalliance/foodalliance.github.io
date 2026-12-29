import {ArrowRight,Check,ShieldCheck,Stamp} from 'lucide-react';
import {image,url} from '../site';
import {Watermark} from './aml-documents/watermark';
import {defaults,firstText} from './aml-documents/image-export';

function ExampleDocument(){
 return <div className="stamp-art" role="img" aria-label="商家文件示意圖，紅色半透明的用途文字斜放在文件中央">
  <div className="stamp-card" aria-hidden="true">
   <div className="stamp-name"><Stamp size={18}/> 商家申請文件 <small>範例</small></div>
   <div className="stamp-fields">
    <img src={image('merchants/storefront.jpg')} width="160" height="110" alt=""/>
    <div><i/><i/><i/><i/></div>
   </div>
   <span style={{color:defaults.color,opacity:defaults.alpha/100,transform:'translate(-50%,-50%) rotate('+defaults.angle+'deg)'}}>{firstText}</span>
   <div className="stamp-check"><Check/></div>
  </div>
 </div>
}

export default function WatermarkPage(){
 return <article className="stamp-page wrap">
  <header className="stamp-hero">
   <div><div className="stamp-label"><ShieldCheck size={19}/>本機處理，照片不上傳</div>
    <h1>文件浮水印工具</h1>
    <p>在文件照片上註明用途，下載單張 JPG 或合併成一份 PDF。</p>
   </div>
   <ExampleDocument/>
  </header>
  <Watermark standalone/>
  <section className="stamp-info">
   <h2>送件前，先放大檢查</h2>
   <p>確認資料、照片、印章和條碼仍清楚可見。浮水印只能註明用途，無法防止轉傳。完成後請按「全部清除」，尤其在共用裝置上。</p>
   <p>HEIC、TIFF 請先另存為 JPG 或 PNG。</p>
   <p>要處理菜單照片？請用<a href={url('tools')}>照片大小調整</a>，餐點照請保留乾淨的原圖。</p>
   <a className="text-link" href={url('aml','checklist')}>查看洗錢防制文件準備清單 <ArrowRight size={16}/></a>
  </section>
 </article>
}
