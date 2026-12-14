import {articles,image,url} from '../../site';
import {ShortArticle} from '../../shared/short-article';

function Cover({page,alt}:{page:'teaOptions'|'lunchRush';alt:string}){
 const story=articles[page];
 return <figure className="column-photo"><img src={image(story.cover)} width={story.width} height={story.height} alt={alt}/></figure>
}

export function LunchRush(){
 return <ShortArticle page="lunchRush" visual={<Cover page="lunchRush" alt="便當店在備餐區查看接單平板"/>} lead={<>
  <p>中午十二點，外送單和現場單一起來。先看一眼廚房，到底是雞腿還在炸、便當等著裝盒，還是餐點已經做好卻找不到袋子？三種情況，處理方式都不同。</p>
  <p>下個午餐時段，挑最忙的 15 分鐘，看看訂單最常停在哪一步。</p>
 </>}>
  <div className="column-body">
   <h2>先找出哪一步讓下一張單停下來</h2>
   <p>假設你賣的是便當，同一位夥伴負責裝飯、夾菜和打包。桌上已經擺滿剛炸好的雞腿，卻還有好幾張單等著裝盒。這時候多炸一批雞腿也無法加快出餐，先找人分擔裝袋、核單才有幫助。</p>
   <dl>
    <div><dt>還在等主餐</dt><dd>若同一口鍋同時要炸排骨和雞腿，先記下哪些品項常互相耽擱。可考慮把製作時間較長的品項改到離峰時段供應。</dd></div>
    <div><dt>主餐做好，還沒裝盒</dt><dd>把餐盒、盒蓋和餐具放在同一側，尖峰時段分開裝盒與核單工作。人手少時，先整理最常用的包材。</dd></div>
    <div><dt>餐點裝好，找不到哪一袋</dt><dd>將待核對與可取餐的袋子分區，讓訂單編號朝外。遇到多袋的訂單，標記總袋數，避免漏拿。</dd></div>
   </dl>
   <h2>今天突然忙，還是每天都忙？</h2>
   <p>今天臨時來了團體訂單，還能接新單但需要多一點時間，可以先看<a href={url('operations','busy')}>忙碌模式與暫停接單的差別</a>。若每週特定時段都遇到同樣情況，可以<a href={url('editing','hours')}>分開設定菜單或品項的供應時段</a>，保留當下做得來的餐點。</p>
   <h2>用下一次午餐時段驗證</h2>
   <p>先只改一件事，例如把核單和裝袋分開。找一個星期、時段和來客量相近的午餐班，比對積壓最多時有幾張單、最久一張等了幾分鐘，也看漏餐有沒有變多，再決定是否保留新做法。</p>
  </div>
 </ShortArticle>
}
export function TeaOptions(){
 return <ShortArticle page="teaOptions" visual={<Cover page="teaOptions" alt="珍珠鮮奶與水果茶飲品示意"/>} lead={<>
  <p>客人選了「珍珠鮮奶茶」，又看到「加珍珠」的選項。他想知道，原本就有珍珠嗎？再按一次會拿到雙份嗎？</p>
  <p>可以先從這一杯下手。把原本就有的內容寫清楚，再讓客人選擇要改變的部分。</p>
 </>}>
  <div className="column-body">
   <h2>先寫出一杯完整的飲料</h2>
   <p>假設店裡這杯固定是大杯、只做冷飲，售價已含一份珍珠。餐點說明可以寫「大杯冷飲，含一份珍珠。想要雙份，可再加購一份。」這樣客人看到加料區，就知道自己買到的是什麼。</p>
   <dl>
    <div><dt>甜度｜必選一項</dt><dd>正常糖、半糖、微糖、無糖。只列店內實際能做的選項。如果茶底本身有糖，記得說明「不另外加糖」的意思。</dd></div>
    <div><dt>冰量｜必選一項</dt><dd>正常冰、少冰、去冰。若同款也賣熱飲，避免讓選了熱飲的客人還必須選冰量。可以將冷熱飲分開，或依後台可用功能設定對應選項。</dd></div>
    <div><dt>加料｜可不選</dt><dd>寫「珍珠再加一份」，比只寫「珍珠」更清楚。加購金額要和實際售價一致，也要確認不加料時可以繼續點餐。</dd></div>
   </dl>
   <h2>共用同一組選項前，先看有沒有例外</h2>
   <p>純茶可以做無糖，固定甜度的果茶卻不一定可以。兩杯若共用同一組甜度，改一個選項可能連帶影響另一杯。先列出固定口味，再決定哪些餐點共用。可參考<a href={url('editing','modifiers')}>甜度、冰量和加料的設定步驟</a>。</p>
   <h2>站在客人的角度，分兩次試選</h2>
   <p>第一次只選甜度和冰量，確認不加料也能放入購物車。第二次選「珍珠再加一份」，看看品名、加購內容和合計金額是否符合預期。檢查到購物車即可，不用送出訂單。</p>
  </div>
 </ShortArticle>
}
