import {useState, type ReactNode} from 'react';
import {
 CalendarClock, ChevronDown, CircleAlert, ClipboardList, ImageIcon,
 Laptop, Layers, Lightbulb, ListChecks, Plus, ReceiptText, SlidersHorizontal, Tags, Utensils
} from 'lucide-react';
import {pages,url} from '../../site';
import {LessonGuide, TutorialImage, type Lesson} from '../../shared/tutorial';
import {CopyLesson} from '../../shared/copy-lesson';

const folder='menu/editing/';
const shortcuts=[
 {id:'items',label:'新增餐點',icon:Utensils},
 {id:'prices',label:'修改售價',icon:Tags},
 {id:'photos',label:'更換照片',icon:ImageIcon},
 {id:'modifiers',label:'甜度與加料',icon:SlidersHorizontal},
 {id:'hours',label:'供應時段',icon:CalendarClock},
 {id:'help',label:'問題排查',icon:ListChecks}
];

function Tip({title,children,warning=false}:{title:string;children:ReactNode;warning?:boolean}){
 const Icon=warning?CircleAlert:Lightbulb;
 return <aside className={'lesson-note'+(warning?' editor-warning':'')}>
  <Icon size={21} aria-hidden="true"/><p><b>{title}</b>{children}</p>
 </aside>
}

const menuLevels=[
 {name:'菜單',sample:'全日菜單',hint:'設定供應日和時段',icon:CalendarClock,id:'hours'},
 {name:'類別',sample:'鮮奶茶',hint:'決定這一區在哪份菜單顯示',icon:Layers,id:'categories'},
 {name:'餐點',sample:'紅茶拿鐵',hint:'放進鮮奶茶類別，讓客人找到這杯飲料',icon:Utensils,id:'items'},
 {name:'自訂項目（群組）',sample:'冰塊選項',hint:'套用到紅茶拿鐵，讓客人選冰量',icon:SlidersHorizontal,id:'modifiers'},
 {name:'自訂項目（選項）',sample:'正常冰、少冰、微冰、去冰',hint:'客人實際可以選的答案',icon:ListChecks,id:'options'}
];

function MenuLevels(){
 return <ol className="menu-levels" aria-label="從一份菜單找到一杯飲料">
  {menuLevels.map((level,i)=><li key={level.id}>
   <a href={'#'+level.id}>
    <span><i aria-hidden="true">{i+1}</i><level.icon size={18} aria-hidden="true"/>{level.name}</span>
    <strong>{level.sample}</strong><small>{level.hint}</small>
   </a>
  </li>)}
 </ol>
}

function OptionPractice(){
 const [tab,setTab]=useState(1);
 const [included,include]=useState(true);
 const [price,setPrice]=useState(40);
 const [qty,setQty]=useState(0);
 const [sold,sellOut]=useState(false);
 return <div className="option-lab">
  <header><strong>午餐加購</strong><span>互動示意</span></header>
  <div className="practice-tabs" role="group" aria-label="切換編輯項目">
   {['一般','價格','預設數量'].map((label,i)=><button type="button" key={label} aria-pressed={tab===i} onClick={()=>setTab(i)}>{label}</button>)}
  </div>
  <div className="practice-row">
   <div><b>紅茶拿鐵</b><small>單點 60 元</small></div>
   {tab===0?<button type="button" className="practice-add" aria-pressed={included} onClick={()=>include(!included)}>{included?'✓ 已加入':'＋ 加入群組'}</button>:
    !included?<button type="button" onClick={()=>setTab(0)}>回一般加入</button>:
    <div className="practice-step">
     <button type="button" aria-label={tab===1?'降低加購價':'減少預設數量'} disabled={tab===1?price===0:qty===0} onClick={()=>tab===1?setPrice(price-5):setQty(0)}>−</button>
     <b>{tab===1?price+' 元':qty+' 杯'}</b>
     <button type="button" aria-label={tab===1?'提高加購價':'增加預設數量'} disabled={tab===1?price===100:qty===1} onClick={()=>tab===1?setPrice(price+5):setQty(1)}>＋</button>
    </div>}
  </div>
  <div className="practice-hint">{['勾選現有品項。取消加入只會把它移出這個群組。','試著按 ＋ 或 −，觀察單點和加購價格。','這組最多加購一杯。試著切換 0 杯與 1 杯。'][tab]}</div>
  <div className="practice-result" role="status">
   <strong>客人看到的結果</strong>
   <div><span>飲料單點</span><b>{sold?'已售完':'60 元'}</b></div>
   <div><span>午餐加購</span><b>{!included?'未加入群組':sold?'已售完':'＋'+price+' 元'}</b></div>
   {included&&!sold&&<small>{qty?'已預選 1 杯，午餐加 '+price+' 元。':'預設 0 杯，客人自行選購才加價。'}</small>}
  </div>
  <div className="practice-buttons">
   <button type="button" onClick={()=>sellOut(!sold)}>{sold?'恢復供應':'試試設為售完'}</button>
   <button type="button" onClick={()=>{setTab(1);include(true);setPrice(40);setQty(0);sellOut(false)}}>重設範例</button>
  </div>
 </div>
}

function PriceExample(){
 return <figure className="price-example">
  <figcaption><ReceiptText size={22} aria-hidden="true"/>一杯大杯珍珠紅茶拿鐵</figcaption>
  <dl>
   <div><dt>紅茶拿鐵<small>中杯基本價</small></dt><dd>60 元</dd></div>
   <div><dt>換大杯<small>容量加價</small></dt><dd>＋10 元</dd></div>
   <div><dt>加珍珠<small>加料選項</small></dt><dd>＋10 元</dd></div>
   <div><dt>餐點小計</dt><dd>80 元</dd></div>
  </dl>
 </figure>
}

const groupRules=[
 ['甜度','無糖、微糖、半糖','1','1','否'],
 ['冰塊選項','正常冰、少冰、微冰、去冰','1','1','否'],
 ['加料','珍珠、椰果、布丁','0','2','否'],
 ['套餐飲料','紅茶或加價換鮮奶茶','1','1','否'],
 ['任選三入','同口味可選三份','3','3','是']
];

function RulesTable(){
 return <div className="rules-sheet">
  <table aria-label="五種自訂項目的數量限制範例">
   <thead><tr><th scope="col">店家想提供的選擇</th><th scope="col">最少</th><th scope="col">最多</th><th scope="col">可重複</th></tr></thead>
   <tbody>{groupRules.map(([label,choices,min,max,repeat])=><tr key={label}>
    <th scope="row">{label}<small>{choices}</small></th>
    <td>{min}</td><td>{max}</td><td>{repeat}</td>
   </tr>)}</tbody>
  </table>
 </div>
}

const checks=[
 ['找得到餐點','選對分店、取餐方式和時間，在「鮮奶茶」裡找到紅茶拿鐵。核對照片、容量與售價。'],
 ['必選不能漏，選填能略過','先不選甜度，確認系統會提醒。選好甜度、冰量和杯型，不加料也應能加入購物車。'],
 ['小計沒有重複加價','中杯不加料應為 60 元。改成大杯加珍珠，單杯餐點小計應為 80 元。移除珍珠後應為 70 元。'],
 ['其他商品也沒被改錯','再打開一杯共用加料群組的飲料。若有不同菜單或自取服務，也各看一次。檢查完移除購物車裡的測試品項。']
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

const lessons:Lesson[]=[
 {id:'start',short:'找到菜單',heading:'從哪裡開始改菜單？',body:<>
  <div className="lesson-split">
   <ol className="how-to">
    <li><strong>用電腦登入商家後台</strong><p>使用有管理權限的信箱<a href={url('backend','login')}>登入 Uber Eats Manager</a>，核對左上方店名和分店。平板的接單帳號用途不同。</p></li>
    <li><strong>點「價目表」→「概覽」</strong><p>有些版本顯示「菜單」和「總覽」。點菜單名稱旁的箭頭切換早、午餐，或在搜尋欄輸入品名，點餐點就能編輯。</p></li>
   </ol>
   <TutorialImage file={folder+'switch-menu.png'} focus={[.36,.26]} caption="切換菜單與快速新增" alt="概覽頁左上方可切換菜單，搜尋列右邊有「＋新增」按鈕。"/>
  </div>
  <Tip title="有串接 POS 或由總部管菜單嗎？" warning>請先向總部或系統商確認菜單從哪裡同步。若由 POS 發布，就從該系統修改，避免下次同步時蓋掉後台的變更。</Tip>
  <h3 id="levels">用一杯紅茶拿鐵看懂五個層級</h3>
  <p>客人先找到飲料，點進去才選冰量。點下方任一層，就能看那一步怎麼設定。</p>
  <MenuLevels/>
  <p>如果餐點沒有口味或加購選擇，只需前三層。需要讓客人選冰量、甜度或加料，再設定第 4、5 層。</p>
  <p className="lesson-hint">要一次改很多品項，先截圖留存原本的售價、供應時段和共用加料規則。若只想改一杯飲料的價格，<a href="#prices">直接看售價欄位</a>就好。</p>
 </>},
 {id:'hours',short:'菜單與供應時段',heading:'新增菜單與供應時段',body:<>
  <p>先建立菜單，才能設定這份菜單的供應時段。即使店家顯示營業中，如果當下沒有供應中的菜單，客人就看不到可點的餐點。</p>
  <div className="lesson-split">
   <div>
    <h3>一整天都賣一樣的品項</h3>
    <p>在「價目表」上方選「菜單」，點現有菜單名稱編輯。第一次建立就按「＋新增菜單」，填入「全日菜單」。</p>
    <p>勾選每週供應日，填開始和結束時間。若下午休息，在同一份菜單加第二段，例如 11:00–14:00、17:00–20:00，按「儲存」。</p>
   </div>
   <TutorialImage file={folder+'add-menu.png'} focus={[.87,.23]} caption="選擇或新增一份菜單" alt="價目表上方的「菜單」分頁列出不同菜單，右上方可新增菜單。"/>
  </div>
  <div className="lesson-split">
   <div>
    <h3>午餐和晚餐賣不同品項</h3>
    <p>分別建立午餐和晚餐菜單，各自設定星期與時段。「午餐便當」類別只勾選午餐菜單，整天都賣的飲料則把<a href="#categories">飲料類別套到兩份菜單</a>。</p>
    <p>儲存後再開啟一次，核對平日和週末、上午和下午。若跨午夜，連隔天凌晨也要一起查看。</p>
   </div>
   <TutorialImage file="menu/hours.png" focus={[.53,.59]} caption="設定星期與菜單供應時間" alt="編輯菜單時先選供應日，再設定供應與結束時間。下方可新增另一個供應時段。"/>
  </div>
  <Tip title="只限一款餐點怎麼做？">點餐點 →「詳細資訊」→「供應時段」旁的鉛筆，設定星期、起訖時間並儲存。例如只在週五 11:00–14:00 供應特餐，所屬菜單也要涵蓋這段時間。</Tip>
  <p><b>臨時休一天</b>，到前台「假日營業時間」選日期並設為「全日未營業」。若晚上決定照常開店，<a href={url('operations','holiday')}>刪除當天的店休設定</a>，再確認晚上有菜單。只有 10:00–14:00 的午餐菜單，即使晚上顯示營業中，客人仍無餐點可點。</p>
 </>},
 {id:'categories',short:'類別與菜單',heading:'把類別放到正確的菜單',body:<>
  <div className="lesson-split">
   <ol className="how-to">
    <li><strong>開啟或新增類別</strong><p>在「概覽」點選「人氣精選」。如果還沒有這個類別，選「＋新增」→「新增類別」，輸入「人氣精選」。</p></li>
    <li><strong>選擇要放入的菜單</strong><p>在「應顯示此類別的菜單」下方，勾選「全日菜單」。如果只想讓「人氣精選」出現在午餐菜單，就只勾選「午餐菜單」。</p></li>
    <li><strong>儲存並確認</strong><p>按「儲存」，回到「概覽」切換到剛才勾選的菜單，確認裡面有「人氣精選」這個類別。</p></li>
   </ol>
   <TutorialImage file={folder+'categories.png'} focus={[.27,.29]} caption="將「人氣精選」放入「全日菜單」" alt="編輯「人氣精選」類別時，「應顯示此類別的菜單」下方已勾選全日菜單。"/>
  </div>
  <p><b>調整類別順序</b>　回到「概覽」，拖曳「人氣精選」到想要的位置，再按「儲存」。</p>
  <a href={url('menuOrder')} className="topic-arrow">顧客看到的順序不同？查看自動調整設定<span aria-hidden="true">→</span></a>
 </>},
 {id:'items',short:'餐點與類別',heading:'新增或修改餐點，確認所屬類別',body:<>
  <p>每個品項至少要有<b>名稱和價格</b>。如果要讓客人直接在菜單上單點，還要選好<b>類別</b>。</p>
  <div className="lesson-split">
   <ol className="how-to">
    <li><strong>填寫名稱</strong><p>在「餐點」點「＋新增餐點」。修改現有品項時，搜尋品名，打開「編輯品項」。</p></li>
    <li><strong>輸入價格</strong><p>例如「紅茶拿鐵」單點 60 元，價格填 60。加購優惠可另外在<a href="#option-price">群組裡設定</a>。</p></li>
    <li><strong>單點品項要選類別</strong><p>在「類別」旁按「＋」，選「鮮奶茶」。確認下方顯示「全日菜單」，再按「儲存」。</p></li>
   </ol>
   <TutorialImage file={folder+'latte-example.webp'} focus={[.35,.74]} caption="紅茶拿鐵加入「鮮奶茶」類別（示意）" alt="編輯品項示意。紅茶拿鐵單點 60 元，所屬類別是鮮奶茶，下方顯示全日菜單。"/>
  </div>
  <Tip title="客人在菜單上找不到這杯飲料？">沒有放進類別，客人就無法直接在菜單上看到這個品項。已經選了類別，再確認<a href="#categories">類別有放進供應中的菜單</a>。</Tip>
  <div className="lesson-split">
   <div>
    <h3>新增之前，先搜尋品名</h3>
    <p>如果清單裡已經有紅茶拿鐵，直接點進去修改。找不到才按「＋新增餐點」，避免同一杯飲料建了兩次。</p>
   </div>
   <TutorialImage file={folder+'add-item.png'} focus={[.88,.28]} caption="從餐點清單新增品項" alt="在「價目表」的「餐點」分頁，按右上角的「＋新增餐點」。"/>
  </div>
    <h3>只供加購，需要選類別嗎？</h3>
    <p>不用。以珍珠為例，填好名稱和價格，將「是否單獨販售餐點」設為不單獨販售。再把珍珠加入<a href="#modifiers">加料群組</a>，套用到飲料，客人點飲料時就能選。</p>
    <p>如果店裡也有單賣這個品項，請保留單點設定，並在群組裡選用<a href="#shared-item">同一筆品項</a>。</p>
  <p>儲存前，核對「價格及販售方式」、售完狀態和畫面標示的必填欄位。需要時再補上說明及<a href="#photos">餐點照片</a>。要調整顯示順序，可在「概覽」拖曳餐點後儲存。</p>
 </>},
 {id:'prices',short:'售價與加購金額',heading:'修改售價與加購金額',body:<>
  <div className="lesson-split">
   <ol className="how-to">
    <li><strong>找到基本售價</strong><p>在「價目表」→「概覽」點紅茶拿鐵，找到「價格及販售方式」或右側「編輯品項」的「價格」欄，填入中杯售價 60 元。</p></li>
    <li><strong>核對販售方式</strong><p>只有一個共用欄位時，先確認會套用哪些訂購方式。若外送、自取已有獨立價格欄，請逐欄確認金額及供應狀態，再儲存。</p></li>
    <li><strong>另核對加購價</strong><p>在「自訂項目」打開群組，進入「編輯項目」或「編輯選項」，切換到<a href="#option-price">「價格」分頁</a>。</p></li>
   </ol>
   <TutorialImage file={folder+'price-field.png'} focus={[.89,.54]} caption="編輯品項的價格欄" alt="右側的編輯品項面板顯示每份價格。圖中的蔥爆豬肉是介面範例，修改時要選自己的品項。"/>
  </div>
  <div className="tutorial-help price-version">
   <details>
    <summary>畫面不同？看「價格及販售方式」版本<Plus aria-hidden="true"/></summary>
    <div className="lesson-split">
     <p>有些版本會開啟一整頁餐點設定。看圖中 ②「價格及販售方式」。圖中的可樂沒有單獨販售。若要像紅茶拿鐵一樣單賣，請先核對 ① 的設定，再編輯基本價格。</p>
     <TutorialImage file="menu/price.png" focus={[.293,.36]} caption="價格及販售方式的位置" alt="在編輯餐點的畫面中，② 是價格及販售方式，④ 可確認餐點是否已售完。"/>
    </div>
   </details>
  </div>
  <Tip warning title="只改售價，先別動分開定價的開關。">部分帳號可啟用依訂購方式分開定價。依官方說明，啟用會套用到所有餐點，且無法切回原本的共用模式。要啟用前，請先確認整間店的需要與適用方案。</Tip>
  <div className="lesson-split">
   <PriceExample/>
   <div>
    <h3>大杯賣 70 元，要填多少？</h3>
    <p>如果中杯基本價已填 60 元，在「大杯」的<b>加價欄只填 10 元</b>。填入 70 元就會變成 60 加 70 元。</p>
    <p>套餐同理。已含紅茶，選紅茶就加 0 元，換鮮奶茶才填差額。<a href="#rules">看看套餐飲料怎麼設成必選一杯</a>。</p>
   </div>
  </div>
 </>},
 {id:'photos',short:'照片與送審',heading:'上傳或更換餐點照片',body:<>
  <div className="lesson-split">
   <ol className="how-to">
    <li><strong>找出要換照片的餐點</strong><p>從「概覽」或「餐點」點品名，找到相片區。可使用自己拍攝或已取得授權的照片。</p></li>
    <li><strong>上傳並檢查裁切</strong><p>點相片區選擇檔案，或把檔案拖進上傳區。已有照片就用畫面上的更換功能。確認主體完整、品名正確，再按「儲存」。</p></li>
    <li><strong>完成送審</strong><p>看到「必須經過審核」時，再按「送審」。上傳成功和顧客看見新圖之間有審核時間。若遭退件，依退件原因修正後重新提交。</p></li>
   </ol>
   <TutorialImage file="menu/dish.png" focus={[.37,.56]} caption="餐點的相片與說明欄" alt="餐點編輯畫面上方可新增相片，下方是顧客閱讀的餐點說明。"/>
  </div>
  <div className="photo-guide">
   <h3>餐點單品照怎麼準備？</h3>
   <dl>
    <div><dt>尺寸</dt><dd>建議橫式，寬高比 5:4 至 6:4，例如 1200 × 960 像素。寬至少 550、高至少 440 像素，兩邊各不超過 10,000 像素。</dd></div>
    <div><dt>檔案</dt><dd>JPG、PNG 或 GIF，單張不超過 10 MB。</dd></div>
    <div><dt>畫面</dt><dd>拍清楚這項餐點實際包含的內容，主體置中。單點飲料別搭配另售的蛋糕，避免加字、價錢、商標或浮水印。</dd></div>
   </dl>
  </div>
  <p className="lesson-hint">這裡換的是單一餐點照片。店家封面是店面頁首的大圖，請另外確認。新店也可<a href={url('photos')}>了解免費拍攝 5 張餐點照與 1 張封面照</a>，或直接提供現有照片。</p>
 </>},
 {id:'modifiers',short:'群組與選項',heading:'設定自訂項目群組與選項',body:<>
  <p><b>群組是問題，選項是答案。</b>例如問客人「要多少冰？」就建一組「冰塊選項」。甜度和加購也各建一組。</p>
  <p>群組要套用到餐點，客人點進餐點後才會看到。只有群組名稱，裡面沒有選項，客人就沒東西可選。</p>
  <div className="lesson-split">
   <div>
    <h3>第一步　建立群組</h3>
    <p>到「價目表」→「自訂項目」→「＋建立自訂項目」。輸入客人看得懂的名稱，例如「冰塊選項」。已有相同規則，可以先找現有群組。</p>
    <p>若畫面提供內部備註，可標明「冷飲用」或「套餐用」，方便員工分辨。</p>
   </div>
   <TutorialImage file={folder+'add-group.png'} focus={[.34,.45]} caption="建立自訂項目的入口" alt="價目表上方選「自訂項目」，搜尋欄下方有「＋建立自訂項目」。"/>
  </div>
  <div className="lesson-split">
   <div>
    <h3 id="options">第二步　把選項放進群組</h3>
    <p>點「編輯項目」（圖中顯示「編輯選項」），在「一般」加入「正常冰、少冰、微冰、去冰」。找不到就依畫面新增。冰量不加價，每項設 0 元。</p>
    <p>到「自訂規則」設定<a href="#rules">最少和最多選幾項</a>。若冰量必選一種，設為最少 1、最多 1，關閉重複選取。</p>
   </div>
   <TutorialImage file={folder+'group-settings.png'} focus={[.775,.68]} caption="選項、適用商品和規則" alt="自訂項目右側有「編輯選項」、「新增至商品」與「自訂規則」三個入口。"/>
  </div>
  <div className="lesson-split">
   <div>
    <h3>第三步　套用到餐點並儲存</h3>
    <p><b>多杯飲料一起設定</b>，在群組裡點「新增至商品」或「餐點」旁的「＋」，選取適用的飲料後儲存。</p>
    <p><b>只加到一杯飲料</b>，也可以打開紅茶拿鐵，在「新增自訂項目」搜尋剛才的群組，或按「＋」選取並儲存。兩種做法擇一即可。</p>
   </div>
   <TutorialImage file={folder+'attach.png'} focus={[.246,.63]} caption="在餐點確認已套用的群組" alt="餐點編輯頁的自訂項目區，可檢視已套用的群組和顧客須選取的數量。"/>
  </div>
  <h3 id="shared-item">同一杯飲料，單點和加購一起售完</h3>
  <p>紅茶拿鐵已在「鮮奶茶」類別單賣。要讓客人買午餐時也能加購，就在「午餐加購」群組搜尋並選取<b>原本那筆紅茶拿鐵</b>，再把群組套用到午餐。</p>
  <p>這樣把紅茶拿鐵設為售完，單點和午餐加購就會一起停售。若另外建立一筆同名品項，兩筆的供應狀態要分開管理。</p>
  <h3 id="option-price">單點 60 元，午餐加購只要 40 元</h3>
  <p>到「自訂項目」打開「午餐加購」，點「編輯項目」或「編輯選項」。在上方橫列切換分頁，改好後按「儲存」。</p>
  <div className="lesson-split">
   <ol className="how-to">
    <li><strong>一般｜選擇要加入的品項</strong><p>搜尋並加入現有的紅茶拿鐵。只有找不到現有品項時，才需要建立新選項。</p></li>
    <li><strong>價格｜設定這一組的加購價</strong><p>切到「價格」，在紅茶拿鐵右側填 40。客人加購時多付 40 元，原本的單點價仍是 60 元。</p></li>
    <li><strong>預設數量｜一開始選幾杯</strong><p>填 0，客人自己選才加購。填 1，客人沒調整就會帶入 1 杯。付費加購建議從 0 開始，避免客人沒注意就多付錢。</p></li>
   </ol>
   <OptionPractice/>
  </div>
  <p className="lesson-hint">上方示意可試按，價格和數量只供練習，不會修改店裡的菜單。預設數量是初始選取的份數，<a href="#rules">最少和最多可選幾份</a>要另外設定。</p>
  <Tip title="冷飲和熱飲共用一份選單？">把「熱、去冰、少冰、正常冰」放在同一組「冷熱與冰量」並限定選一，避免客人選了熱飲又被要求選冰量。只有冷飲能加的配料，可分成冷、熱兩個品項，各套適用群組。</Tip>
 </>},
 {id:'rules',short:'必選與重複選取',heading:'必選、選填和重複選取',body:<>
  <div className="lesson-split">
   <div>
    <h3>看懂「自訂規則」的三個設定</h3>
    <p><b>數量下限</b>決定能不能跳過。選填設為 0 或關閉必選，必須選一項就設為 1。</p>
    <p><b>最大數量</b>限制這組合計能選幾份。<b>重複選取</b>決定同一個選項能不能選第二次。設定後按「儲存」。</p>
   </div>
   <TutorialImage file={folder+'rules.png'} focus={[.875,.335]} caption="數量下限、上限與重複選取" alt="自訂規則右側範例的數量下限與最大數量都是 1，並關閉同一選項多次選取。"/>
  </div>
  <RulesTable/>
  <p><b>最多兩種料</b>，加料設 0 到 2，關閉重複選取。客人能加珍珠和椰果各一份，或完全不加。想讓客人點雙份珍珠，才開啟重複選取，並核對兩份的金額。</p>
  <p><b>甜甜圈任選三入</b>，上下限都填 3，開啟重複選取。若另有單一口味上限，也要允許選到 3 份。試著選「原味兩個、巧克力一個」和「三個原味」，確認兩種都成立。</p>
  <div className="tutorial-help advanced-rules">
   <details>
    <summary>進階設定　選了套餐飲料，再讓客人選甜度<Plus aria-hidden="true"/></summary>
    <p>先建立「套餐飲料」和「請選甜度」兩組。若帳號支援條件式選項，在「套餐飲料」內點紅茶價格旁的「⋯」，選擇新增自訂群組，加入「請選甜度」並儲存。瓶裝水不掛這組。用顧客端各選一次，確認只有紅茶會問甜度。</p>
   </details>
   <details>
    <summary>進階設定　大小份的加料費或配菜數量不同<Plus aria-hidden="true"/></summary>
    <p>先建「份量」和「配菜」兩組。若有進階設定，在配菜群組選擇依其他群組調整數量，以「份量」為條件，分別設定小份選 2 樣、大份選 3 樣。若要調整加購價，則在加料選項的價格設定中依份量填入各自的加價。找不到這些功能時，可拆成大小份兩個餐點，各自設定選項。</p>
   </details>
  </div>
  <Tip title="必選項目賣完時，整份套餐可能點不了。">若規定必選兩種不同配菜，卻只剩一種有供應，顧客無法完成選擇。先補足可選品項，或依現場能供應的內容修改規則、說明及售價。無法供應就先<a href="#stock">標記售完</a>。</Tip>
 </>},
 {id:'stock',short:'售完與刪除',heading:'售完、移除還是刪除？',body:<>
  <div className="lesson-split">
   <div>
    <h3>今天賣完，明天還要賣</h3>
    <p>在「概覽」點餐點，勾選「已售完」，選「今天」或「本日售完」後儲存。今天提早補貨，點售完圖示，取消已售完並儲存。</p>
    <p>還不知道哪天補貨，選「無限期」，到貨後手動恢復「供應中」。如果單點與加購使用<a href="#shared-item">同一筆品項</a>，售完會一起生效。若另建了同名品項，請逐筆核對。店員也能<a href={url('operations','availability')}>在前台平板切換供應狀態</a>。</p>
   </div>
   <TutorialImage file={folder+'item-actions.png'} focus={[.925,.29]} caption="餐點右上角的更多選單" alt="從概覽點餐點，右側編輯面板上方的「⋯」可開啟複製、刪除等操作。"/>
  </div>
  <h3>只改一部分，保留其他地方的設定</h3>
  <ul className="editor-actions">
   <li><b>只從某個類別下架</b><p>打開餐點，在「類別」旁用「×」移除指定類別後儲存。移除最後一個類別後，客人就不能從菜單直接單點。若仍在加購群組裡，請另行確認加購設定。</p></li>
   <li><b>只讓這杯飲料不能加料</b><p>進入該餐點，在自訂項目旁按「×」移除加料群組並儲存。保留原群組給其他飲料使用。</p></li>
   <li><b>複製相似餐點或規則</b><p>點餐點、類別或群組 →「⋯」→「複製」，改名後儲存。若新飲品要有自己的加料價，另建或複製專用群組，檢查選項和套用對象，再從該飲品移除舊群組。</p></li>
  </ul>
  <Tip warning title="永久刪除會影響所有菜單。">確定這個品項以後都不賣，才點餐點右上角「⋯」→「刪除」，依提示確認並儲存。該筆餐點會從所有使用它的菜單移除。刪除共用群組前也要逐一核對使用中的餐點。</Tip>
 </>},
 {id:'check',short:'顧客端檢查',heading:'從客人手機看一次菜單',body:<>
  <p>先儲存所有變更。若後台有「線上檢視」，可先預覽。再用顧客的 Uber Eats App 找到門市，依實際販售內容逐項檢查。以下沿用<a href="#prices">紅茶拿鐵的價格範例</a>。</p>
  <ReviewList/>
  <Tip title="看到購物車的小計就好，不用送出訂單。">請看單一餐點和加購的金額，另留意活動折扣與其他費用。勾選進度只留在本次頁面，重新整理會清空。</Tip>
 </>},
 {id:'help',short:'問題排查與客服',heading:'改完沒生效，怎麼查？',body:<>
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
    <p>到「自訂項目」打開加料群組，檢查「新增至商品」中的餐點。若共用同一組，先核對原設定，再<a href="#stock">建立專用群組</a>給需要不同價格的飲料。若共用同一個選項，也要核對它的加價。</p>
   </details>
   <details>
    <summary>售價改過又變回去，能查看誰修改嗎？<Plus aria-hidden="true"/></summary>
    <p>若帳號有「查看變更」，從價目表右上方查修改時間、操作者和餐點。也可查看餐點「⋯」中是否有單品變更紀錄。再確認其他分店人員、總部或 POS 最近是否有同步更新。</p>
   </details>
   <details>
    <summary>照片已儲存，客人看到的還是舊照？<Plus aria-hidden="true"/></summary>
    <p>核對分店與餐點，確認有沒有漏按「送審」，再查看審核中或退件提示。若需重傳，請先比對<a href="#photos">檔案規格與構圖</a>。若已通過仍未更新，附上後台和顧客端截圖請菜單客服協助。</p>
   </details>
  </div>
  <h3 className="menu-support" id="menu-email"><ClipboardList size={22} aria-hidden="true"/>想請客服幫忙改菜單？</h3>
  <p>一次要改很多價格，或不確定怎麼設加購？也可以直接寄 Email 請菜單客服協助。<a href={url('menuBatch')}>看寄信教學與範本 →</a></p>
  <p className="lesson-hint">圖例取自 Uber Eats 台灣商家教學與實際後台。功能和欄位名稱依地區、帳號權限及版本而異，若由總部或 POS 管理，以店內的更新流程為準。</p>
 </>}
];

export default function MenuEditing(){
 return <div className="order-guide menu-editor">
  <section className="tutorial-hero">
   <div className="wrap crumb" aria-label="導覽路徑"><a href={url('home')}>申辦首頁</a><span aria-hidden="true">／</span><a href={url('guides')}>操作教學</a><span aria-hidden="true">／</span><span>菜單編輯</span></div>
   <div className="wrap tutorial-top">
    <div className="tutorial-title">
     <span className="eyebrow"><Laptop size={22} aria-hidden="true"/>Uber Eats Manager</span>
     <h1>商家後台<br/><span>菜單編輯教學</span></h1>
     <div className="operation-jumps" role="navigation" aria-label="菜單常用功能快速前往">
      {shortcuts.map(item=><a key={item.id} href={'#'+item.id}><item.icon size={21} aria-hidden="true"/>{item.label}<ChevronDown size={17} aria-hidden="true"/></a>)}
     </div>
     <p><a href="#start">第一次編輯</a> ・ <a href="#check">顧客端檢查</a> ・ <a href={url('menuBatch')}>請客服改菜單</a></p>
    </div>
    <div className="device-stage">
     <TutorialImage file={pages.editing.cover} device="backend" focus={[.25,.52]} caption="商家後台的價目表概覽" alt="Uber Eats Manager 左側選「價目表」，概覽頁上方可以切換菜單，下方列出類別與餐點。"/>
     <svg className="device-lines" viewBox="0 0 74 78" fill="none" aria-hidden="true"><path d="M12 31 18 7M32 42 55 18M42 62 68 56" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/></svg>
    </div>
   </div>
  </section>
  <LessonGuide lessons={lessons} next="operations" action={lesson=><CopyLesson page="editing" lesson={lesson}/>}/>
 </div>
}
