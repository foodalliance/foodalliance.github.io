import {useState} from 'react';
import {ArrowDown, ArrowRight, ZoomIn} from 'lucide-react';
import {image,url} from '../../../site';
import {ShortArticle} from '../../../shared/short-article';
import {PhotoViewer,type GuidePhoto} from '../../../shared/guide-viewer';

const pictures:GuidePhoto[]=[
 {title:'商家後台',src:image('articles/menu-order/manager.webp'),credit:'商家後台｜示意圖',
  alt:'晴禾食堂後台「概覽」示意圖，醬燒雞腿飯排在鹽烤鮭魚飯前面。',
  description:'後台把醬燒雞腿飯排在第一道。',focus:[.5,.2]},
 {title:'顧客端',src:image('articles/menu-order/customer.webp'),credit:'顧客端｜示意圖',
  alt:'顧客端「招牌餐盒」示意圖，第一道是鹽烤鮭魚飯，醬燒雞腿飯排到第三。',
  description:'同一類別中，顧客先看到鹽烤鮭魚飯。',focus:[.5,.34]},
 {title:'訂單設定',src:image('articles/menu-order/settings.webp'),credit:'電腦版商家後台｜示意圖',
  alt:'從設定選一般，打開訂單設定。箭頭所指是「自動將菜單調整至最佳狀態」右側的綠色開關。',
  description:'把第 3 處的「開啟」切換成「關閉」。',focus:[.83,.494]}
];

export default function MenuOrder(){
 const [open,setOpen]=useState<number|null>(null);
 return <ShortArticle page="menuOrder" lead={<>
  <p>明明把雞腿飯排在第一道，顧客打開菜單卻先看到鮭魚飯？如果後台已經儲存，可能是系統又自動調整了餐點順序。</p>
  <p>想沿用自己排的順序，請到商家後台關閉<br/><strong>「自動將菜單調整至最佳狀態」</strong>。</p>
  <a className="btn dark" href="#settings">看開關在哪裡 <ArrowDown size={19} aria-hidden="true"/></a>
 </>} visual={<figure className="order-comparison">
  <div>
   {['醬燒雞腿飯','鹽烤鮭魚飯'].map((dish,i)=>
    <button key={dish} type="button" onClick={()=>setOpen(i)} aria-haspopup="dialog" aria-label={'放大'+pictures[i].title+'示意圖，第一道是'+dish}>
     <span>{pictures[i].title}第一道</span>
     <strong>{dish}</strong>
     <span className="order-phone">
      <img src={pictures[i].src} alt={pictures[i].alt} width="780" height="1688"/>
      <span className="short-zoom"><ZoomIn size={19} aria-hidden="true"/></span>
     </span>
    </button>)}
  </div>
  <figcaption>點圖放大。介面重製，店名與餐點均為示例。</figcaption>
 </figure>}>
  <section id="settings" className="order-settings" aria-labelledby="settings-title">
   <div>
    <h2 id="settings-title">3 步驟關閉菜單自動調整</h2>
    <ol>
     <li><h3>從「設定」進入「一般」</h3>
      <p>用電腦<a href={url('backend','login')}>登入 Uber Eats Manager</a>，確認選對門市，再打開左側的「設定」，點「一般」。</p></li>
     <li><h3>選擇「訂單設定」</h3>
      <p>在上方點「訂單設定」。往下找「編輯菜單營業時間」，要改的開關就在下一列。</p></li>
     <li><h3>關閉「自動將菜單調整至最佳狀態」</h3>
      <p>點這一列右側的綠色開關，確認文字變成「關閉」。其他設定維持原樣。</p>
      <div className="switch-example"><span>開啟</span><ArrowRight size={17} aria-hidden="true"/><span>關閉</span></div>
     </li>
    </ol>
   </div>
   <figure>
    <button type="button" onClick={()=>setOpen(2)} aria-haspopup="dialog" aria-label="放大電腦版後台的開關位置示意圖">
     <img src={pictures[2].src} width="1920" height="1683" loading="lazy" alt={pictures[2].alt}/>
     <span className="short-zoom"><ZoomIn size={20} aria-hidden="true"/></span>
    </button>
    <figcaption>點圖放大。圖中第 3 處是尚未關閉的狀態。</figcaption>
   </figure>
  </section>
  <section className="order-check" id="check">
   <h2>關閉後再核對順序</h2>
   <div>
    <p>回到「價目表」→「概覽」檢查順序。如果需要更動，<a href={url('editing','categories')}>拖曳餐點並按「儲存」</a>。接著打開 Uber Eats 消費者端 App，重新進入同一家門市，比對相同供應時段、同一類別的餐點清單。搜尋結果和推薦區請分開看。</p>
    <p>如果開關已關閉，順序仍不同，請截下後台及顧客端的畫面，附上門市、類別和查看時間，方便<a href={url('editing','help')}>請商家客服協助查詢</a>。</p>
   </div>
  </section>
  {open!==null&&<PhotoViewer photos={pictures} initial={open} startFit close={()=>setOpen(null)}/>}
 </ShortArticle>
}
