import {articles,image,url} from '../../site';
import {ShortArticle} from '../../shared/short-article';
import {OptionIndex,Handoff,Shot,ComboTrial} from './menu-options';
import {Check} from 'lucide-react';

const topics=[['fixed','內容固定'],['choice','飲料任選'],['upgrade','加價換飲料'],['extras','加蛋或起司'],['mix','自由配餐'],['stock','共用與售完'],['verify','核對小計']];
const settings={
 item:[1190,'編輯品項','早餐套餐類別中的香煎豬排堡套餐，每份 95 元，附一杯固定冰紅茶。','售價填整份 95 元，飲料和份量寫在說明裡。'],
 rules:[1010,'套餐飲料','自訂規則的數量下限和最大數量都是 1，選擇多項已關閉。','下限 1 不能略過，最大數量 1 就只選一杯。'],
 price:[1104,'套餐飲料','價格分頁中紅茶、綠茶和美式咖啡加價都是 0，鮮奶茶單點 45 元，換購加 15 元。','左側是單點價 45 元，右側只填要補的 15 元。'],
 extras:[896,'套餐加購','價格分頁中荷包蛋加購 15 元、起司片加購 10 元。','兩樣都選就加 25 元，都不選就不加價。'],
 optional:[1002,'套餐加購','數量下限 0、最大數量 2，選擇多項已關閉。','可以不加，也能各加一份。關閉「選擇多項」，同一樣就不能重複選。']
} as const;
function Setting({view}:{view:keyof typeof settings}){
 const [height,name,alt,caption]=settings[view];
 return <figure className="combo-setting">
  <div className="combo-label">商家後台設定<small>{name}</small></div>
  <Shot src={image('menu/combo/'+view+'.webp')} label={'商家後台設定｜'+name} alt={alt}>
   <img src={image('menu/combo/'+view+'.webp')} width="780" height={height} loading="lazy" alt={alt}/>
  </Shot>
  <figcaption>{caption}</figcaption>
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
  <div className="combo-label">顧客點餐畫面</div>
  <Shot src={source} label="顧客點餐畫面" alt={alt}>
  <span className="combo-shot">
   <span style={{aspectRatio:'392 / '+(end-start)}}>
    <img src={source} alt={alt} width="784" height="1536" loading="lazy" style={{transform:'translateY(-'+100*start/768+'%)'}}/>
    <span aria-hidden="true" style={{left:100*x/392+'%',top:100*(y-start)/(end-start)+'%',width:100*w/392+'%',height:100*h/(end-start)+'%'}}/>
   </span>
   {total&&<span className="combo-total"><img src={source} alt={'新增 1 份至購物車，'+total+' 元'} width="784" height="1536" loading="lazy"/><span aria-hidden="true"/></span>}
  </span>
  </Shot>
  <figcaption>{note}</figcaption>
 </figure>
}
export default function Combo(){
 return <ShortArticle page="combo" lead={<>
  <p>豬排堡配紅茶賣 95 元，換鮮奶茶要多收 15 元。怎麼讓客人只選一杯，又能另外加蛋？</p>
  <nav className="option-quick" aria-label="常用套餐設定"><a href="#upgrade">換飲料怎麼計價 ↓</a><a href="#extras">設定加購 ↓</a></nav>
 </>} visual={<figure className="column-photo"><img src={image(articles.combo.cover)} width="1050" height="700" alt="香煎豬排堡與冰紅茶各一份"/><figcaption>早餐店範例｜豬排堡＋冰紅茶　95 元</figcaption></figure>}>
 <Handoff example="套餐附什麼、換飲料補多少錢"/>
 <div className="option-tutorial">
 <OptionIndex items={topics}/>
 <div className="combo-guide">
  <section id="fixed">
   <div><h2>固定套餐，建一個餐點就好</h2>
    <p>店家上線後，先<a href={url('backend','login')}>登入商家後台</a>，選對分店。進入「價目表」→「餐點」，搜尋是否已有這份套餐。沒有就按「＋新增餐點」。</p>
    <p>填好名稱和整份售價，選「早餐套餐」類別。說明寫清楚份量和飲料，儲存後確認<a href={url('editing','categories')}>類別已放進早餐菜單</a>。</p>
    <p>不提供替換或加料，到這裡就完成了。附餐若只寫在說明裡，紅茶賣完時記得另行處理這份套餐。</p>
   </div>
   <Setting view="item"/>
   <Customer view="fixed"/>
  </section>
  <section id="choice">
   <div><h2>飲料必選一杯，怎麼避免漏選？</h2>
    <p>把餐點說明改成「豬排堡一份，附飲料任選一杯」。到「自訂項目」建立「套餐飲料」，在「編輯選項」（部分版本稱「編輯項目」）的「一般」加入紅茶、綠茶、美式咖啡和鮮奶茶。</p>
    <p><b>每份套餐必選一杯</b>，在「自訂規則」把「數量下限」和「最大數量」都填 1，關閉「選擇多項」。</p>
    <p>前三種飲料的群組價格各填 0 元。鮮奶茶另加 15 元，<a href="#upgrade">看價格欄位</a>。</p>
    <p>用「新增至商品」勾選香煎豬排堡套餐並儲存。客人要自己選，就讓各杯預設數量維持 0。</p>
   </div>
   <Setting view="rules"/>
   <Customer view="choice"/>
  </section>
  <section id="upgrade">
   <div><h2>換鮮奶茶，價格欄填多少？</h2>
    <p><b>右側填 15 元。</b>這家店的紅茶單點 30 元，鮮奶茶單點 45 元，套餐換飲料只收價差。</p>
    <p>在原本的「套餐飲料」群組按「編輯選項」，在「一般」確認有鮮奶茶，再切到「價格」。找到鮮奶茶那一列，左側保留單點價，右側填入價差並儲存。</p>
    <p>若在換購欄填 45 元，客人只拿到一杯，卻付了兩杯的錢。</p>
    <ComboTrial/>
   </div>
   <Setting view="price"/>
   <Customer view="upgrade"/>
  </section>
  <section id="extras">
   <div><h2>加蛋、加起司，客人也可以都不選</h2>
    <p>另外建「套餐加購」群組，加入荷包蛋和起司片，套用到套餐。和飲料分開設定，客人才能選了紅茶又加蛋。</p>
    <p>「價格」填荷包蛋 15 元、起司片 10 元。「預設數量」都填 0，避免一打開就預選付費品項。<a href={url('editing','options')}>對照三個分頁的位置</a>。</p>
    <p>每種最多一份、可以兩樣都加，就把「數量下限」設為 0、「最大數量」設為 2，關閉「選擇多項」。若只准二選一，把上限改成 1。</p>
    <strong>鮮奶茶加蛋和起司　110 ＋ 15 ＋ 10 ＝ 135 元</strong>
   </div>
   <Setting view="extras"/>
   <Customer view="extras"/>
   <details className="combo-limits"><summary>加購可以不選，也能兩樣都加，規則怎麼填？</summary><Setting view="optional"/></details>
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
   <h2>雞蛋賣完，單點和加購怎麼處理？</h2>
   <p><b>共用同一批蛋</b>　在「一般」搜尋並選取已有的「荷包蛋」，保留單點類別。設定售完後，從顧客端確認單點與套餐加購都已停止供應。</p>
   <p><b>有留蛋給套餐</b>　另建不單獨販售的「加購荷包蛋」，只放進加購群組。兩筆要分開設售完，補貨後也要分開恢復。</p>
   <p>必選飲料全部售完時，客人可能無法完成點餐。先補上可供應的替代選項，或暫停供應這份套餐。<a href={url('editing','shared-item')}>查看共用品項設定</a></p>
  </section>
  <section id="verify" className="combo-wide">
   <h2>上線後，核對這四筆小計</h2>
   <p>從顧客端選對門市和早餐時段，逐筆看餐點小計，不含其他費用或優惠。核對完清空購物車即可，不必送出訂單。</p>
   <div className="combo-verify"><ul>{[['豬排堡配紅茶，不加料','95'],['改選鮮奶茶，只拿一杯','110'],['鮮奶茶、加蛋和起司','135'],['自由配選牛肉堡、雞塊、鮮奶茶','170']].map(([meal,price])=><li key={price}><Check size={18} aria-hidden="true"/>{meal}<b>{price} 元</b></li>)}</ul><Customer view="cart"/></div>
   <p>再試一次不選飲料，確認系統要求補選。若不加蛋就卡住，檢查加購群組的下限是否設成 1。</p>
   <p>欄位名稱依後台版本而異。由總部或 POS 同步菜單的門市，先確認更新來源。<a href={url('editing','levels')}>回到五層菜單圖解</a>　<a href={url('menuBatch')}>請客服協助修改</a></p>
  </section>
 </div>
 </div>
 </ShortArticle>
}
