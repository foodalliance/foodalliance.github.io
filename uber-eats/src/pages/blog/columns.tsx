import {articles,image,url} from '../../site';
import {OptionIndex,Handoff,Shot,TeaTrial} from './menu-options';
import {LineLink} from '../../shared/contact';
import {ShortArticle} from '../../shared/short-article';

function Cover({page,alt}:{page:'teaOptions'|'lunchRush';alt:string}){
 const story=articles[page];
 return <figure className="column-photo"><img src={image(story.cover)} width={story.width} height={story.height} alt={alt}/></figure>
}

export function LunchRush(){
 return <ShortArticle page="lunchRush" headline={<>午餐尖峰，怎麼<br/>兼顧現場和外送？</>} visual={<Cover page="lunchRush" alt="便當店員在備餐檯前查看平板，桌上放著兩份便當"/>} lead={<>
  <p>只有一筆來不及，先看能否延長這筆的備餐時間。忙碌模式和暫停接單只影響新單，已接的單仍要出餐。營業中暫停接單會影響上線率。</p>
  <div role="group" className="rush-choices" aria-label="依目前情況查看前台接單教學">
   <a href={url('operations','single-delay')}>只有一筆來不及<span>查看單筆加時</span></a>
   <a href={url('operations','busy')}>還能接，但要多等<span>看忙碌模式</span></a>
   <a href={url('operations','busy')}>暫時接不下新單<span>看暫停接單教學</span></a>
  </div>
 </>}>
  <div className="column-body rush-body">
   <h2>看最早那張單，還在等什麼？</h2>
   <p>便當店的雞腿已經炸好，卻有好幾張單等著裝盒。這時多炸一批也沒用。讓裝飯、夾菜的人專心裝盒，請另一位夥伴接手核單和裝袋。</p>
   <dl>
    <div><dt>主餐還在鍋裡</dt><dd>先對照現場和外送的單子，確認還缺幾份雞腿、幾份排骨。如果兩樣常搶同一口鍋，記下哪一道最常讓其他單跟著等。</dd></div>
    <div><dt>主餐好了，便當還沒裝好</dt><dd>只有一個人顧攤時，把餐盒、盒蓋、餐具和袋子按使用順序排在手邊。裝完一張單就對一次品項和份數，再換下一張。</dd></div>
    <div><dt>餐點裝好了，取餐時卻找不到</dt><dd>把「待核對」和「可取餐」分兩區，訂單編號朝外。同一筆有兩袋，就在兩袋都寫上同一個單號，再分別標「第 1 袋／共 2 袋」和「第 2 袋／共 2 袋」。</dd></div>
   </dl>
   <h2>每天中午都塞單，怎麼調整？</h2>
   <p>臨時來了團體訂單，忙完記得確認接單狀態。如果每到午餐都在等炸鍋，可以試著把耗時的餐點移到離峰，午餐保留能準時做完的品項。</p>
   <a className="rush-link" href={url('editing','hours')}>查看菜單與品項供應時段設定</a>
   <h2>下次午餐，怎麼看有沒有改善？</h2>
   <p>挑最忙的 15 分鐘，記下<strong>最多積了幾張單、等最久的那張花了幾分鐘、有沒有漏餐</strong>。下週同一天、同一時段，如果來客量差不多，就只改一件事，例如把核單和裝盒分給兩人。</p>
   <p>如果積單變少、等待縮短，漏餐也沒增加，就保留這個分工。若出餐快了卻常漏拿第二袋，先回頭檢查袋數標記和取餐區。</p>
   <aside className="rush-assist">
    <h3>想幫新分店申請外送？</h3>
    <p>告訴專員原店名、新分店地區和預計開幕日，了解加入 Uber Eats 的流程與所需資料。</p>
    <LineLink intent="signup">加 LINE 申辦新分店</LineLink>
   </aside>
  </div>
 </ShortArticle>
}
const teaShots={
 group:['tea/group',1080,'溫度選項群組，綠框標出新增至商品。','按「新增至商品」，勾選珍珠鮮奶茶。'],
 rules:['combo/rules',1010,'數量下限 1、最大數量 1，選擇多項關閉。','溫度、甜度分開設，兩組都填 1 和 1。'],
 taste:['tea/taste',1130,'溫度選少冰、甜度選半糖，兩個必填欄都已打勾。','選好少冰、半糖，這杯仍是 60 元。'],
 extras:['tea/extras',896,'價格分頁，珍珠再加一份 10 元，加布丁 15 元。','右側填加料費，不要把整杯飲料的錢再算一次。'],
 add:['tea/add',744,'客人只勾選珍珠再加一份，加 10 元，總額 70 元。','客人勾選一份，連同原本的珍珠共兩份。'],
 optional:['combo/optional',1002,'數量下限 0、最大數量 2，選擇多項關閉。','可以不加，也能加一份珍珠和一份布丁。'],
 cart:['tea/cart',722,'購物車顯示一杯珍珠鮮奶茶、少冰、半糖、珍珠再加一份，小計 70 元。','核對品名、口味和加料後，確認小計是 70 元。']
} as const;
function TeaShot({shot}:{shot:keyof typeof teaShots}){
 const [path,height,alt,note]=teaShots[shot];
 const customer=shot==='taste'||shot==='cart'||shot==='add';
 return <figure className="tea-shot">
  <div>{customer?'顧客點餐畫面':'商家後台設定'}</div>
  <Shot src={image('menu/'+path+'.webp')} label={customer?'顧客點餐畫面':'商家後台設定'} alt={alt}>
   <img src={image('menu/'+path+'.webp')} alt={alt} width="780" height={height} loading="lazy"/>
  </Shot>
  <figcaption>{note}</figcaption>
 </figure>
}
const teaSections=[['setup','建立選項'],['taste','冰量與甜度'],['nested','先選冷熱'],['toppings','加料與價格'],['shared','共用群組'],['check','核對小計']];
export function TeaOptions(){
 return <ShortArticle page="teaOptions" visual={<Cover page="teaOptions" alt="多款手搖飲與茶飲"/>} lead={<>
  <p>熱飲不用選冰量，半糖不加價。用一杯 60 元的珍珠鮮奶茶，試試怎麼選冷熱、調甜度和加料。</p>
  <nav className="option-quick" aria-label="常用飲料設定"><a href="#nested">試選冰飲或熱飲 ↓</a><a href="#toppings">設定加料 ↓</a></nav>
 </>}>
 <Handoff example="可選的冰量、甜度和加料價格"/>
 <div className="option-tutorial">
 <OptionIndex items={teaSections}/>
 <div className="tea-guide">
  <section id="setup">
   <h2>一杯飲料，分成三組選項</h2>
   <p>店家上線後，在<a href={url('backend','login')}>商家後台</a>的「價目表」找到「珍珠鮮奶茶（大杯）」。新建時填 60 元，放進「飲料類」。說明寫「含一份珍珠，可做冰飲或熱飲」。</p>
   <dl className="tea-plan">
    <div><dt>溫度選項</dt><dd>正常冰、少冰、微冰、去冰、熱飲</dd><dd>必選 1 項</dd></div>
    <div><dt>甜度選項</dt><dd>正常糖、半糖、微糖、無糖</dd><dd>必選 1 項</dd></div>
    <div><dt>加料選項</dt><dd>珍珠再加一份、加布丁</dd><dd>可選 0～2 項</dd></div>
   </dl>
   <details><summary>第一次設定？看怎麼把群組加到飲料</summary>
    <div className="tea-pair"><div><p>到「自訂項目」按「建立自訂項目」，先取名「溫度選項」。</p>
    <p>按「編輯選項」（部分畫面稱「編輯項目」），在「一般」搜尋已有的選項，找不到才建立新的。到「價格」把每個溫度設成 0 元。</p>
    <p>回到群組，在「自訂規則」設定可選數量，再用「新增至商品」勾選珍珠鮮奶茶並儲存。甜度和加料各建一組，同樣套用到這杯飲料。</p>
    <p><a href={url('editing','levels')}>看菜單、類別、餐點和選項的關係</a></p></div><TeaShot shot="group"/></div>
   </details>
  </section>
  <section id="taste">
   <h2>做法一｜熱飲和冰量放在同一組</h2>
   <p>最簡單的做法是把「熱飲」和各種冰量放在同一組。客人選了熱飲，就不能同時選少冰。甜度另外選，冷熱都能調。</p>
   <p>兩組的「數量下限」和「最大數量」都填 <b>1</b>，關閉「選擇多項」。每個選項的加價和預設數量都填 <b>0</b>，讓客人自己選。</p>
   <div className="tea-pair"><TeaShot shot="rules"/><TeaShot shot="taste"/></div>
   <p className="tea-note"><b>只賣冰飲的檸檬茶</b>　另外建「冰塊選項」，只放正常冰、少冰、微冰、去冰。別把共用群組裡的「熱飲」刪掉。</p>
  </section>
  <section id="nested">
   <h2>做法二｜先選冷熱，冰飲再選冰量</h2>
   <p>如果後台能在個別選項下新增群組，可以把上面的溫度設定改成兩層。兩種做法擇一，避免客人選兩次冰量。</p>
   <TeaTrial/>
   <details><summary>多層選項怎麼設？找不到功能怎麼辦？</summary>
   <div className="tea-branch"><b>冷熱選擇 · 二選一</b><div><div><b>冰飲</b><span>再選冰量</span><small>正常冰／少冰／微冰／去冰</small></div><div><b>熱飲</b><span>跳過冰量</span><small>直接選甜度</small></div></div></div>
    <p>另建「冷熱選擇」，只放「冰飲」和「熱飲」，必選一項。再建「冰塊選項」，也必選一項。</p>
    <p>在「冷熱選擇」裡打開「冰飲」這個選項的設定。若能加上子群組，將「冰塊選項」只加在冰飲下面。熱飲不用加，甜度仍套用在整杯飲料。</p>
    <p>把這杯原本的「溫度選項」換成「冷熱選擇」。若冰量已經單獨套用到整杯，取消這杯的冰量關聯，保留其他品項的設定。</p>
    <p>若無法新增子群組，沿用<a href="#taste">冷熱冰量合併的做法</a>，或分開建立冰、熱兩個品項。由總部或 POS 同步菜單的店家，先確認要在哪裡改。</p>
   </details>
  </section>
  <section id="toppings">
   <h2>已含珍珠，怎麼標示加購？</h2>
   <p>把選項寫成「珍珠再加一份」，客人才知道多付 10 元會拿到第二份。想讓客人也能加布丁，就在同一組加入「加布丁」，設 15 元。</p>
   <p>在「加料選項」切到「價格」填加購金額。「預設數量」都填 <b>0</b>，再到「自訂規則」設下限 <b>0</b>、最大數量 <b>2</b>，關閉「選擇多項」，讓每種料最多加一份。</p>
   <div className="tea-pair"><TeaShot shot="extras"/><TeaShot shot="add"/></div>
   <details><summary>只能選一種料，或同一種料想加兩份？</summary>
    <div className="tea-pair"><div><p><b>珍珠、布丁最多選一種</b>　把最大數量改為 1。下限維持 0，才能不加料。</p>
     <p><b>同一種料可以加兩份</b>　最大數量設 2，開啟允許重複選取的設定。這會影響整組，若只有珍珠能重複加，請把它獨立成一組。</p>
     <p>原本已有一份珍珠，再多選兩份就是三份。若每份加 10 元，這杯要收 80 元。</p><p>下圖是每一種料限加一份的設定，適合珍珠和布丁各加一份。</p></div><TeaShot shot="optional"/></div>
   </details>
  </section>
  <section id="shared">
   <h2>改一杯，其他飲料也跟著變？</h2>
   <p>編輯共用群組會影響套用它的飲料。先看「新增至商品」勾了哪些品項，只有一杯要改，就另建一組，換掉這杯原本的群組。</p>
   <dl className="tea-plan">
    <div><dt>紅茶、鮮奶茶</dt><dd>兩杯的甜度選項和規則都一樣</dd><dd>共用甜度</dd></div>
    <div><dt>固定甜度果茶</dt><dd>說明寫「甜度固定」，不用再讓客人選</dd><dd>不設甜度</dd></div>
    <div><dt>含糖茶底</dt><dd>若只能不再加糖，選項寫「不另外加糖」</dd><dd>另建一組</dd></div>
   </dl>
  </section>
  <section id="check">
   <h2>上架後，試點到購物車就好</h2>
   <div className="tea-pair"><div><p>每次只留一杯，先看餐點小計，不含運費或優惠。試完移除即可，不用送出訂單。</p>
    <ul><li>少冰、半糖，不加料<b>60 元</b></li><li>熱飲、無糖，不加料<b>60 元</b></li><li>少冰、半糖，珍珠再加一份<b>70 元</b></li><li>珍珠和布丁各加一份<b>85 元</b></li></ul></div>
    <TeaShot shot="cart"/></div>
   <details><summary>試點時卡住、金額不對，先查哪裡？</summary>
    <p><b>沒選甜度也能加入購物車</b>　先確認甜度組有套用，再看下限是否為 1、有沒有預選口味。</p>
    <p><b>不加料就無法點餐</b>　檢查加料的下限是否誤填 1。預設數量填 0，不代表下限也是 0。</p>
    <p><b>熱飲還要選冰量</b>　檢查冰塊群組是否直接套用到整杯。多層做法只放在冰飲下。</p>
    <p><b>沒選就多收錢</b>　先看購物車多了哪一項，再檢查該選項的預設數量與群組價格。</p>
   </details>
   <p className="tea-note">要一次改很多杯？<a href={url('menuBatch')}>複製菜單客服範例信</a>。想把飲料放進套餐？<a href={url('combo','upgrade')}>看換飲料只收差額的做法</a>。</p>
  </section>
 </div>
 </div>
 </ShortArticle>
}
