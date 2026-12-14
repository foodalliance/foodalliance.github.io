import type {ActionProps} from '../../shared/types';
import {MenuGuide} from '../../shared/menu-guide';
import {Intro} from '../../shared/intro';
import {pages,url} from '../../site';

export default function MenuPage(actions:ActionProps){
 return <>
  <Intro actions={actions} title="餐點價格，自己就能調整" lead="新品上市、換套餐或更改餐點售價，都可以在商家後台處理。先看售價欄位，再了解照片、加料和供應時段的設定。" cover={pages.menu.cover} alt="廚師準備餐點" intent="signup" cta="加 LINE 請專員協助上架">
   <a href="#menu" className="text-link">直接看售價欄位</a>
   <a href={url('editing')} className="text-link">完整菜單編輯教學</a>
  </Intro>
  <MenuGuide/>
  <section className="wrap topic-list"><h2>改完菜單，再核對三件事</h2>
   <div>
    <article><h3>大小份和加購金額</h3><p>例如牛肉麵分大小碗，還可以加麵、加蛋。除了主餐價格，也要確認每個選項的加購金額。</p><a className="text-link" href={url('editing','rules')}>看必選、選填與加購設定</a></article>
    <article><h3>餐點說明與照片</h3><p>套餐如果從附紅茶改成自選飲品，記得同步修改品項說明、可選飲品及照片。</p><a className="text-link" href={url('photos','replace-photo')}>了解換圖方式</a></article>
    <article><h3>供應時段和售完狀態</h3><p>早午餐分時供應，先確認各份菜單的日期及時間。若當天提早賣完，可以只把該品項標為本日售完。</p><a href={url('operations','availability')} className="text-link">看平板怎麼設定售完與恢復供應</a></article>
   </div>
  </section>
 </>
}
