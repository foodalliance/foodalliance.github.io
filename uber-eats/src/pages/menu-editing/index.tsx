import {useEffect,useState,type ReactNode} from 'react';
import {CalendarClock,ChevronDown,ClipboardList,ImageIcon,Laptop,ListChecks,Plus,ReceiptText,SlidersHorizontal,Tags,Utensils} from 'lucide-react';
import {LineLink} from '../../shared/contact';
import {articles,image,pages,url} from '../../site';
import {LessonGuide, TutorialImage, type Lesson} from '../../shared/tutorial';
import {CopyLesson} from '../../shared/copy-lesson';


const cases=[
 ['combo','早餐套餐','紅茶換鮮奶茶，怎麼加價？'],
 ['teaOptions','手搖飲料','選熱飲後，怎麼跳過冰量？'],
 ['luwei','自選滷味','兩碗不同辣度，怎麼分裝？'],
 ['hotpot','個人火鍋','換肉和加肉，怎麼算？']
] as const;
const shortcuts=[
 {id:'items',label:'新增餐點',icon:Utensils},
 {id:'prices',label:'修改售價',icon:Tags},
 {id:'photos',label:'更換照片',icon:ImageIcon},
 {id:'option-price',label:'加購價格',icon:SlidersHorizontal},
 {id:'hours',label:'供應時段',icon:CalendarClock},
 {id:'drinks',label:'冰量甜度',icon:ListChecks}
];

function GuideImage({file,caption,alt}:{file:string;caption:string;alt:string}){
 return <TutorialImage staticImage file={'menu/brunch/'+file+'.webp'} caption={caption} alt={alt}/>
}
function More({id,title,children}:{id?:string;title:string;children:ReactNode}){
 return <details className="brunch-more" id={id}><summary>{title}<Plus size={19} aria-hidden="true"/></summary>{children}</details>
}
const checks=[
 ['早餐、午餐各看一次','早餐看得到早餐套餐，午餐換成午餐套餐。兩個時段都找得到漢堡、飲料和單點荷包蛋。'],
 ['漢堡可以不加蛋','香煎豬排堡 65 元，加一顆蛋後是 80 元。取消加蛋，應回到 65 元。'],
 ['單點價格沒有跟著變','到單點類找荷包蛋，確認單買一顆仍是 20 元。'],
 ['飲料的選項符合做法','選冰飲能調冰量，選熱飲不用選冰。甜度和冰量都不加價。']
];
function ReviewList(){
 const [done,setDone]=useState<string[]>([]);
 return <div className="editor-review">
  <div className="review-header">
   <span role="status">{done.length===checks.length?'已核對完成':'已核對 '+done.length+' / '+checks.length+' 項'}</span>
   <button type="button" onClick={()=>setDone([])} disabled={!done.length}>清除勾選</button>
  </div>
  {checks.map(([title,detail])=><label key={title}>
   <input type="checkbox" checked={done.includes(title)}
    onChange={e=>setDone(e.currentTarget.checked?[...done,title]:done.filter(t=>t!==title))}/>
   <span><b>{title}</b>{detail}</span>
  </label>)}
 </div>
}

const levels=[
 ['hours','菜單','早餐菜單、午餐菜單'],
 ['categories','類別','漢堡類、飲料類、單點類、套餐類'],
 ['items','餐點','香煎豬排堡，單點 65 元'],
 ['modifiers','自訂項目（群組）','漢堡加購'],
 ['options','自訂項目（選項）','荷包蛋，加購 15 元']
];
const lessons:Lesson[]=[
 {id:'start',level:'',short:'五層圖解',heading:'用一家早午餐店看懂菜單',body:<>
  <p>這家店早上賣早餐套餐，中午換成午餐套餐。兩個時段都賣豬排堡，客人可以加蛋，也能單買荷包蛋。</p><p className="guide-source">以下是依後台介面重製的教學圖。綠框標出操作重點，欄位名稱可能因版本而異。</p>
  <div role="navigation" className="brunch-map" id="levels" aria-label="菜單五個層級">{levels.map(([id,label,example],i)=><a key={id} href={'#'+id}><b>0{i+1}</b><span><strong>{label}</strong><small>{example}</small></span><ChevronDown aria-hidden="true" size={18}/></a>)}</div>
  <p><b>固定套餐做到 03 就可以。</b> 例如豬排堡配紅茶，填好名稱、總價和類別，把份量寫進說明。要讓客人換飲料或加蛋，再看 04 和 05。</p>
  <p>已上架的店家可直接查<a href="#shared-item">共用品項</a>、<a href="#stock">售完與下架</a>或<a href="#help">問題排查</a>。</p>
  <More id="switch-menu" title="第一次登入，從哪裡開始？">
   <div className="lesson-split"><p>用電腦<a href={url('backend','login')}>登入商家後台</a>，確認分店，選「價目表」→「概覽」。點菜單名稱旁的箭頭切換菜單。由總部或 POS 管理的店家，先確認菜單從哪裡同步，避免被覆蓋。</p>
   <GuideImage file="start" caption="切換早餐與午餐菜單" alt="概覽上方的菜單切換欄，早餐及午餐各有一份菜單。"/></div>
  </More>
 </>},
 {id:'hours',level:'01',short:'菜單',heading:'菜單｜設定供應時段',body:<>
  <div className="lesson-split"><div>
   <p>在「價目表」選「菜單」→「＋新增菜單」。填好名稱、供應日和起訖時間，按「儲存」，再建另一份。</p>
   <div className="brunch-hours"><b>早餐菜單<time>07:00–11:00</time></b><b>午餐菜單<time>11:00–14:00</time></b></div>
   <p>如果當下沒有供應中的菜單，即使店家顯示營業中，客人也可能沒東西可點。</p>
  </div><GuideImage file="hours" caption="每天早上 7 點開始，上午 11 點結束" alt="早餐菜單供應日為週一至週日，開始 07:00、結束 11:00。"/></div>
  <More title="整天賣一樣、下午休息，或只有一項限時？">
   <p>品項相同可用一份全日菜單。若午休，可在同一份菜單分兩段供應。只限週五供應的餐點，到該餐點「詳細資訊」調整供應時段，確認落在菜單供應時間內。</p>
   <p>臨時店休請到前台「假日營業時間」設為「全日未營業」。復業前<a href={url('operations','holiday')}>確認店休設定</a>和菜單時段。</p>
  </More>
 </>},
 {id:'categories',level:'02',short:'類別',heading:'類別｜決定放在哪份菜單',body:<>
  <div className="lesson-split"><div>
   <p>在「概覽」點「＋新增」→「新增類別」，輸入「漢堡類」。已有這個類別就點名稱編輯。</p>
   <p>在「應顯示此類別的菜單」勾選<b>早餐菜單、午餐菜單</b>並儲存。飲料類和單點類也都勾兩份。</p>
   <p>套餐類分成「早餐套餐」與「午餐套餐」，各自只勾對應的菜單，早上就不會出現午餐套餐。</p>
  </div><GuideImage file="categories" caption="漢堡類同時勾選兩份菜單" alt="在漢堡類設定中，早餐菜單、午餐菜單都已勾選。"/></div>
  <More title="想把招牌類別排在最前面？"><p>回到「概覽」，切換到要改的菜單，拖曳類別到想要的位置並儲存。<a href={url('menuOrder')}>顧客看到的順序不同？查看自動排序教學</a>。</p></More>
 </>},
 {id:'items',level:'03',short:'餐點',heading:'餐點｜填名稱、價格和類別',body:<>
  <div className="lesson-split"><div>
   <p>先在「餐點」搜尋品名，已有品項就點進去修改。新增時按「＋新增餐點」，至少填好<b>名稱和價格</b>。一般餐點可以先不加選項、產品說明或照片。</p>
   <p><b>單點品項要選類別。</b>香煎豬排堡填 65 元，在「類別」旁按「＋」選「漢堡類」。再建立「荷包蛋」，填 20 元，選「單點類」。分別儲存。</p>
   <p>漏選類別，客人無法直接在菜單找到這個品項。也要確認<a href="#categories">類別已放進對應的菜單</a>。</p>
  </div><GuideImage file="item" caption="香煎豬排堡放進漢堡類" alt="編輯品項示意，香煎豬排堡價格 65 元，漢堡類出現在早餐與午餐菜單。"/></div>
  <p className="lesson-hint"><b>讓客人看懂 65 元包含什麼</b>　搭配一張未加蛋的漢堡實拍照，說明寫「香煎豬排搭配生菜、番茄，可加購荷包蛋 15 元」。照片和說明能幫客人選餐。<a href="#photos">看照片規格與上傳方式</a></p>
  <More id="add-item" title="只供加購，需要選類別嗎？"><div className="lesson-split"><p>不用。先搜尋品名，找不到才按圖中的「＋新增餐點」。例如只供加購的起司片，填好名稱和價格，設為「不單獨販售」。到加購群組加入這個選項，再將群組套用到漢堡即可。</p><GuideImage file="add" caption="先搜尋，再決定是否新增" alt="餐點清單包含香煎豬排堡和荷包蛋，框出新增餐點入口。"/></div></More>
  <More id="prices" title="修改單點售價，會改到加購價嗎？">
   <div className="lesson-split"><div><p>打開「荷包蛋」，在「價格」或「價格及販售方式」填入單點價 20 元並儲存。若外送、自取已分開定價，分別確認各欄。</p>
   <p>若只是要讓漢堡加蛋便宜 5 元，保留這裡的 20 元，改到<a href="#option-price">群組的「價格」分頁填 15 元</a>。改了單點價，也要重新核對各群組的金額。</p></div>
   <GuideImage file="regular" caption="單點荷包蛋的基本售價" alt="荷包蛋位在單點類，價格為每份 20 元。"/></div>
  </More>
  <More id="photos" title="換照片、送審與調整排序">
   <div className="lesson-split"><div><p>點餐點名稱，在相片區新增或更換照片。確認裁切、儲存，若出現「送審」請完成送審。被退件時先看原因，再修圖上傳。</p>
   <p>單品照用清楚的實際份量，避免加字、浮水印與另售配菜。建議橫式 1200 × 960，寬至少 550、高至少 440 像素，長寬各不超過 10,000 像素。JPG、PNG 或 GIF，檔案不超過 10 MB。<a href={url('photos')}>了解餐點拍攝</a>。</p></div><GuideImage file="photo" caption="按「瀏覽檔案」選取餐點照片" alt="香煎豬排堡的瀏覽檔案按鈕和餐點說明欄。"/></div>
   <p>要調整同一類別裡的排列順序，回到「概覽」拖曳品項並儲存。</p>
  </More>
 </>},
 {id:'modifiers',level:'04',short:'群組',heading:'自訂項目（群組）',body:<>
  <div className="lesson-split"><div>
   <h3>客人點漢堡後，要問他什麼？</h3>
   <p>想問「要不要加料？」就到「自訂項目」按「＋建立自訂項目」，命名為「漢堡加購」。已有相同群組，可以直接打開。</p>
   <p>用「新增至商品」選取香煎豬排堡。也可以從餐點的「新增自訂項目」加入群組。接著<a href="#options">填入選項</a>，確認規則後儲存。</p>
   <p>群組要套用到餐點，客人點進去才看得到。只有群組名稱，裡面沒有選項，客人還是無法選擇。</p>
  </div><GuideImage file="group" caption="按「新增至商品」，選擇可加購的漢堡" alt="自訂項目群組包含編輯選項、新增至商品、自訂規則。"/></div>
  <p>同樣的做法也能用在飲料。冰量、甜度各建一組，各選項設 0 元。<a href="#drinks">看冷熱飲怎麼分組</a></p>
  <More id="attach" title="如何確認只有指定的漢堡可以加蛋？"><div className="lesson-split"><p>打開「漢堡加購」→「新增至商品」，只勾需要的漢堡。儲存後逐一確認。如果只想讓其中一款有不同的選擇，可另建群組，避免影響共用設定。</p><GuideImage file="attach" caption="指定套用的漢堡" alt="香煎豬排堡已勾選，田園蔬菜堡未勾選。"/></div></More>
 </>},
 {id:'options',level:'05',short:'選項',heading:'自訂項目（選項）',body:<>
  <p>「漢堡加購」是群組，「荷包蛋」是客人能選的品項。打開群組，按「編輯選項」（部分畫面稱「編輯項目」），再切換上方的三個分頁。</p>
  <div className="lesson-split egg-price" id="option-price">
   <div>
    <h3>一般｜加入已經建好的荷包蛋</h3>
    <p>搜尋「荷包蛋」，選剛才放在單點類、售價 20 元的那一筆。想讓兩邊一起售完，就不要再建立同名品項。</p>
    <h3>價格｜漢堡加蛋只收 15 元</h3>
    <p>切到圖中綠框的<b>「價格」</b>。左側品名下方是原價 20 元，在同一列右側填入<b>15</b>，再儲存。這個價格只套用在「漢堡加購」，單買仍是 20 元。別把折扣差額 5 元填進去。</p>
    <h3>預設數量｜客人一開始選幾顆</h3>
    <p>這家店讓客人自行決定要不要加蛋，所以填 0。若填 1，客人沒有調整時就會預選 1 顆。可選幾顆要另看<a href="#rules">數量規則</a>。</p>
   </div>
   <GuideImage file="price" caption="左側是單點價 20 元，右側填加購價 15 元" alt="上方為一般、價格、預設數量。選取價格分頁，荷包蛋下方為單點 20 元，右側綠框為群組加購價 15 元。"/>
  </div>
  <figure className="price-example"><figcaption><ReceiptText size={22} aria-hidden="true"/>用一份漢堡核對金額</figcaption><dl>
   <div><dt>單買荷包蛋</dt><dd>20 元</dd></div>
   <div><dt>香煎豬排堡</dt><dd>65 元</dd></div>
   <div><dt>漢堡加一顆蛋</dt><dd>65 ＋ 15 ＝ 80 元</dd></div>
  </dl></figure>
  <More id="option-tabs" title="看「一般」和「預設數量」分頁對照圖"><div className="lesson-split"><GuideImage file="general" caption="一般｜搜尋已有的荷包蛋" alt="搜尋荷包蛋，選取原價 20 元的品項。"/><GuideImage file="qty" caption="預設數量｜不預先加蛋" alt="預設數量分頁中荷包蛋設為零。"/></div></More>
 </>},
 {id:'extras',level:'',short:'進階設定',heading:'依店裡的做法調整',body:<>
  <More id="shared-item" title="單點蛋和加購蛋，要一起售完還是分開管？">
   <p><b>共用一筆「荷包蛋」</b>　同一批蛋、希望一起停賣，就在漢堡加購選用原品項。單點 20 元、加購 15 元可以不同。將這筆品項設為售完，單點和加購就會一起停止供應。</p>
   <p><b>分成「荷包蛋」和「加購荷包蛋」</b>　店裡會預留一批蛋給漢堡，就另建「加購荷包蛋」，設為不單獨販售，只放在漢堡加購。兩筆要分別設定售完和恢復供應，名稱分開才容易辨認。</p>
  </More>
  <More id="drinks" title="飲料怎麼分冷熱、冰量和甜度？">
   <p><b>只有冰飲的檸檬茶</b>　套用「冰塊選項」，加入正常冰、少冰、微冰、去冰，各設 0 元。</p>
   <p><b>可冷可熱的紅茶</b>　套用「溫度選項」。簡單做法是把熱飲、正常冰、少冰、微冰、去冰放在同一組，只能選一項。</p>
   <p><b>甜度另建一組</b>　「甜度選項」放正常糖、半糖、無糖，各設 0 元。兩種飲料都能調甜度，就共用這一組。</p>
   <h3>想先選冷熱，再選冰量？</h3>
   <p>若後台支援多層選項，先在「溫度選項」建立冰飲和熱飲。若能在「冰飲」的設定中新增群組，將「冰塊選項」只掛在冰飲下，儲存後試選兩條路徑。</p>
   <div className="drink-path"><b>冰飲 → 再選冰量</b><b>熱飲 → 略過冰量</b></div>
   <p>找不到這個功能時，用上方的單組做法。不要再把冰量設為整杯紅茶都必選，否則選熱飲也會被問冰量。<a href={url("teaOptions","nested")}>看冷熱分流圖與加料設定</a>。</p>
  </More>
  <More id="rules" title="必選、選填、預設數量有什麼差別？">
   <div className="lesson-split"><div><p>到「自訂規則」，用<b>數量下限</b>決定能不能略過，用<b>最大數量</b>限制整組份數。<b>「選擇多項」</b>決定同一選項能不能重複選，例如加兩顆蛋。</p><p>漢堡可不加料，最多選一樣，設 0～1，預設 0。若允許加兩顆蛋，最大數量至少要 2，並允許重複選取。冰量或甜度必選一種，就各設 1～1。</p></div>
   <GuideImage file="rules" caption="加購可略過，最多選一樣" alt="漢堡加購的數量下限為 0，最大數量 1，「選擇多項」已關閉。"/></div>
   <p>必選群組如果沒有足夠的可選品項，顧客可能無法點餐。先檢查供應狀態、份數和重複選取規則。</p>
  </More>
  <More title="套餐含紅茶，換鮮奶茶怎麼加價？"><p>例如早餐套餐 95 元已含一杯紅茶。建立「套餐飲料」群組，設為必選一杯。紅茶設 0 元，鮮奶茶設 15 元。選紅茶仍是 95 元，換鮮奶茶才是 110 元。</p><p>想讓單點飲料保留原價，請在這個群組的<a href="#option-price">「價格」分頁</a>調整。若單點飲料和套餐共用同一品項，還要確認售完後有其他飲料可選。<a href={url('combo','upgrade')}>看換飲料的價格設定圖</a>。</p></More>
  <More id="stock" title="暫時售完、移除或刪除怎麼選？">
   <p><b>今天賣完</b>　打開品項設為「本日售完」，或用<a href={url('operations','availability')}>接單平板管理供應</a>。補貨後確認恢復供應。若設定無限期售完，記得手動恢復。</p>
   <p><b>只取消某個加購</b>　在該群組移除選項。若只有一款漢堡不再提供整組加購，到那款漢堡移除群組。調整共用群組前先看套用了哪些餐點。</p>
   <p><b>永久下架</b>　可先從指定類別移除。若確定所有菜單和群組都不用，再從品項「⋯」選刪除。複製餐點時，記得檢查沿用的選項和價格。</p>
  </More>
 </>},
 {id:'check',level:'',short:'上架檢查',heading:'從客人的角度試點一次',body:<>
  <p>選對門市、供應時段和取餐方式，看到購物車小計就好，不用送出訂單。下方勾選只用來記錄這次檢查。</p><ReviewList/>
 </>},
 {id:'help',level:'',short:'排查與客服',heading:'改完沒生效，怎麼查？',body:<>
  <div className="tutorial-help">
   <details>
    <summary>找不到價目表，或欄位不能修改？<Plus aria-hidden="true"/></summary>
    <p>先核對是否用管理信箱登入正確分店，請管理員檢查<a href={url('backend','help')}>帳號權限</a>。如果店家由總部或 POS 統一更新，向負責窗口確認菜單來源。已申辦的店家不需要重新申請。</p>
   </details>
   <details>
    <summary>整間店暫時忙不過來，要把每道餐點都設售完嗎？<Plus aria-hidden="true"/></summary>
    <p>若只是備餐需要更久，或需要短暫停止接新單，請看<a href={url('operations','busy')}>前台忙碌模式與暫停接單</a>。若只有一項食材用完，處理受影響的餐點和加料即可。</p>
   </details>
   <details>
    <summary>顯示營業中，卻沒東西可以點？<Plus aria-hidden="true"/></summary>
    <p>整份菜單空白，先看<a href="#hours">星期與供應時段</a>、<a href={url('operations','holiday')}>當日店休設定</a>、<a href={url('frontdesk','status')}>前台接單狀態</a>及顧客選的訂購方式。只少一樣餐點，再查該餐點的類別、單獨販售、限時供應與售完狀態。</p>
   </details>
   <details>
    <summary>甜度沒有出現，或客人無法加入購物車？<Plus aria-hidden="true"/></summary>
    <p>打開該餐點，確認<a href="#modifiers">群組已經套用</a>並儲存。再看群組裡有沒有加入選項、每組下限是否大於上限、可選項目是否售完，以及不允許重複時還有幾個選項。套餐也要檢查每一組必選配餐。</p>
   </details>
   <details>
    <summary>只改一杯飲料，其他飲料的加料價也跟著變？<Plus aria-hidden="true"/></summary>
    <p>到「自訂項目」打開加料群組，檢查「新增至商品」中的餐點。若共用同一組，先核對原設定，再為需要不同價格的飲料<a href="#modifiers">另建群組</a>，替換原本的群組。若共用同一個選項，也要核對它的加價。</p>
   </details>
   <details>
    <summary>售價改過又變回去，能查看誰修改嗎？<Plus aria-hidden="true"/></summary>
    <p>若帳號有「查看變更」，從價目表右上方查修改時間、操作者和餐點。也可查看餐點「⋯」中是否有單品變更紀錄。再確認其他分店人員、總部或 POS 最近是否有同步更新。</p>
   </details>
   <details>
    <summary>照片已儲存，客人看到的還是舊照？<Plus aria-hidden="true"/></summary>
    <p>核對分店與餐點，確認有沒有漏按「送審」，再查看審核中或退件提示。若需重傳，請先比對<a href="#photos">照片規格</a>。若已通過仍未更新，附上後台和顧客端截圖請菜單客服協助。</p>
   </details>
  </div>
  <h3 className="menu-support" id="menu-email"><ClipboardList size={22} aria-hidden="true"/>想請客服幫忙改菜單？</h3>
  <p>一次要改很多價格，或不確定怎麼設加購？也可以直接寄 Email 請菜單客服協助。<a href={url('menuBatch')}>看寄信教學與範本 →</a></p>
  <p className="lesson-hint">圖例參考 Uber Eats 台灣商家教學重新繪製。店名、品項、價格與時段皆為示例。功能和欄位名稱依地區、帳號權限及版本而異，若由總部或 POS 管理，以店內的更新流程為準。</p>
 </>},
 {id:'examples',level:'',short:'店型案例',heading:'選一種餐點，看菜單怎麼設',body:<>
  <nav className="case-grid" aria-label="四種菜單設定案例">
   {cases.map(([page,title,question])=><a key={page} href={url(page)}>
    <img src={image(articles[page].cover)} loading="lazy" width={articles[page].width} height={articles[page].height} alt=""/>
    <span><strong>{title}</strong><span>{question}</span></span><ChevronDown aria-hidden="true" size={19}/>
   </a>)}
  </nav>
  <p>還在挑選外送品項？<a href={url('breakfast')}>看早餐店上架建議</a>。客人看到的順序和後台不同？<a href={url('menuOrder')}>檢查餐點排序</a>。</p>
  <p className="lesson-hint"><b>準備開新店或分店？</b> 菜單可以交給專員協助建檔。<LineLink inline intent="signup">加 LINE 找新店申辦專員</LineLink>，或先<a href={url('join')}>了解申辦流程</a>。</p>
 </>}
];

export default function MenuEditing(){
 useEffect(()=>{
  const reveal=()=>{
   const target=document.getElementById(location.hash.slice(1));
   if(target instanceof HTMLDetailsElement && target.matches('.brunch-more')){
    target.open=true;
    target.scrollIntoView({block:'start',behavior:'instant'});
   }
  };
  const repeat=(event:MouseEvent)=>{
   const a=event.target instanceof Element?event.target.closest('a'):null;
   if(a?.hash && a.hash===location.hash && a.pathname===location.pathname)reveal();
  };
  reveal();
  window.addEventListener('hashchange',reveal);
  document.addEventListener('click',repeat);
  return ()=>{window.removeEventListener('hashchange',reveal);document.removeEventListener('click',repeat)};
 },[]);

 return <div className="order-guide menu-editor">
  <section className="tutorial-hero">
   <div className="wrap crumb" aria-label="導覽路徑"><a href={url('home')}>申辦首頁</a><span aria-hidden="true">／</span><a href={url('guides')}>操作教學</a><span aria-hidden="true">／</span><span>菜單編輯</span></div>
   <div className="wrap tutorial-top">
    <div className="tutorial-title">
     <span className="eyebrow"><Laptop size={22} aria-hidden="true"/>Uber Eats Manager</span>
     <h1>商家後台<br/><span>菜單設定全攻略</span></h1>
     <div className="operation-jumps" role="navigation" aria-label="菜單常用功能快速前往">
      {shortcuts.map(item=><a key={item.id} href={'#'+item.id}><item.icon size={21} aria-hidden="true"/>{item.label}<ChevronDown size={17} aria-hidden="true"/></a>)}
     </div>
     <a className="case-jump" href="#examples">看套餐、飲料、滷味、火鍋案例<ChevronDown size={17} aria-hidden="true"/></a>
     <nav className="guide-links" aria-label="菜單教學與協助"><a href="#start">五層圖解</a><a href="#check">上架檢查</a><a href={url('menuBatch')}>請客服改菜單</a></nav>
     <div className="new-shop">尚未申辦？<LineLink inline intent="signup">加 LINE 請專員協助</LineLink></div>
    </div>
    <div className="device-stage">
     <TutorialImage staticImage file={pages.editing.cover} device="backend" caption="早餐菜單與漢堡類的售價" alt="早午餐店菜單示意，漢堡類裡有香煎豬排堡，每份 65 元，田園蔬菜堡每份 55 元。"/>
     <svg className="device-lines" viewBox="0 0 74 78" fill="none" aria-hidden="true"><path d="M12 31 18 7M32 42 55 18M42 62 68 56" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/></svg>
    </div>
   </div>
  </section>
  <LessonGuide lessons={lessons} next="operations" action={lesson=><CopyLesson page="editing" lesson={lesson}/>}/>
 </div>
}
