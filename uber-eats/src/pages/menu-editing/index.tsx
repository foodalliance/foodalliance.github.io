import {walkthroughs} from './standalone';
import {useEffect,useState,type ReactNode} from 'react';
import {Share2,CalendarClock,ChevronRight,ChevronDown,ClipboardList,ImageIcon,ListChecks,Plus,ReceiptText,SlidersHorizontal,Tags,Utensils} from 'lucide-react';
import {LineLink} from '../../shared/contact';
import {articles,image,url} from '../../site';
import {LessonGuide, imageSizes, type Lesson} from '../../shared/tutorial';
import {PhotoViewer} from '../../shared/guide-viewer';
import {topicInfo,topicPath as topicUrl} from '../../shared/menu-topics';


const screens={
 intro12:[945,842,'供應時間下方，綠框標出「新增更多日期和時段」。'],
 intro14:[948,549,'類別名稱下方，勾選要顯示這個類別的菜單。'],
 off15:[1086,636,'在概覽找到指定類別，按該區最後一列的「＋新增餐點」。'],
 off17:[1093,594,'選「餐點」，右上角可新增餐點。'],
 off18:[1092,601,'餐點編輯頁的相片欄下方就是說明欄。'],
 off20:[1094,870,'餐點售完、溫度、稅金類別和飲食屬性的欄位位置。'],
 off22:[1094,923,'往下捲動，查看熱量與額外詳細資料。'],
 off23:[1094,584,'在自訂項目分頁，按搜尋欄下方的建立自訂項目。'],
 off24:[1088,767,'自訂項目的編輯面板，從上到下是編輯選項、新增至商品與自訂規則。'],
 off25:[1086,636,'編輯品項右上角的更多選單，可選擇刪除或複製。']
} as const;
const focusPoints:Partial<Record<keyof typeof screens,[number,number]>>={
 intro12:[.34,.81],intro14:[.38,.32],off15:[.25,.69],off17:[.34,.3],
 off18:[.45,.47],off20:[.39,.78],off22:[.43,.5],off23:[.32,.35],
 off24:[.8,.65],off25:[.89,.22]
};
function MenuPhoto({file,caption,alt,shot,focus,size}:{
 file:string;caption:string;alt:string;shot?:string;size?:readonly [number,number];focus?:[number,number]
}){
 const [open,setOpen]=useState(false);
 const src=image(file);
 const [width,height]=size??imageSizes[file];
 const cover=file.endsWith('/maps/overview.svg');
 return <>
  <figure className={shot?'manual-shot '+shot:'tutorial-image'}>
   <button type="button" className="menu-photo" aria-label={'查看完整圖片：'+alt} aria-haspopup="dialog" onClick={()=>setOpen(true)}>
    <img src={src} alt={alt} width={width} height={height} loading={cover?'eager':'lazy'} fetchPriority={cover?'high':'auto'}/>
   </button>
   <figcaption>{caption}</figcaption>
  </figure>
  {open&&<PhotoViewer startFit={!shot?.includes("walk-map")||shot.includes("narrow-example")} photos={[{title:alt,src,alt,credit:'菜單設定',description:caption,focus}]} close={()=>setOpen(false)}/>}
 </>
}
function Screen({name,note}:{name:keyof typeof screens;note:string}){
 return <MenuPhoto file={'menu/brunch/tw/'+name+'.png'} shot={name} size={[screens[name][0],screens[name][1]]} alt={screens[name][2]} caption={note} focus={focusPoints[name]}/>
}
const cases=[
 ['combo','早餐套餐','紅茶換鮮奶茶，怎麼加價？'],
 ['teaOptions','手搖飲料','選熱飲後，怎麼跳過冰量？'],
 ['luwei','自選滷味','兩碗不同辣度，怎麼分裝？'],
 ['hotpot','個人火鍋','換肉和加肉，怎麼算？']
] as const;
const shortcuts=[
 {id:'prices',label:'修改售價',icon:Tags},

 {id:'quick-add',label:'新增餐點',icon:Utensils},
 {id:'photos',label:'改名稱與照片',icon:ImageIcon},
 {id:'stock',label:'售完與恢復',icon:ListChecks},
 {id:'hours',label:'調整供應時間',icon:CalendarClock},
 {id:'remove',label:'下架與刪除',icon:SlidersHorizontal}
];

function GuideImage({file,caption,alt}:{file:string;caption:string;alt:string}){
 return <MenuPhoto file={'menu/brunch/'+file+'.webp'} caption={caption} alt={alt}/>
}


function More({id,title,children}:{id?:string;title:string;children:ReactNode}){
 return <details className="brunch-more" id={id}><summary><span><span className="show-more">點選查看</span><span className="show-less">收合</span>{title}教學</span><Plus size={19} aria-hidden="true"/></summary>{children}</details>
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

function LocationMap({name,caption,focus}:{name:string;caption:string;focus:[number,number]}){
 return <MenuPhoto shot="location-map" file={'menu/brunch/maps/'+name+'.svg'} size={[1280,660]} caption={caption} alt={caption} focus={focus}/>
}
function Route({children}:{children:ReactNode}){
 return <p className="menu-route"><a href={url('editing','menu-location')}>價目表</a> › {children}</p>
}
function makeLessons():Lesson[]{
 const link=(id:string)=>'#'+id;
 return [

 {id:'switch-menu',level:'',short:'找到價目表',heading:'先找到要改的餐點',body:<>
  <p>從左側「價目表」進入上方的「概覽」，找到要改的餐點。<a href={url('editing','menu-location')}>回看完整位置圖</a></p>
  <p>例如要改香煎豬排堡的價格，就點「漢堡類」下面的「香煎豬排堡」。畫面右側會出現「編輯品項」，左邊仍看得到原來的菜單。</p>
  <LocationMap name="edit" caption="① 確認右側是「編輯品項」　② 找到價格欄　③ 改好後按右上角「儲存」" focus={[0.86,0.51]}/>
  <p>修改後按「儲存」，再打開同一筆餐點確認。最後用 Uber Eats App 找到自己的分店，看看顧客點餐時看到的名稱和價格。</p>
  <More id="overview" title="價目表分頁與餐點搜尋">
   <p>在「概覽」點菜單名稱旁的箭頭，就能切換早餐、午餐等不同菜單。整份菜單都要調整，也可以<a href={url('menuBatch')}>請菜單客服協助</a>。</p>
    <MenuPhoto shot="switch-detail" file="menu/brunch/start.webp" alt="概覽的菜單下拉選單，可選早餐菜單或午餐菜單。" caption="「價目表」的「概覽」裡，點菜單名稱旁的箭頭就能切換菜單。"/>
  <p>點「餐點」，輸入品名的一部分，例如「豬排」。從搜尋結果點進「香煎豬排堡」，確認原價和類別，避免改到同名套餐。</p>
  <Screen name="off17" note="搜尋舊品項用左側的搜尋欄。找不到時，先確認品名和分店，再決定是否新增。"/>
   <dl className="field-list">{[['概覽','檢查整份菜單、切換時段、拖曳排序，或在類別下快速加菜。'],['菜單','選星期與時段。週末賣不同的套餐，可另建假日菜單。'],['類別','決定漢堡類在哪些菜單出現。'],['餐點','搜尋豬排堡，改售價、照片、說明或所屬類別。'],['自訂項目','建立加購群組，加入荷包蛋，指定哪些漢堡可以加蛋。']].map(([term,text])=><div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
  <p className="lesson-hint">如果總部或收銀系統（POS）會同步菜單，先向管理人員確認要在哪裡改，免得下次同步又變回原價。</p>
  </More>
 </>},
 {id:'prices',level:'',short:'修改售價',heading:'修改單點價格',body:<>
  <Route>概覽 › 點選餐點 › 右側「編輯品項」</Route>
  <p>例如要把香煎豬排堡從 60 元調到 65 元，在「價格」填 <b>65</b>，按右上角「儲存」。回到漢堡類，確認這一列顯示 65 元，再到顧客端核對一次。</p>
  <p>若外送與自取分開定價，請分別確認兩種價格。只想調整加蛋的費用，請看<a href={link('option-price')}>加購價格</a>。</p>
  <More id="price-detail" title="修改單點與加購價格">
   <p>找不到右側欄位？先看<a href={link('switch-menu')}>完整後台位置圖</a>。若同一個品項也能加購，請分開核對兩個價格。</p>
  <p>也可以從「餐點」分頁搜尋品名。以下用荷包蛋示範，同一顆蛋單買 20 元，配漢堡加購只收 15 元。</p>
   <div className="lesson-split"><div><p>打開「荷包蛋」，在「價格」或「價格及販售方式」填入單點價 20 元並儲存。若外送、自取已分開定價，分別確認各欄。</p>
   <p>若只是要讓漢堡加蛋便宜 5 元，保留這裡的 20 元，改到<a href={link('option-price')}>群組的「價格」分頁填 15 元</a>。改了單點價，也要重新核對各群組的金額。</p></div>
   <GuideImage file="regular" caption="單點荷包蛋的基本售價" alt="荷包蛋位在單點類，價格為每份 20 元。"/></div>
  <p className="store-example">以 65 元的漢堡為例。單點荷包蛋應顯示 20 元，65 元的豬排堡加蛋應是 80 元。若顯示 85 元，回到「漢堡加購」核對加蛋的價格。</p>
  </More>
 </>},
 {id:'quick-add',level:'',short:'新增餐點',heading:'在現有類別加一道菜',body:<>
  <Route>概覽 › 選擇菜單 › 找到類別</Route>
  <p>打開「概覽」，選早餐菜單，找到「漢堡類」。按這一區最下面的「＋新增餐點」，輸入品名和售價後儲存。回到漢堡類確認看得到新品，別把它留在「未分類」。</p>
  <More id="add-detail" title="新增餐點與處理同名品項">
  <p>先搜尋品名。店裡已經有這道餐點，只是想讓午餐也能點，先檢查<a href={link('categories')}>類別放在哪份菜單</a>，以免多建一筆。</p>
  <Screen name="off15" note="看綠框 ③。要在正確的類別下新增，別按到下方「未分類」的按鈕。"/>
  <p>新品需要附照片或加購選項，可以從<a href={link('item-editor')}>餐點編輯頁</a>一次填好。只有加購才用到的配料，請看<a href={link('add-item')}>加購品的類別設定</a>。</p>
  </More>
 </>},
 {id:'photos',level:'',short:'名稱與照片',heading:'修改名稱、說明和照片',body:<>
  <Route>餐點 › 搜尋舊品名 › 點選餐點</Route>
  <p>在編輯頁改名稱和說明。要換照片，在相片區按「瀏覽檔案」，選好照片並確認裁切範圍。最後按「儲存」，若出現「送審」再送出審核。</p>
  <More id="photo-detail" title="上傳照片與處理退件">
  <p>從「餐點」搜尋舊品名，點進去改名稱。說明欄寫清楚份量、配菜和另計的費用。例如把「一號餐」改成「香煎豬排堡＋紅茶」，說明寫「含中杯紅茶一杯，換鮮奶茶加 15 元」。只改文字就直接儲存。</p>
   <div className="lesson-split"><div><p>要換照片，在相片區按「瀏覽檔案」，選好新照片。確認裁切範圍後儲存，若出現「送審」請完成送審。被退件時先看原因，再修圖上傳。</p>
   <p>先拍一份實際販售的餐點，主體置中，四周留裁切空間。照片裡不要有店標、文字、浮水印或另外收費的配菜。<a href={url('photos')}>看餐點拍攝方式</a>。</p></div><GuideImage file="photo" caption="按「瀏覽檔案」選取餐點照片" alt="香煎豬排堡的瀏覽檔案按鈕和餐點說明欄。"/></div>
   <Screen name="off18" note="上方放相片，下方寫說明。客人點這份餐會拿到什麼，先寫在第一句。"/>
   <p><b>餐點照片</b>　依台灣商家照片指南，建議 550 × 440 像素，最低 320 × 320。準備 JPG 或 PNG，每張不超過 2 MB。畫面若顯示可上傳較大的檔案，仍可先用這個規格。</p>
   <p><b>店面封面</b>　建議 2880 × 2304 像素。封面建議選至少 3 款實際販售的商品合照，四周留一點空間，單品照則只放該品項實際包含的內容。<a href={url('tools')}>調整餐點照與封面照尺寸</a></p>
   <p><b>請客服協助時</b>　已上架就用平台完整品名當檔名，例如「香煎豬排堡.jpg」。還沒上架可用「晨光早午餐_香煎豬排堡_漢堡類_65元.jpg」。</p>
   <p><b>照片被退回</b>　先讀退件原因。檢查是否拍到手、浮水印或店標，餐點有沒有被裁掉，背景是否全黑或全白。若是合成照片，另查容器和食物比例有沒有失真。</p>
   <p>要調整同一類別裡的排列順序，回到「概覽」拖曳品項並儲存。</p>
  </More>
 </>},
 {id:'stock',level:'',short:'售完與恢復',heading:'今天賣完，補貨後怎麼恢復？',body:<>
  <Route>餐點 › 點選品項 › 餐點已售完？</Route>
   <p><b>今天賣完</b>　打開品項設為「本日售完」，或用<a href={url('operations','availability')}>接單平板管理供應</a>。「本日售完」隔天會自動恢復。當天就補到貨，可手動改回供應中。若設定無限期售完，記得手動恢復。</p>
  <p>只想從某個套餐或時段撤下餐點，先確認其他地方是否還在使用，再決定要移除或刪除。</p>
  <More id="stock-detail" title="設定售完、恢復與下架">
  <p>例如雞蛋用完了，除了單點荷包蛋，也要檢查漢堡加蛋還能不能選。若兩邊分開建檔，售完和恢復都要各改一次。<a href={link('shared-item')}>查看共用品項的做法</a>。</p>
  <h3 id="remove">只下架一處，還是永久刪除？</h3>
   <p><b>只取消某個加購</b>　在該群組移除選項。若只有一款漢堡不再提供整組加購，到那款漢堡移除群組。調整共用群組前先看套用了哪些餐點。</p>
   <p><b>只從早餐撤下</b>　先查看這個類別是否也用在午餐。若兩份共用，先分開類別再調整，以免午餐也消失。</p>
   <p><b>永久刪除</b>　先確認其他菜單、套餐或加購群組都不再使用。到「價目表」的「概覽」點品項名稱，開右上角「⋯」，選「刪除」，依提示按「儲存品項」或確認。回原類別及相關套餐檢查。</p>
   <Screen name="off25" note="編輯品項右上角的「⋯」裡有刪除與複製。今天賣完不用刪除。"/>
  </More>
 </>},
 {id:'start',level:'',short:'五層圖解',heading:'用一家早午餐店看懂菜單',body:<>
  <p>這家店早上賣早餐套餐，中午換成午餐套餐。兩個時段都賣豬排堡，客人可以加蛋，也能單買荷包蛋。</p><p className="guide-source">後台的「概覽」用來查看整份菜單。下面的 01～05 是餐點的組成方式，從供應時段一路看到客人能選的加料。</p>
  <div role="navigation" className="brunch-map" id="levels" aria-label="菜單五個層級">{levels.map(([id,label,example],i)=><a key={id} href={link(id)}><b>0{i+1}</b><span><strong>{label}</strong><small>{example}</small></span><ChevronDown aria-hidden="true" size={18}/></a>)}</div>
  <p><b>固定套餐做到 03 就可以。</b> 例如豬排堡配紅茶，填好名稱、總價和類別，把份量寫進說明。要讓客人換飲料或加蛋，再看 04 和 05。</p>
  <p>已經知道要改哪裡？直接看<a href={link('option-price')}>加購價格</a>、<a href={link('drinks')}>冷熱與冰量</a>或<a href={link('help')}>常見問題排查</a>。</p>
 </>},
 {id:'hours',level:'01',short:'菜單',heading:'菜單｜設定供應時段',body:<>
  <Route>菜單 › 點菜單名稱或「＋新增菜單」</Route>
  <LocationMap name="menus" caption="① 選「菜單」　② 點名稱改現有時段　③ 需要另一份菜單才按「＋新增菜單」" focus={[0.33,0.32]}/>
  <p><b>午晚餐賣的東西一樣嗎？</b>品項相同就用一份菜單，下午有休息也能分兩段供應。早餐和午餐各有專屬套餐，再分開建菜單。</p>
  <h3 id="one-menu">一份菜單，從早賣到晚</h3>
  <p>飲料店每天 10:00 開始接單，21:00 打烊。在「價目表」選「菜單」，點開原有的菜單。第一次建立才按「＋新增菜單」。</p>
  <p>名稱填「全日菜單」，勾選供應日，開始時間填 10:00，結束時間填 21:00，按「儲存」。全日是菜單名稱，只有整天都接單才勾「24 小時營業」。</p>
  <h3 id="split-hours">同一份菜單，中午和晚上分兩段賣</h3>
  <p>便當店午晚餐賣一樣的便當，下午休息三小時。打開原本的便當菜單，選好星期，先填午餐時段 11:00–14:00。</p>
  <p>按時間欄下方的<b>「新增更多日期和時段」</b>，再選晚餐供應的星期，填 17:00–20:00，儲存後重新打開這份菜單。</p>
  <Screen name="intro12" note="看綠框內的「新增更多日期和時段」。請依店內接單時間填寫，圖中時間僅供對照。"/>
  <p>如果早餐和午餐各有專屬套餐，可以分成兩份菜單。若只有一道菜限時供應，調整該餐點的時段即可。</p>
  <More id="hours-detail" title="分段供餐與限時餐點">
  <h3>同一天有兩段供應時間</h3>
  <LocationMap name="hours" caption="① 午餐 11:00–14:00　② 晚餐 17:00–20:00。兩段都要選供應的星期。" focus={[0.4,0.6]}/>
  <p className="store-example"><b>怎麼知道午休有設好？</b> 同一天應有 11:00–14:00、17:00–20:00 兩段。下午 3 點不能立即訂這份便當，傍晚 5 點才恢復供應。若午休仍能點，檢查其他菜單有沒有同款便當。</p>
  <h3 id="multi-menu">分成兩份菜單，早餐和午餐各賣不同套餐</h3>
  <div className="lesson-split"><div>
   <p>先設好早餐菜單並儲存，再回到「菜單」按「＋新增菜單」，建立午餐菜單。兩份都要選供應日。</p>
   <div className="brunch-hours"><b>早餐菜單<time>07:00–11:00</time></b><b>午餐菜單<time>11:00–14:00</time></b></div>
   <p>早餐套餐只放早餐菜單，午餐套餐只放午餐菜單。漢堡和飲料整天都賣，<a href={link('categories')}>把這兩個類別放進兩份菜單</a>就好。</p>
  </div><GuideImage file="hours" caption="每天早上 7 點開始，上午 11 點結束" alt="早餐菜單供應日為週一至週日，開始 07:00、結束 11:00。"/></div>
  <p>回到「概覽」切換兩份菜單，確認各自的套餐。若當下沒有任何菜單在供應，即使顯示營業中，客人也可能沒有餐點可選。</p>
  <h3 id="limited-item">只有商業午餐限時供應</h3>
  <p>打開該餐點的「詳細資訊」，把供應時間限在午餐時段。若只在週五販售，就只選週五。餐點的時段要落在所屬菜單的供應時間內。</p>
  </More>
  <p className="lesson-hint"><b>臨時休息一天</b>，到接單前台的<a href={url('operations','holiday')}>假日營業時間</a>設為「全日未營業」。若已確定今天提早打烊或延後開店，也用假日營業時間調整當天接單時段。營業中臨時接不下新單才短暫<a href={url('operations','busy')}>暫停接單</a>，暫停期間會影響上線率。</p>
 </>},
 {id:'categories',level:'02',short:'類別',heading:'類別｜決定放在哪份菜單',body:<>
  <Route>類別 › 點現有類別或「＋新增類別」</Route>
  <LocationMap name="categories" caption="① 選「類別」　② 查看漢堡類在哪些菜單顯示　③ 新增類別" focus={[0.34,0.39]}/>
  <p>輸入「漢堡類」，在「應顯示此類別的菜單」勾選要販售的菜單，按「儲存」。回到「概覽」切換菜單，確認漢堡類出現在正確的時段。</p>
  <More id="category-detail" title="共用類別與調整排序">
  <div className="lesson-split"><div>
   <p>在「概覽」點「＋新增」→「新增類別」，輸入「漢堡類」。已有這個類別就點名稱編輯。</p>
   <p>在「應顯示此類別的菜單」勾選<b>早餐菜單、午餐菜單</b>並儲存。飲料類和單點類也都勾兩份。</p>
   <p>套餐類分成「早餐套餐」與「午餐套餐」，各自只勾對應的菜單，早上就不會出現午餐套餐。</p>
  </div><GuideImage file="categories" caption="漢堡類同時勾選兩份菜單" alt="在漢堡類設定中，早餐菜單、午餐菜單都已勾選。"/></div>
  <Screen name="intro14" note="圖中「冷飲」只勾了一份菜單。若早餐、午餐都賣漢堡，請把兩份菜單都勾起來。"/>
  <p>也可以從「類別」按「新增類別」。欄位中的「備註」留給店內辨認，例如「平日午餐專用」，客人看不到。</p>
  <h3>想把招牌類別排在最前面？</h3><p>回到「概覽」，切換到要改的菜單，拖曳類別到想要的位置並儲存。<a href={url('menuOrder')}>顧客看到的順序不同？查看自動排序教學</a>。</p>
  </More>
 </>},
 {id:'items',level:'03',short:'餐點',heading:'餐點｜填名稱、價格和類別',body:<>
  <Route>餐點 › 搜尋品名或「＋新增餐點」</Route>
  <LocationMap name="items" caption="① 選「餐點」　② 點品名修改　③ 清單裡找不到才新增餐點" focus={[0.31,0.38]}/>
   <p>先在「餐點」搜尋品名，已有品項就點進去修改。新增時按「＋新增餐點」，至少填好<b>名稱和價格</b>。一般餐點可以先不加選項、產品說明或照片。</p>
   <p><b>單點品項要選類別。</b>香煎豬排堡填 65 元，在「類別」旁按「＋」選「漢堡類」。再建立「荷包蛋」，填 20 元，選「單點類」。分別儲存。</p>
  <More id="item-detail" title="編輯餐點與設定加購品">
  <h3 id="item-editor">修改舊品項，或一起填照片與說明</h3>
  <div className="lesson-split"><div>
   <p>漏選類別，客人無法直接在菜單找到這個品項。也要確認<a href={link('categories')}>類別已放進對應的菜單</a>。</p>
  </div><GuideImage file="item" caption="香煎豬排堡放進漢堡類" alt="編輯品項示意，香煎豬排堡價格 65 元，漢堡類出現在早餐與午餐菜單。"/></div>
  <p className="lesson-hint"><b>讓客人看懂 65 元包含什麼</b>　搭配一張未加蛋的漢堡實拍照，說明寫「香煎豬排搭配生菜、番茄，可加購荷包蛋 15 元」。照片和說明能幫客人選餐。<a href={link('photos')}>看照片規格與上傳方式</a></p>
  <h3 id="add-item">只供加購，需要選類別嗎？</h3><div className="lesson-split"><p>不用。先搜尋品名，找不到才按圖中的「＋新增餐點」。例如只供加購的起司片，填好名稱和價格，設為「不單獨販售」。到加購群組加入這個選項，再將群組套用到漢堡即可。</p><GuideImage file="add" caption="先搜尋，再決定是否新增" alt="餐點清單包含香煎豬排堡和荷包蛋，框出新增餐點入口。"/></div>
  <h3 id="fields">販售方式、溫度、蔬食標籤和熱量怎麼填？</h3>
   <p>從「價目表」進入「餐點」，點品名往下看。不同版本顯示的欄位會有差異，修改後回頁首儲存。</p>
   <dl className="field-list">
    <div><dt>單獨販售</dt><dd>荷包蛋可以單買就選「是」，再指定單點類。只給漢堡加購的起司片選「否」。</dd></div>
    <div><dt>計價方式</dt><dd>一個豬排堡賣 65 元就選「每份」。若店裡按重量計價，先確認單位與每單位售價。</dd></div>
    <div><dt>售完</dt><dd>今天賣完可選「本日售完」，隔天恢復供應。缺貨好幾天請看<a href={link('stock')}>停賣與恢復</a>。</dd></div>
    <div><dt>溫度</dt><dd>依出餐時的狀態選擇，供配送時參考。讓客人選冰飲或熱飲，請另外設<a href={link('drinks')}>溫度選項</a>。</dd></div>
    <div><dt>稅務欄位</dt><dd>「加值型營業稅」填稅率，「稅金類別」選商品分類。請依店內會計確認的課稅方式填寫，別照抄圖片數字。</dd></div>
   </dl>
   <Screen name="off20" note="往下找「飲食屬性」。這裡的溫度是出餐狀態，客人不會因此多一道選擇。"/>
   <p><b>蔬食、純素怎麼選？</b>　先核對食材、湯底和醬料。含蛋的蔬菜堡即使不含肉，也不能勾純素。無麩質標籤也要確認麵包和調味料，無法確認就先不勾。</p>
   <Screen name="off22" note="有熱量資料再填。展開「額外詳細資料」可查看餐點類型與蛋白質來源等欄位。"/>
   <p>填熱量前，先看單位和份量是否符合實際賣的一份。若包裝標的是每 100 克，別直接當成整份餐點的熱量。</p>
  </More>
 </>},
 {id:'modifiers',level:'04',short:'群組',heading:'自訂項目（群組）',body:<>
  <Route>自訂項目 › 搜尋群組或建立自訂項目</Route>
  <LocationMap name="groups" caption="① 選「自訂項目」　② 建立新群組　③ 已有群組就點名稱編輯" focus={[0.39,0.31]}/>
   <p>想問「要不要加料？」就到「自訂項目」按「＋建立自訂項目」，命名為「漢堡加購」。已有相同群組，可以直接打開。</p>
   <p>用「新增至商品」選取香煎豬排堡。也可以從餐點的「新增自訂項目」加入群組。接著<a href={link('options')}>填入選項</a>，確認規則後儲存。</p>
  <More id="group-detail" title="建立群組與指定餐點">
  <LocationMap name="panel" caption="① 編輯選項　② 新增至商品　③ 自訂規則。三個入口都在右側。" focus={[0.87,0.56]}/>
  <Screen name="off23" note="從價目表選「自訂項目」。先搜尋有沒有同樣的群組，找不到再按「建立自訂項目」。"/>
  <div className="lesson-split"><div>
   <h3>客人點漢堡後，要問他什麼？</h3>
   <p>群組要套用到餐點，客人點進去才看得到。只有群組名稱，裡面沒有選項，客人還是無法選擇。</p>
  </div><GuideImage file="group" caption="按「新增至商品」，選擇可加購的漢堡" alt="自訂項目群組包含編輯選項、新增至商品、自訂規則。"/></div>
  <p>同樣的做法也能用在飲料。冰量、甜度各建一組，各選項設 0 元。<a href={link('drinks')}>看冷熱飲怎麼分組</a></p>
  <h3 id="attach">如何確認只有指定的漢堡可以加蛋？</h3><div className="lesson-split"><p>打開「漢堡加購」→「新增至商品」，只勾需要的漢堡。儲存後逐一確認。如果只想讓其中一款有不同的選擇，可另建群組，避免影響共用設定。</p><GuideImage file="attach" caption="指定套用的漢堡" alt="香煎豬排堡已勾選，田園蔬菜堡未勾選。"/></div>
  <LocationMap name="assign" caption="① 搜尋餐點　② 核對已套用的餐點名稱" focus={[0.86,0.4]}/>
  </More>
 </>},
 {id:'options',level:'05',short:'選項',heading:'自訂項目（選項）',body:<>
  <Route>自訂項目 › 漢堡加購 › 編輯選項</Route>
  <p>「漢堡加購」是群組，「荷包蛋」是客人能選的品項。打開群組，按「編輯選項」（部分畫面稱「編輯項目」），再切換上方的三個分頁。</p>
  <LocationMap name="price" caption="① 切到「價格」　② 在荷包蛋右邊填加購價 15 元，左邊保留單點價 20 元。" focus={[0.88,0.58]}/>
  <p id="option-price">在「一般」選荷包蛋，「價格」填 <b>15 元</b>，「預設數量」填 <b>0</b>，再按「儲存」。客人點 65 元的漢堡，選加蛋後才會變成 80 元。</p>
  <More id="option-tabs" title="設定加購價與預設數量">
  <Screen name="off24" note="圖中以「溫度」為例。設定漢堡加購時，在同樣三個位置選荷包蛋、指定漢堡、限制份數。"/>
  <LocationMap name="general" caption="① 先到「一般」　② 確認選到原有的荷包蛋" focus={[0.86,0.57]}/>
  <div className="lesson-split egg-price">
   <div>
    <h3>一般｜加入已經建好的荷包蛋</h3>
    <p>搜尋「荷包蛋」，選剛才放在單點類、售價 20 元的那一筆。想讓兩邊一起售完，就不要再建立同名品項。</p>
    <h3>價格｜漢堡加蛋只收 15 元</h3>
    <p>切到圖中綠框的<b>「價格」</b>。左側品名下方是原價 20 元，在同一列右側填入<b>15</b>，再儲存。這個價格只套用在「漢堡加購」，單買仍是 20 元。別把折扣差額 5 元填進去。</p>
    <h3>預設數量｜客人一開始選幾顆</h3>
    <p>這家店讓客人自行決定要不要加蛋，所以填 0。若填 1，客人沒有調整時就會預選 1 顆。可選幾顆要另看<a href={link('rules')}>數量規則</a>。</p>
   </div>
   <GuideImage file="price" caption="左側是單點價 20 元，右側填加購價 15 元" alt="上方為一般、價格、預設數量。選取價格分頁，荷包蛋下方為單點 20 元，右側綠框為群組加購價 15 元。"/>
  </div>
  <figure className="price-example"><figcaption><ReceiptText size={22} aria-hidden="true"/>用一份漢堡核對金額</figcaption><dl>
   <div><dt>單買荷包蛋</dt><dd>20 元</dd></div>
   <div><dt>香煎豬排堡</dt><dd>65 元</dd></div>
   <div><dt>漢堡加一顆蛋</dt><dd>65 ＋ 15 ＝ 80 元</dd></div>
  </dl></figure>
  <h3>看「一般」和「預設數量」分頁對照圖</h3><div className="lesson-split"><GuideImage file="general" caption="一般｜搜尋已有的荷包蛋" alt="搜尋荷包蛋，選取原價 20 元的品項。"/><GuideImage file="qty" caption="預設數量｜不預先加蛋" alt="預設數量分頁中荷包蛋設為零。"/></div>
  </More>
 </>},
 {id:'extras',level:'',short:'進階設定',heading:'依店裡的做法調整',body:<>
  <Route>自訂項目 › 點群組名稱 › 自訂規則</Route>
  <p>可以不加蛋，最多加一顆，數量下限填 0、最大數量填 1。飲料一定要選一種甜度，兩欄都填 1。儲存後，確認客人能選到正確的份數。</p>
  <p>其他做法可直接看<a href={link('shared-item')}>共用餐點</a>、<a href={link('drinks')}>冷熱與冰量</a>或<a href={link('rules')}>數量限制</a>。</p>
  <More id="advanced-detail" title="設定選項數量與套餐換購">
  <h3 id="shared-item">單點蛋和加購蛋，要一起售完還是分開管？</h3>
   <p><b>共用一筆「荷包蛋」</b>　同一批蛋、希望一起停賣，就在漢堡加購選用原品項。單點 20 元、加購 15 元可以不同。將這筆品項設為售完，單點和加購就會一起停止供應。</p>
   <p><b>分成「荷包蛋」和「加購荷包蛋」</b>　店裡會預留一批蛋給漢堡，就另建「加購荷包蛋」，設為不單獨販售，只放在漢堡加購。兩筆要分別設定售完和恢復供應，名稱分開才容易辨認。</p>
  <h3 id="drinks">飲料怎麼分冷熱、冰量和甜度？</h3>
   <p><b>只有冰飲的檸檬茶</b>　套用「冰塊選項」，加入正常冰、少冰、微冰、去冰，各設 0 元。</p>
   <p><b>可冷可熱的紅茶</b>　套用「溫度選項」。簡單做法是把熱飲、正常冰、少冰、微冰、去冰放在同一組，只能選一項。</p>
   <p><b>甜度另建一組</b>　「甜度選項」放正常糖、半糖、無糖，各設 0 元。兩種飲料都能調甜度，就共用這一組。</p>
   <h3>想先選冷熱，再選冰量？</h3>
   <p>若後台支援多層選項，先在「溫度選項」建立冰飲和熱飲。若能在「冰飲」的設定中新增群組，將「冰塊選項」只掛在冰飲下，儲存後試選兩條路徑。</p>
   <div className="drink-path"><b>冰飲 → 再選冰量</b><b>熱飲 → 略過冰量</b></div>
   <p>找不到這個功能時，用上方的單組做法。不要再把冰量設為整杯紅茶都必選，否則選熱飲也會被問冰量。<a href={url("teaOptions","nested")}>看冷熱分流圖與加料設定</a>。</p>
  <h3 id="rules">必選、選填、預設數量有什麼差別？</h3>
  <LocationMap name="limits" caption="① 數量下限　② 最大數量　③ 是否允許重複選取" focus={[0.86,0.48]}/>
   <div className="lesson-split"><div><p>到「自訂規則」，用<b>數量下限</b>決定能不能略過，用<b>最大數量</b>限制整組份數。<b>「選擇多項」</b>決定同一選項能不能重複選，例如加兩顆蛋。</p><p>漢堡可不加料，最多選一樣，設 0～1，預設 0。若允許加兩顆蛋，最大數量至少要 2，並允許重複選取。冰量或甜度必選一種，就各設 1～1。</p></div>
   <GuideImage file="rules" caption="加購可略過，最多選一樣" alt="漢堡加購的數量下限為 0，最大數量 1，「選擇多項」已關閉。"/></div>
   <p>必選群組如果沒有足夠的可選品項，顧客可能無法點餐。先檢查供應狀態、份數和重複選取規則。</p>
  <h3>套餐含紅茶，換鮮奶茶怎麼加價？</h3><p>例如早餐套餐 95 元已含一杯紅茶。建立「套餐飲料」群組，設為必選一杯。紅茶設 0 元，鮮奶茶設 15 元。選紅茶仍是 95 元，換鮮奶茶才是 110 元。</p><p>想讓單點飲料保留原價，請在這個群組的<a href={link('option-price')}>「價格」分頁</a>調整。若單點飲料和套餐共用同一品項，還要確認售完後有其他飲料可選。<a href={url('combo','upgrade')}>看換飲料的價格設定圖</a>。</p>
  </More>
 </>},
 {id:'check',level:'',short:'上架檢查',heading:'從客人的角度試點一次',body:<>
  <h3>上架前，先看客人會怎麼讀這份菜單</h3>
  <dl className="field-list">
   <div><dt>找得到</dt><dd>把「招牌一號」改成「香煎豬排堡」。把主食放在漢堡類，附上看得清楚內餡的單品照。</dd></div>
   <div><dt>看得懂</dt><dd>「豬排堡套餐」說明寫「豬排堡 1 個、冰紅茶 1 杯」。照片若有薯條但套餐沒附，請換照片。</dd></div>
   <div><dt>選得快</dt><dd>只把需要客人決定的配餐設為必選。漢堡加蛋標示「＋15 元」，不想加的客人也能直接結帳。<a href={url('combo','upgrade')}>看加價換飲料</a>。</dd></div>
  </dl>
  <More id="listing" title="套餐命名與內容說明">
   <p><b>原本的寫法</b>　招牌一號　95 元<br/>人氣推薦，附飲料。</p>
   <p><b>改完的寫法</b>　香煎豬排堡＋冰紅茶　95 元<br/>豬排堡 1 個，附中杯冰紅茶 1 杯。紅茶可換鮮奶茶（＋15 元），漢堡可加荷包蛋（＋15 元）。</p>
   <p>後台把「套餐飲料」設為必選 1 杯，「漢堡加購」設為可不選。原餐 95 元，換鮮奶茶 110 元，換飲料又加蛋就是 125 元。最後看購物車，確認只有一杯飲料。</p>
  </More>
  <p>選對門市、供應時段和取餐方式，看到購物車小計就好，不用送出訂單。下方勾選只用來記錄這次檢查。</p><ReviewList/>
 </>},
 {id:'help',level:'',short:'排查與客服',heading:'改完沒生效，怎麼查？',body:<>
  <p>先確認分店、供應時段與取餐方式，再回到「價目表」查看剛才的修改是否已儲存。若只有一道菜消失，先查所屬類別和售完狀態。</p>
  <More id="troubleshooting" title="排查菜單顯示問題">
    <h3>找不到價目表，或欄位不能修改？</h3>
    <p>先核對是否用管理信箱登入正確分店，請管理員檢查<a href={url('backend','help')}>帳號權限</a>。如果店家由總部或 POS 統一更新，向負責窗口確認菜單來源。已申辦的店家不需要重新申請。</p>
    <h3>整間店暫時忙不過來，要把每道餐點都設售完嗎？</h3>
    <p>若只是備餐需要更久，或需要短暫停止接新單，請看<a href={url('operations','busy')}>前台忙碌模式與暫停接單</a>。若只有一項食材用完，處理受影響的餐點和加料即可。</p>
    <h3>顯示營業中，卻沒東西可以點？</h3>
    <p>整份菜單空白，先看<a href={link('hours')}>星期與供應時段</a>、<a href={url('operations','holiday')}>當日店休設定</a>、<a href={url('frontdesk','status')}>前台接單狀態</a>及顧客選的訂購方式。只少一樣餐點，再查該餐點的類別、單獨販售、限時供應與售完狀態。</p>
    <h3>甜度沒有出現，或客人無法加入購物車？</h3>
    <p>打開該餐點，確認<a href={link('modifiers')}>群組已經套用</a>並儲存。再看群組裡有沒有加入選項、每組下限是否大於上限、可選項目是否售完，以及不允許重複時還有幾個選項。套餐也要檢查每一組必選配餐。</p>
    <h3>只改一杯飲料，其他飲料的加料價也跟著變？</h3>
    <p>到「自訂項目」打開加料群組，檢查「新增至商品」中的餐點。若共用同一組，先核對原設定，再為需要不同價格的飲料<a href={link('modifiers')}>另建群組</a>，替換原本的群組。若共用同一個選項，也要核對它的加價。</p>
    <h3>售價改過又變回去，能查看誰修改嗎？</h3>
    <p>若帳號有「查看變更」，從價目表右上方查修改時間、操作者和餐點。也可查看餐點「⋯」中是否有單品變更紀錄。再確認其他分店人員、總部或 POS 最近是否有同步更新。</p>
    <h3>照片已儲存，客人看到的還是舊照？</h3>
    <p>核對分店與餐點，確認有沒有漏按「送審」，再查看審核中或退件提示。若需重傳，請先比對<a href={link('photos')}>照片規格</a>。若已通過仍未更新，附上後台和顧客端截圖請菜單客服協助。</p>
  </More>
  <h3 className="menu-support" id="menu-email"><ClipboardList size={22} aria-hidden="true"/>想請客服幫忙改菜單？</h3>
  <p>一次要改很多價格，或不確定怎麼設加購？也可以直接寄 Email 請菜單客服協助。<a href={url('menuBatch')}>看寄信教學與範本 →</a></p>
  <p>如果菜單看得到，整間店卻不能接單，請先查<a href={url('frontdesk','status')}>前台連線狀態</a>、<a href={url('operations','holiday')}>店休日</a>和<a href={link('hours')}>菜單供應時間</a>。帳號進不去則看<a href={url('backend','help')}>後台登入排查</a>。</p>
 </>},
 {id:'examples',level:'',short:'店型案例',heading:'選一種餐點，看菜單怎麼設',body:<>
  <nav className="case-grid" aria-label="四種菜單設定案例">
   {cases.map(([page,title,question])=><a key={page} href={url(page)}>
    <img src={image(articles[page].cover)} loading="lazy" width={articles[page].width} height={articles[page].height} alt=""/>
    <span><strong>{title}</strong><span>{question}</span></span><ChevronDown aria-hidden="true" size={19}/>
   </a>)}
  </nav>
  <p>還在挑選外送品項？<a href={url('breakfast')}>看早餐店上架建議</a>。客人看到的順序和後台不同？<a href={url('menuOrder')}>檢查餐點排序</a>。</p>
  <p className="lesson-hint"><b>準備開新店或分店？</b> 菜單可以交給專員協助建檔。<LineLink inline intent="signup">聯繫申辦專員</LineLink>，或先<a href={url('join')}>了解申辦流程</a>。</p>
 </>}
];

}
const lessons=makeLessons();
const descriptions:Record<string,string>={
 'switch-menu':'切換分店和菜單，從概覽搜尋品名，找到右側編輯區。',
 'prices':'以豬排堡從 60 元調到 65 元為例，核對外送、自取和加蛋的價格。',
 'quick-add':'在現有類別加入新品，遇到同名品項時先確認是否能沿用。',
 'photos':'修改品名與說明、上傳餐點照片，並檢查照片規格和退件原因。',
 'stock':'今天賣完怎麼設？比較暫停售賣、補貨恢復、局部下架和永久刪除。',
 'start':'用早午餐店的豬排堡和加蛋選項，看懂菜單的五個層級。',
 'hours':'設定一份菜單的供應時間、午休分段、早餐與午餐分開供應。',
 'categories':'把類別放進指定菜單，讓早餐和午餐共用類別並調整顯示順序。',
 'items':'填寫餐點名稱、價格和類別，區分單點商品與只供加購的品項。',
 'modifiers':'建立加料或飲料群組，指定可以使用這組選項的餐點。',
 'options':'用加蛋示範群組價格和預設數量，確認顧客實際看到的加價。',
 'extras':'設定飲料冰量、共用選項、必選數量和套餐換購差價。',
 'check':'上架前用顧客畫面檢查餐點、選項與套餐說明，無需送出訂單。',
 'help':'整份菜單空白、單品不見或按不了加購？依顧客看到的畫面排查，並整理客服需要的資料。',
 'examples':'從套餐、飲料、滷味與火鍋四種案例，找到適合店裡的菜單設定。'
};
export const menuTopics=lessons.map(({id})=>({id,label:walkthroughs[id].title,slug:'menu-editing/'+id,title:walkthroughs[id].title+'｜商家菜單教學',description:descriptions[id]}));

const positions:Record<string,[string,number,number]>={
 overview:['① 左側價目表　② 上方概覽　③ 按品名開啟編輯欄',.31,.52],
 edit:['① 右側編輯品項　② 價格欄　③ 右上角儲存',.885,.55],
 items:['① 餐點分頁　② 點現有品名　③ 找不到才新增',.29,.39],
 menus:['① 菜單分頁　② 點現有菜單　③ 另建菜單的入口',.3,.45],
 hours:['① 午餐時段　② 晚餐時段。兩段分別指定星期。',.4,.57],
 categories:['① 類別分頁　② 查看所屬菜單　③ 新增類別',.34,.44],
 groups:['① 自訂項目　② 建立新群組　③ 點現有群組',.35,.38],
 panel:['右側面板的三個入口依序為編輯選項、新增至商品、自訂規則。',.86,.53],
 general:['① 一般分頁　② 核對選項名稱與單點售價',.86,.55],
 price:['① 選「價格」　② 右欄填加購價 15 元，左側仍是單點 20 元。',.88,.58],
 assign:['① 搜尋要套用的商品　② 核對已選商品。圖中以漢堡為例。',.86,.39],
 limits:['① 數量下限　② 最大數量　③ 能否重複選取。圖中為選填一份的設定。',.86,.48]
};
function WalkImage({name}:{name:string}){
 const pos=positions[name];
 if(pos)return <MenuPhoto shot="location-map walk-map" file={"menu/brunch/maps/"+name+".svg"} alt={pos[0]} size={[1280,660]} caption={pos[0]} focus={[pos[1],pos[2]]}/>;
 const screen=screens[name as keyof typeof screens];
 if(screen){
  const note:Record<string,string>={
   off15:'綠框 ③ 是這個類別的新增餐點入口。',
   off18:'① 相片上傳區　② 餐點說明欄',
   off20:'看綠框 ④「餐點已售完？」。上方是販售與價格設定，下方是溫度及飲食屬性。',
   off25:'右上角的「⋯」可開啟刪除選單，僅在永久下架時使用。',
   intro14:'這裡以冷飲為例，勾選要顯示此類別的菜單。',
   intro12:'第一段下方的「新增更多日期和時段」可再加入晚餐。'
  };
  return <MenuPhoto shot="location-map walk-map" file={'menu/brunch/tw/'+name+'.png'} size={[screen[0],screen[1]]} alt={screen[2]} caption={note[name]} focus={name==='off20'?[.33,.55]:focusPoints[name as keyof typeof screens]}/>
 }
 const phone:Record<string,string>={
  'customer-choice':'飲料還沒選，先看套餐基本價 95 元。',
  'customer-extras':'鮮奶茶、加蛋及起司都選了，合計 135 元。',
  'customer-cart':'核對購物車裡的三項選擇與 135 元小計。'
 };
 const caption=phone[name]||'核對照片裁切和餐點說明，再儲存。';
 return <MenuPhoto shot="location-map walk-map narrow-example" file={'menu/brunch/'+name+'.webp'} size={phone[name]?[784,1536]:undefined} alt={caption} caption={caption}/>;
}
function ExtraHelp({id}:{id:string}){
 switch(id){
  case 'photos':return <><a href={url('photos')}>餐點拍攝範例</a>　<a href={url('editing','photo-detail')}>照片規格與退件排查</a></>;
  case 'hours':return <a href={url('operations','hours')}>檢查門市接單時間</a>;
  case 'help':return <><a href={url('menuBatch')}>菜單客服信件範本</a>　<a href={url('backend','help')}>檢查登入權限</a></>;
  default:return null;
 }
}
// Each lesson gives the merchant a shortcut to the relevant screen or a companion task.
function StartingPoint({id}:{id:string}){
 const routes:Record<string,[string,string,string]>={
  'switch-menu':['連門市都沒出現？','先檢查分店權限',url('backend','help')],
  prices:['一次要改整份菜單？','看批次調價的寄信範本',url('menuBatch','draft')],
  'quick-add':['還沒有適合的類別？','先建立類別',topicUrl('categories')],
  photos:['上傳前要調整長寬？','先調整照片尺寸',url('tools')],
  stock:['正忙著出餐？','直接用平板設定售完',url('operations','availability')],
  start:['已經有菜單，只要加一道菜？','從原類別快速新增',topicUrl('quick-add')],
  hours:['只有某一天不開店？','設定指定日期店休',url('operations','holiday')],
  categories:['類別順序正確，客人看到的品項卻不同？','查餐點自動排序',url('menuOrder')],
  items:['只想把新餐點加進現有類別？','看快速新增步驟',topicUrl('quick-add')],
  modifiers:['已有加購群組，只想調價？','改群組內的選項價格',topicUrl('options')],
  options:['還沒看到「漢堡加購」？','先把群組套用到主餐',topicUrl('modifiers')],
  extras:['熱飲也跳出冰量選擇？','看冷熱飲分流圖',url('teaOptions','nested')],
  check:['顧客端連餐點都看不到？','先排查供應狀態',topicUrl('help')],
  help:['整間店都無法接單？','先看平板接單狀態',url('frontdesk','status')],
  examples:['只想設定一份固定套餐？','看固定與可換購套餐的差別',url('combo')]
 };
 const [question,label,href]=routes[id];
 return <p className="story-entry"><b>{question}</b> <a href={href}>{label} →</a></p>;
}

function Walkthrough({id}:{id:string}){
 const story=walkthroughs[id];
 return <>
  <p className="story-lead">{story.intro}</p>
  <StartingPoint id={id}/>
  <aside className="pending-menu"><strong>正在申辦新店或分店？</strong>請將菜單交給承辦專員，由專員提交給 Uber Eats，不用自行登入後台建檔。</aside>
  <p className="walk-entry">{id==='check'?'開啟顧客端 App，選擇正確門市與取餐方式。':<>店家上線後，請先<a href={url('backend','sign-in')}>登入商家後台</a>，確認分店，再開啟「價目表」。</>}點圖可放大。</p>
  {story.steps.map(([title,body,figure,anchor],i)=>
   <section className="walk-step" key={title} id={anchor}>
    <h2><span>{String(i+1).padStart(2,'0')}</span>{title}</h2>
    <p>{body}</p>
    {figure&&<WalkImage name={figure}/>}
   </section>)}
  {id==='start'&&<nav className="brunch-map" aria-label="菜單五層操作">{levels.map(([key,label,example],i)=><a key={key} href={topicUrl(key)}><b>0{i+1}</b><span><strong>{label}</strong><small>{example}</small></span><ChevronRight size={18}/></a>)}</nav>}
  {id==='examples'&&<nav className="case-grid" aria-label="店型實例">{cases.map(([page,title,question])=><a key={page} href={url(page)}><img src={image(articles[page].cover)} loading="lazy" width={articles[page].width} height={articles[page].height} alt=""/><span><strong>{title}</strong><span>{question}</span></span><ChevronRight size={19}/></a>)}</nav>}
  <section className="walk-result"><h2>怎麼確認設定正確？</h2><p>{story.verify}</p></section>
  {id==='check'&&<ReviewList/>}
  <section className="walk-fix"><h2>結果跟預期不同？</h2><p>{story.fix} <ExtraHelp id={id}/></p></section>
 </>
}

function TopicShare({id,title}:{id:string;title:string}){
 const [enabled,enable]=useState(false);
 const [failed,fail]=useState(false);
 useEffect(()=>enable(typeof navigator.share==='function'),[]);
 if(!enabled)return null;
 async function share(){
  fail(false);
  try{await navigator.share({title,url:new URL(topicUrl(id),location.origin).href})}
  catch(error){if(!(error instanceof DOMException&&error.name==='AbortError'))fail(true)}
 }
 return <><button type="button" onClick={share}><Share2 size={17}/>分享教學</button>
 {failed&&<span role="status">請使用瀏覽器的分享功能。</span>}</>;
}

export default function MenuEditing({topic}:{topic?:string}){
 useEffect(()=>{
  const reveal=()=>{
   const target=document.getElementById(location.hash.slice(1));
   const panel=target?.closest('details.brunch-more');
   if(target && panel instanceof HTMLDetailsElement){
    panel.open=true;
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

 const current=topic&&lessons.find(l=>l.id===topic);
 if(current)return (
  <article className="order-guide menu-editor menu-topic wrap">
   <div role="navigation" className="topic-back" aria-label="教學導覽">
    <a href={url('editing',current.id)}>← 回菜單設定全攻略</a>
    <a href={url('guides','menu-lessons')}>單篇目錄</a>
   </div>
   <section className="lesson" id={current.id}>
    <div className="lesson-heading"><h1>{walkthroughs[current.id].title}</h1><div className="topic-share"><TopicShare id={current.id} title={walkthroughs[current.id].title}/></div></div>
    <Walkthrough id={current.id}/>
   </section>
   <nav className="topic-next" aria-label="相關操作教學">
    <h2>接著看</h2>
    {topicInfo[current.id][2].map(id=><a key={id} href={topicUrl(id)}>{topicInfo[id][0]}<ChevronRight size={17}/></a>)}
    <a href={url('guides','menu-lessons')}>全部 15 篇菜單教學<ChevronRight size={17}/></a>
   </nav>
   <a className="topic-return" href={url('editing')}>查看完整菜單教學與目錄 →</a>
  </article>
 )
 return <div className="order-guide menu-editor">
  <section id="menu-location" className="tutorial-hero">
   <div className="wrap crumb" aria-label="導覽路徑"><a href={url('home')}>申辦首頁</a><span aria-hidden="true">／</span><a href={url('guides')}>操作教學</a><span aria-hidden="true">／</span><span>菜單編輯</span></div>
   <div className="wrap tutorial-top">
    <div className="tutorial-title">
     <span className="eyebrow">Uber Eats Manager　／　價目表</span>
     <h1>菜單設定全攻略</h1>
     <p className="manual-lead">先<a href={url('backend','login')}>登入商家後台</a>，確認分店，再從左邊選「價目表」。<a href="#switch-menu">看右側編輯區</a></p>
     <div className="operation-jumps" role="navigation" aria-label="菜單常用功能快速前往">
      {shortcuts.map(item=><a key={item.id} href={item.id==='remove'?topicUrl('stock')+'#remove':topicUrl(item.id)}><item.icon size={21} aria-hidden="true"/>{item.label}<ChevronRight size={17} aria-hidden="true"/></a>)}
     </div>
     <a className="case-jump" href="#examples">看套餐、飲料、滷味、火鍋案例<ChevronDown size={17} aria-hidden="true"/></a>
     <nav className="guide-links" aria-label="菜單教學與協助"><a href="#start">五層圖解</a><a href="#option-price">加購價格</a><a href="#drinks">冰量甜度</a><a href={url('menuBatch')}>請客服改菜單</a></nav>
     <div className="new-shop">新申辦的店家可把菜單交給專員建檔。<LineLink inline intent="signup">聯繫申辦專員</LineLink></div>
    </div>
    <LocationMap name="overview" caption="① 價目表　② 概覽　③ 點餐點名稱，右邊就會出現編輯區。" focus={[0.17,0.33]}/>
   </div>
  </section>
  <LessonGuide lessons={lessons.map(l=>({...l,body:<>{l.body}<a className="topic-link" href={topicUrl(l.id)}>開啟單篇教學 · {l.short} →</a></>}))} next="operations"/>
 </div>
}
