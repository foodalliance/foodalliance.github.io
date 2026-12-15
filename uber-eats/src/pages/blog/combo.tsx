import {articles,image,url} from '../../site';
import {ShortArticle} from '../../shared/short-article';
import {ArrowDown,Check} from 'lucide-react';

const topics=[['fixed','內容固定'],['choice','飲料任選'],['upgrade','加價換飲料'],['extras','加蛋或起司'],['mix','自由配餐'],['stock','共用與售完']];
function Panel({name,rows,caption,prices=false}:{name:string;rows:string[][];caption:string;prices?:boolean}){
 return <figure className="combo-panel">
  <div className="combo-frame">
   <div className="combo-head"><b>{name}</b><small>設定示意</small></div>
   {prices&&<div className="combo-tabs"><span>一般</span><b>價格</b><span>預設數量</span></div>}
   {rows.map(([label,value,note])=><div className="combo-row" key={label}><span>{label}{note&&<small>{note}</small>}</span><b>{value}</b></div>)}
  </div><figcaption>{caption}</figcaption>
 </figure>
}
// Vertical slices in the approved 392 × 768 reference layout. Keep the full files intact.
const views={
 fixed:{range:[0,453],focus:[8,259,376,103],alt:'固定套餐含豬排堡及冰紅茶，不必選飲料。',total:'95',note:'內容固定，客人只要確認份數。'},
 choice:{range:[331,588],focus:[319,337,65,37],alt:'套餐飲料四選一，必填標籤為灰色，飲料尚未勾選。',total:'95',note:'灰色「必填」代表還沒選，95 元是目前的套餐價。'},
 upgrade:{range:[55,325],focus:[8,268,376,52],alt:'鮮奶茶已選，必填標籤變綠，換飲料加 15 元。',total:'110',note:'選了鮮奶茶，綠勾表示已完成必選。金額增加 15 元。'},
 extras:{range:[325,506],focus:[8,385,376,116],alt:'荷包蛋加 15 元、起司片加 10 元，兩個方框都已勾選。',total:'135',note:'沿用剛才的鮮奶茶，兩樣都加再多 25 元。'},
 cart:{range:[0,433],focus:[7,383,378,43],alt:'購物車列出鮮奶茶、荷包蛋與起司片，小計 135 元。',total:'',note:'對照第三筆。先看選項明細，再核對餐點小計。'}
};
function Customer({view}:{view:keyof typeof views}){
 const {range:[start,end],focus:[x,y,w,h],alt,total,note}=views[view];
 const source=image('menu/brunch/customer-'+view+'.webp');
 return <figure className="combo-customer" id={'customer-'+view}>
  <div className="combo-label">顧客點餐畫面<small>App 重製示意</small></div>
  <div className="combo-shot">
   <div style={{aspectRatio:'392 / '+(end-start)}}>
    <img src={source} alt={alt} width="784" height="1536" loading="lazy" style={{transform:'translateY(-'+100*start/768+'%)'}}/>
    <span aria-hidden="true" style={{left:100*x/392+'%',top:100*(y-start)/(end-start)+'%',width:100*w/392+'%',height:100*h/(end-start)+'%'}}/>
   </div>
   {total&&<div className="combo-total"><img src={source} alt={'新增 1 份至購物車，'+total+' 元'} width="784" height="1536" loading="lazy"/><span aria-hidden="true"/></div>}
  </div>
  <figcaption>{note}</figcaption>
 </figure>
}
export default function Combo(){
 return <ShortArticle page="combo" lead={<>
  <p>一份豬排堡配紅茶賣 95 元。每份都一樣，只要建一個餐點。客人可以換飲料或加蛋時，再加上自訂項目。</p>
  <nav className="combo-jump" aria-label="依套餐做法查找">{topics.map(([id,title])=><a key={id} href={'#'+id}>{title}<ArrowDown size={15} aria-hidden="true"/></a>)}</nav>
 </>} visual={<figure className="column-photo"><img src={image(articles.combo.cover)} width="1050" height="700" alt="香煎豬排堡與冰紅茶各一份"/><figcaption>早餐店範例｜豬排堡＋冰紅茶　95 元</figcaption></figure>}>
 <div className="combo-guide">
  <p className="combo-legend">固定套餐和自選套餐是兩種做法。下方用同一份 95 元套餐示範，綠框標出顧客在 App 看到的重點。<a href="#verify">直接核對購物車小計</a></p>
  <section id="fixed">
   <div><h2>每份都一樣，建一個餐點就好</h2>
    <p>先<a href={url('backend','login')}>登入商家後台</a>，選對分店。進入「價目表」→「餐點」，搜尋是否已有這份套餐。沒有就按「＋新增餐點」。</p>
    <p>填好名稱和整份售價，選「早餐套餐」類別。說明寫清楚份量和飲料，儲存後確認<a href={url('editing','categories')}>類別已放進早餐菜單</a>。</p>
    <p>不提供替換或加料，到這裡就完成了。附餐若只寫在說明裡，紅茶賣完時記得另行處理這份套餐。</p>
   <div className="combo-label">商家後台設定</div>
   <Panel name="編輯品項" rows={[['名稱','香煎豬排堡套餐'],['類別','早餐套餐'],['價格','NT$ 95.00'],['說明','豬排堡一份、冰紅茶一杯，飲料固定。']]} caption="固定套餐只填整份售價，不必另外建立紅茶群組。"/>
   </div>
   <Customer view="fixed"/>
  </section>
  <section id="choice">
   <div><h2>飲料必選一杯，怎麼避免漏選？</h2>
    <p>把餐點說明改成「豬排堡一份，附飲料任選一杯」。到「自訂項目」建立「套餐飲料」，在「編輯項目」的「一般」加入紅茶、綠茶、美式咖啡和鮮奶茶。</p>
    <p>前三種飲料都包含在套餐價裡，群組價格各填 0 元。鮮奶茶另加 15 元，下一段說明怎麼填。「自訂規則」的下限、上限都填 1，關閉重複選取。</p>
    <p>用「新增至商品」勾選香煎豬排堡套餐並儲存。客人要自己選，就讓各杯預設數量維持 0。</p>
   <div className="combo-label">商家後台設定</div>
   <Panel name="套餐飲料 · 自訂規則" rows={[['數量下限','1','一定要選'],['最大數量','1','只能選一杯'],['重複選取','關閉']]} caption="選綠茶，餐點小計仍是 95 元。"/>
   </div>
   <Customer view="choice"/>
  </section>
  <section id="upgrade">
   <div><h2>換鮮奶茶，價格欄填多少？</h2>
    <p>紅茶單點 30 元，鮮奶茶單點 45 元。這家店決定讓客人補 15 元換飲料。</p>
    <p>在原本的「套餐飲料」群組按「編輯項目」，在「一般」確認有鮮奶茶，再切到「價格」。找到鮮奶茶那一列，右側填 <b>15</b> 並儲存。</p>
    <p>仍然只選一杯。若填 45 元，套餐小計會變成 140 元，等於又收了一杯的單點價。</p>
    <strong>換鮮奶茶　95 ＋ 15 ＝ 110 元</strong>
   <div className="combo-label">商家後台設定</div>
   <Panel name="套餐飲料 · 選項" prices rows={[['紅茶','NT$ 0.00','單點 30 元'],['綠茶','NT$ 0.00'],['美式咖啡','NT$ 0.00'],['鮮奶茶','NT$ 15.00','單點 45 元']]} caption="綠框內填這份套餐要多收的金額。單點售價保留 45 元。"/>
   </div>
   <Customer view="upgrade"/>
  </section>
  <section id="extras">
   <div><h2>加蛋、加起司，客人也可以都不選</h2>
    <p>另外建「套餐加購」群組，加入荷包蛋和起司片，套用到套餐。和飲料分開設定，客人才能選了紅茶又加蛋。</p>
    <p>「價格」填荷包蛋 15 元、起司片 10 元。「預設數量」都填 0，避免一打開就預選付費品項。<a href={url('editing','options')}>對照三個分頁的位置</a>。</p>
    <p>每種最多一份、可以兩樣都加，就設下限 0、上限 2、關閉重複選取。若只准二選一，把上限改成 1。</p>
    <strong>鮮奶茶加蛋和起司　110 ＋ 15 ＋ 10 ＝ 135 元</strong>
   <div className="combo-label">商家後台設定</div>
   <Panel name="套餐加購 · 選項" prices rows={[['荷包蛋','NT$ 15.00','單點 20 元'],['起司片','NT$ 10.00']]} caption="單買荷包蛋 20 元，搭套餐加購 15 元。"/>
   </div>
   <Customer view="extras"/>
  </section>
  <section className="combo-wide" id="mix">
   <h2>主餐、副餐、飲料都能換，分三組選</h2>
   <p>另外建立「自由配早午餐」，售價 125 元，放進早餐套餐類。分別建立下方三個群組，各設下限 1、上限 1，全部套用到這份新套餐。</p>
   <figure className="combo-tree"><b>自由配早午餐　125 元</b>
    <div>{[['主餐','豬排堡','牛肉堡','20'],['副餐','薯餅','雞塊','10'],['飲料','紅茶','鮮奶茶','15']].map(([title,base,up,extra])=><div key={title}><b>{title} · 必選一份</b><span>{base} <em>＋0 元</em></span><span>{up} <em>＋{extra} 元</em></span></div>)}</div>
    <figcaption>每組都有一個不加價的選擇，客人就能用 125 元買到完整套餐。</figcaption>
   </figure>
   <p>這份只提供兩種飲料，請另建「自由配飲料」。直接修改前面的「套餐飲料」，也會影響原本的 95 元套餐。</p>
   <strong>牛肉堡＋雞塊＋鮮奶茶　125 ＋ 20 ＋ 10 ＋ 15 ＝ 170 元</strong>
  </section>
  <section id="stock" className="combo-wide">
   <h2>雞蛋賣完，單點和加購怎麼一起停？</h2>
   <p><b>共用同一批蛋</b>　在「一般」搜尋並選取已有的「荷包蛋」，保留單點類別。用同一筆品項，設定售完時單點和加購會一起停止供應。</p>
   <p><b>有留蛋給套餐</b>　另建不單獨販售的「加購荷包蛋」，只放進加購群組。兩筆要分開設售完，補貨後也要分開恢復。</p>
   <p>必選飲料全部售完時，客人可能無法完成點餐。先補上可供應的替代選項，或暫停供應這份套餐。<a href={url('editing','shared-item')}>查看共用品項設定</a></p>
  </section>
  <section id="verify" className="combo-wide">
   <h2>上架前，照這四筆試點</h2>
   <p>從顧客端選對門市和早餐時段，逐筆看餐點小計，不含其他費用或優惠。核對完清空購物車即可，不必送出訂單。</p>
   <div className="combo-verify"><ul>{[['豬排堡配紅茶，不加料','95'],['改選鮮奶茶，只拿一杯','110'],['鮮奶茶、加蛋和起司','135'],['自由配選牛肉堡、雞塊、鮮奶茶','170']].map(([meal,price])=><li key={price}><Check size={18} aria-hidden="true"/>{meal}<b>{price} 元</b></li>)}</ul><Customer view="cart"/></div>
   <p>再試一次不選飲料，確認系統要求補選。若不加蛋就卡住，檢查加購群組的下限是否設成 1。</p>
   <p>欄位名稱依後台版本而異。由總部或 POS 同步菜單的門市，先確認更新來源。<a href={url('editing','levels')}>回到五層菜單圖解</a>　<a href={url('menuBatch')}>請客服協助修改</a></p>
  </section>
 </div>
 </ShortArticle>
}
