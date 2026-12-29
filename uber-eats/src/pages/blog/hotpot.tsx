import {articles,image,url} from '../../site';
import {ShortArticle} from '../../shared/short-article';

import {Handoff,OptionIndex,Shot as Enlarge} from './menu-options';
import {PotTrial} from './bowl-trial';

const sections=[['trial','試配一鍋'],['base','基本鍋價'],['meat','換肉補差額'],['sides','菜盤與主食'],['broth','湯底升級'],['extras','額外加購'],['check','核對小計']];
const pictures={
 item:[1190,'個人涮涮鍋放在個人鍋物類，價格 200 元。','餐點價格填 200 元，說明寫清楚包含哪些配餐。'],
 extras:[896,'肉品選擇的價格分頁，豬肉片填 0，牛肉片填 10。','看右側綠框。這一組只填換肉要補的差額。'],
 meat:[646,'顧客選牛肉片，加 10 元，合計 210 元。','客人選牛肉片，這鍋有一份牛肉，沒有豬肉。'],
 sides:[1016,'已選全蔬菜盤與冬粉，小計仍為 210 元。','菜盤和主食各點一次，兩組都包含在鍋價內。'],
 broth:[1014,'選麻辣湯加 20 元，勾凍豆腐加 15 元，小計 245 元。','湯底必選，下面的額外加購可以整組跳過。'],
 cart:[902,'牛肉、全蔬菜盤、冬粉、麻辣湯和凍豆腐，餐點小計 245 元。','對照每一行加價，再看最下方的餐點小計。']
} as const;
function Shot({name}:{name:keyof typeof pictures}){
 const [height,alt,note]=pictures[name];
 const label=name==='item'||name==='extras'?'商家後台設定':'顧客點餐畫面';
 const src=image('menu/hotpot/'+name+'.webp');
 return <figure className="tea-shot">
  <div>{label}</div>
  <Enlarge src={src} label={label} alt={alt}>
   <img src={src} width="780" height={height} loading="lazy" alt={alt}/>
  </Enlarge>
  <figcaption>{note}</figcaption>
 </figure>
}
export default function Hotpot(){
 return <ShortArticle page="hotpot" visual={<figure className="column-photo"><img src={image(articles.hotpot.cover)} width="1050" height="700" alt="個人涮涮鍋搭配白飯和肉片"/><figcaption>餐點照片與價格均為教學示意。</figcaption></figure>} lead={<>
  <p>200 元的個人鍋已含一盤豬肉。換成牛肉只補 10 元，保留豬肉再加一盤牛肉則加 90 元。</p>
  <nav className="option-quick" aria-label="火鍋設定快速查找"><a href="#trial">試配一鍋 ↓</a><a href="#meat">換肉怎麼填 ↓</a></nav>
 </>}>
 <Handoff example="基本鍋包含哪些配餐、換肉和加購各收多少"/>
 <div className="option-tutorial">
 <OptionIndex items={sections}/>
 <div className="tea-guide bowl-guide">
  <section id="trial">
   <h2>換一盤，還是多一盤？</h2>
   <p>前四組必選，加購可不選。換成牛肉後，再勾「加牛肉」，看廚房要出幾盤。</p>
   <PotTrial/>
   <p className="demo-tip">換肉只改套餐內的那一盤。想保留豬肉再多一盤牛肉，肉品請選豬肉片，另外勾選「加牛肉」。</p>
  </section>
  <section id="base">
   <h2>先建一個「個人涮涮鍋」</h2>
   <div className="tea-pair"><div>
    <p>店家上線後，<a href={url('backend','login')}>登入商家後台</a>，進入「價目表」→「餐點」，先搜尋品名，沒有再按「＋新增餐點」。</p>
    <p>輸入名稱和 200 元，選「個人鍋物」類別，確認這個類別已放進全日菜單，再儲存。</p>
    <p className="tea-note"><b>餐點說明可以這樣寫</b><br/>含一份肉品、一份菜盤、一份主食及一種湯底。換牛肉加 10 元，換麻辣湯加 20 元。</p>
    <p>到「自訂項目」建立下列群組。每一組都要在「新增至商品」勾選「個人涮涮鍋」並儲存。</p>
   </div><Shot name="item"/></div>
   <dl className="tea-plan">
    <div><dt>套餐內含</dt><dd>肉品、菜盤、主食、湯底分成四組。每組下限 1、最大數量 1。</dd><dd>各必選 1 項</dd></div>
    <div><dt>額外加購</dt><dd>加牛肉和凍豆腐另建一組。下限 0、最大數量 2，每種限一份。</dd><dd>可選 0～2 項</dd></div>
   </dl>
  </section>
  <section id="meat">
   <h2>肉品必選一份，換牛肉只加 10 元</h2>
   <p>打開「肉品選擇」的「編輯項目」，在「一般」加入豬肉片、牛肉片。切到「價格」，豬肉片填 <b>0</b>，牛肉片填 <b>10</b>，再儲存。</p>
   <div className="tea-pair"><Shot name="extras"/><Shot name="meat"/></div>
   <details><summary>牛肉片單點 90 元，為什麼這裡填 10？</summary>
   <p>200 元已含價值 80 元的豬肉，換成 90 元的牛肉只差 10 元。若在這組填 90，顧客只拿一盤牛肉卻要付 290 元。共用單點品項時，請在<a href={url('editing','option-price')}>群組的價格分頁</a>設定差額，保留原來的單點價。</p></details>
  </section>
  <section id="sides">
   <h2>菜盤和主食分兩組，客人各挑一樣</h2>
   <div className="tea-pair"><div>
    <p><b>菜盤選擇</b>　加入「經典菜盤」和「全蔬菜盤」，兩項都填 0 元。</p>
    <p><b>主食選擇</b>　加入「白飯」和「冬粉」，兩項也都填 0 元。</p>
    <p>如果四樣混在一組讓客人選兩樣，就可能收到「白飯＋冬粉」，卻不知道要出哪一份菜盤。</p>
    <p className="tea-note">接著剛才的牛肉鍋，選全蔬菜盤和冬粉，小計仍是 <b>210 元</b>。</p>
   </div><Shot name="sides"/></div>
  </section>
  <section id="broth">
   <h2>換麻辣湯加 20 元，加料另外勾</h2>
   <div className="tea-pair"><div>
    <p>「湯底選擇」放昆布湯 0 元、麻辣湯 20 元。牛肉鍋配昆布湯是 210 元，換麻辣湯就變成 <b>230 元</b>。</p>
    <p>接著另外建立「額外加購」，也套用到個人涮涮鍋。放入凍豆腐 15 元和加一份牛肉片 90 元。</p>
    <p>下限填 <b>0</b>、最大數量填 <b>2</b>，每種限一份。「預設數量」都填 0，讓客人自己決定要不要加。</p>
    <p className="tea-note">這次只勾凍豆腐，230 ＋ 15 ＝ <b>245 元</b>。</p>
   </div><Shot name="broth"/></div>
  </section>
  <section id="extras">
   <h2>同樣選牛肉，廚房要出幾盤？</h2>
   <p>以下都配昆布湯，不加凍豆腐。看「肉品選擇」決定第一盤，再看「額外加購」有沒有第二盤。</p>
   <div className="bowl-cost"><div><b>換成牛肉</b><span>肉品選牛肉 ＋10</span><span>不加購</span><span>牛肉一盤，共 210 元</span></div><div><b>多一盤牛肉</b><span>肉品選豬肉 ＋0</span><span>加購牛肉 ＋90</span><span>豬、牛各一盤，共 290 元</span></div></div>
   <details><summary>如果客人要兩盤牛肉呢？</summary><p>「肉品選擇」選牛肉片，再勾「加一份牛肉片」。200 ＋ 10 ＋ 90 ＝ 300 元。保留肉品必選一份的規則，就能避免客人用換肉差價多買一盤。</p></details>
  </section>
  <section id="check">
   <h2>核對基本鍋與升級後的小計</h2>
   <div className="tea-pair"><div>
    <div className="bowl-ticket"><b>先試基本鍋</b><p>豬肉片、經典菜盤、白飯、昆布湯，不加購。</p><strong>200 元</strong></div>
    <div className="bowl-ticket"><b>再試這篇的搭配</b><p>基本鍋 200 ＋ 換牛肉 10 ＋ 換麻辣湯 20 ＋ 凍豆腐 15。全蔬菜盤、冬粉都不加價。</p><strong>245 元</strong></div>
    <p>每次只留一鍋，數量選 1。核對餐點小計就好，不用送出訂單。若沒加料卻多收錢，先檢查加購的預設數量。</p>
   </div><Shot name="cart"/></div>
   <p className="tea-note">想讓客人完全自選配料？<a href={url('luwei')}>看滷味分碗計價</a>。需要一次修改多款鍋物？<a href={url('menuBatch')}>看菜單客服寄信範例</a>。</p>
  </section>
 </div>
 </div>
 </ShortArticle>
}
