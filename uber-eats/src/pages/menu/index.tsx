import type {ActionProps} from '../../shared/types';
import {LineLink} from '../../shared/contact';
import {ArrowRight,Clock3} from 'lucide-react';
import {pages,url,image} from '../../site';

const examples=[
 ['egg-sandwich','起司蛋三明治','單點也能搭套餐','三明治配一杯紅茶，早餐多一種選擇。換成奶茶，可以另外加價。'],
 ['bubble-tea','珍珠奶茶','加料、甜度讓客人選','奶茶加珍珠多收 10 元，半糖、少冰不加價。客人點餐時就能選好。'],
 ['braised-pork-rice','滷肉飯','一樣賣完，其他照賣','滷肉飯賣完了？只把這道設為售完，其他餐點照常接單。補貨後再恢復供應。']
];

export default function MenuPage(actions:ActionProps){
 return <>
  <section className="wrap price-hero menu-intro">
   <div><h1>菜單自己掌握<br/><span>價格靈活調整</span></h1>
   <p>第一次上架，把店內菜單拍照傳給專員，就有人協助建檔。之後想推新品、換照片或調整售價，都能在商家後台處理。</p></div>
   <figure><img src={image(pages.menu.cover)} width="1050" height="700" fetchPriority="high" alt="酥炸豬排飯搭配冰檸檬茶"/>
    <figcaption>豬排套餐 <small>調價範例</small><s>$150</s><ArrowRight size={18} aria-label="調整為"/><strong>$160</strong></figcaption>
   </figure>
   <div ref={actions.actionBar} className="menu-contact"><LineLink intent="signup">加 LINE 找新店申辦專員</LineLink>
   <small>平台售價依合作條件設定。總部或 POS 統一管理的門市，請先確認修改權限。</small></div>
  </section>
  <section className="menu-scenes" id="examples"><div className="wrap">
   <h2>店裡怎麼賣，菜單就怎麼配</h2>
   <div className="scene-grid">{examples.map(([file,alt,title,copy])=><article key={file}>
    <img src={image('dishes/'+file+'.webp')} alt={alt} loading="lazy" width="320" height="240"/>
    <div><h3>{title}</h3><p>{copy}</p></div>
   </article>)}</div>
   <div className="scene-hours"><div><h3><Clock3 size={21} aria-hidden="true"/>午休兩小時，分段接單</h3><p>午餐收單後，晚餐再開始。臨時忙不過來，也能暫停接單。</p></div>
   <div className="scene-clock"><span>午餐<b>11:00–14:00</b></span><span>晚餐<b>16:00–20:00</b></span></div></div>
  </div></section>
  <section className="wrap menu-start" id="assist"><div><h2>菜單還沒定案，也能先問</h2><p>先傳店名和營業地區。專員會和你確認要上架的餐點、售價和接單時段。</p></div>
    <LineLink intent="signup">加 LINE 諮詢申辦</LineLink>
  </section>
  <section className="wrap menu-return" id="menu"><h2>已經上線，想改菜單？</h2>
   <a className="text-link" href={url('editing')}>菜單設定全攻略 →</a>
   <details><summary>直接找操作步驟或請客服協助</summary><div>
   <a href={url('editing','prices')}>修改售價</a><a href={url('editing','rules')}>設定加購規則</a>
   <a href={url('editing','photos')}>更換照片</a><a href={url('menuBatch')}>請客服改菜單</a></div></details>
  </section>
 </>
}
