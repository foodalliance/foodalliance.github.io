import type {ActionProps} from '../../shared/types';
import {MenuGuide} from '../../shared/menu-guide';
import {ArrowDown,Mail,ArrowRight} from 'lucide-react';
import {pages,url,image} from '../../site';

export default function MenuPage(actions:ActionProps){
 return <>
  <section className="wrap price-hero">
   <div><h1>餐點價格，自己就能改</h1><p>在商家後台選餐點，輸入新售價，按下儲存。想一次改整份菜單，也可以寄信請客服協助。</p></div>
   <figure><img src={image(pages.menu.cover)} width="1050" height="700" fetchPriority="high" alt="酥炸豬排飯搭配冰檸檬茶"/>
    <figcaption>豬排套餐 <small>改價示例</small><s>$150</s><ArrowRight size={18} aria-label="調整為"/><strong>$160</strong></figcaption>
   </figure>
   <div ref={actions.actionBar} className="price-links">
    <a href="#menu"><ArrowDown size={18}/>自己改售價</a>
    <a href={url('menuBatch','draft')}><Mail size={18}/>請客服修改</a>
   </div>
  </section>
  <MenuGuide/>
  <div className="wrap price-next"><a className="text-link" href={url('editing')}>完整菜單編輯教學 <ArrowRight size={17}/></a></div>
  <section className="wrap topic-list"><h2>改完菜單，再核對三件事</h2>
   <div>
    <article><h3>大小份和加購金額</h3><p>例如牛肉麵分大小碗，還可以加麵、加蛋。除了主餐價格，也要確認每個選項的加購金額。</p><a className="text-link" href={url('editing','rules')}>看必選、選填與加購設定</a></article>
    <article><h3>餐點說明與照片</h3><p>套餐如果從附紅茶改成自選飲品，記得同步修改品項說明、可選飲品及照片。</p><a className="text-link" href={url('photos','replace-photo')}>了解換圖方式</a></article>
    <article><h3>供應時段和售完狀態</h3><p>早午餐分時供應，先確認各份菜單的日期及時間。若當天提早賣完，可以只把該品項標為本日售完。</p><a href={url('operations','availability')} className="text-link">看平板怎麼設定售完與恢復供應</a></article>
   </div>
  </section>
 </>
}
