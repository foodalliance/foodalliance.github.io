import {ArrowDown,ArrowRight,Images,Crop,RefreshCw,Camera,Smartphone,CircleAlert,CircleCheck,CircleX,ChevronDown} from 'lucide-react';
import {LineLink} from '../../shared/contact';
import type {ActionProps} from '../../shared/types';
import {image,url,pages} from '../../site';

const examples=[
 ['braised-pork-rice','便當、小吃','半熟蛋滷肉飯與配菜','把一份飯裡原有的配菜拍清楚。加價才有的蛋，別放進基本款。'],
 ['egg-sandwich','早餐、輕食','切開的蔬菜蛋三明治','切開三明治露出內餡，兩半合起來仍是客人會收到的一份。'],
 ['strawberry-croissant','甜點、烘焙','草莓奶油可頌','拍出酥皮和內餡。單顆販售就拍一顆，盒裝則按實際入數擺放。']
];
export default function Photos({actionBar}:ActionProps){
 return <article className="food-guide wrap">
  <header className="fg-hero">
   <div className="fg-heading">
    <a className="fg-label" href={url('join','photo-options')}>準備上架・申辦第 05 步</a>
    <h1>餐點照片怎麼準備？</h1>
    <p>新店、分店由專員協助。</p>
   </div>
   <img src={image(pages.photos.cover)} alt="豬排定食搭配白飯、味噌湯與小菜，AI 構圖示意" width="1280" height="1023" fetchPriority="high"/>
   <div className="fg-choices" role="navigation" aria-label="選擇餐點照片準備方式，兩種擇一">
    <a href="#booking"><Camera aria-hidden="true"/><span><b>預約攝影師到店</b>免費拍 5 張餐點照＋1 張封面合照</span><ArrowDown aria-hidden="true"/></a>
    <a href="#ai-photo"><Smartphone aria-hidden="true"/><span><b>自備照片申請 AI 修圖</b>提供實拍原圖和品名，不用先裁切</span><ArrowDown aria-hidden="true"/></a>
   </div>
  </header>
  <div className="fg-start"><span>兩種方式擇一</span><LineLink inline intent="photos">加 LINE 詢問申辦專員</LineLink></div>
  <div role="navigation" className="fg-shortcuts" aria-label="餐點照片教學"><a href="#examples"><Images/>拍攝範例</a><a href="#requirements"><Crop/>尺寸與規格</a><a href="#replace-photo"><RefreshCw/>上線後換圖</a></div>

  <div className="fg-options">
   <section id="booking">
    <h2><span>A</span>預約攝影師到店</h2>
    <h3>先選 5 道餐點，再約離峰時段</h3>
    <p>從上架菜單挑 5 道招牌餐點，請承辦專員確認適用條件與拍攝時間。拍攝前一兩天，請留意攝影師的電話或簡訊。</p>
    <aside><b><CircleAlert size={19} aria-hidden="true"/>臨時取消或改期可能收費</b>
     <p>如需取消或改期，<strong>務必提前幾天告知申辦專員</strong>，並確認專員已協助辦理。</p>
    </aside>
    <h3>拍攝當天，準備碗盤和乾淨的桌面</h3>
    <p>照平常出餐的份量裝盤。每道各拍 1 張，再把 5 道餐點擺在一起拍 1 張封面。</p>
    <p>攝影師通常會帶背景紙和擺飾，款式無法指定。想呈現店裡的風格，也可以自備托盤或桌巾。</p>
   </section>
   <section id="ai-photo">
    <h2><span>B</span>自備照片申請 AI 修圖</h2>
    <h3>把原圖和菜單品名一起傳給專員</h3>
    <p>在光線充足的地方，用手機拍下完整的一份。已有符合現在出餐內容的照片，也可以直接用。<b>請傳原圖，不用先裁切或縮小。</b></p>
    <div className="fg-example"><b>例如，海產粥怎麼拍？</b>
     <p>把碗裡原有的蝦和蚵仔稍微撥到表面，讓配料看得清楚。這樣修圖時更容易保留食材原本的樣子和份量。</p>
    </div>
    <h3>收到修好的照片後</h3>
    <p>看一下食材和份量是否符合平常出餐的樣子。有想調整的地方，直接跟專員說就好。</p>
    <p>若您自行用 AI 生成圖片，請保留原圖與使用工具、生成方式等資訊，供平台額外審核。</p>
   </section>
  </div>
  <div className="fg-contact" ref={actionBar}><p><b>還沒申辦，想先了解拍攝方式？</b>用 LINE 告訴專員店名和地區，還沒拍照也能先問。</p><LineLink intent="photos">新店與分店申辦</LineLink></div>

  <section className="fg-compare" id="examples">
   <img loading="lazy" src={image('dishes/brunch-combo.webp')} width="1050" height="700" alt="一個豬排漢堡搭配一杯紅茶，適合搭配含紅茶的套餐品項"/>
   <div>
    <h2>這張照片適合單點還是套餐？</h2>
    <p className="fg-yes"><CircleCheck aria-hidden="true"/><b>豬排堡＋紅茶套餐</b></p>
    <p>這份套餐含漢堡和紅茶，照片裡的兩樣商品客人都會收到。</p>
    <p className="fg-no"><CircleX aria-hidden="true"/><b>單點豬排堡</b></p>
    <p>單點只拍漢堡。紅茶或薯條要另外加購，就移出畫面，避免客人誤以為有附餐。</p>
   </div>
  </section>
  <section className="fg-rules" id="requirements">
   <h2>餐點照和封面照要多大？</h2>
   <p>交給專員修圖，直接傳原圖即可。<b>自己上傳到商家後台前，再核對成品尺寸。</b></p>
   <div className="fg-specs">
    <div className="fg-destinations">
     <a href={url('tools')+'?preset=meal'}><span>餐點照</span><b>550 × 440 像素</b><strong>調整餐點照 <ArrowRight/></strong></a>
     <a href={url('tools')+'?preset=cover'}><span>封面照</span><b>2880 × 2304 像素</b><strong>調整封面照 <ArrowRight/></strong></a>
    </div>
    <p>以上為建議尺寸，比例都是 5:4。兩種照片最低皆為 320 × 320 像素，格式用 <b>JPG 或 PNG</b>，每張<b>不超過 2 MB</b>。</p>
   </div>
   <details>
    <summary>照片檔名怎麼取？<ChevronDown size={21} aria-hidden="true"/></summary>
    <p><b>餐點照</b>　已上架請用完整品名當檔名。新店尚未上架，依「店名_餐點名稱_分類_價格」命名，例如「禾日小館_海產粥_主食_120元.jpg」。</p>
    <p><b>封面照</b>　用「店名_封面照」命名，例如「禾日小館_封面照.jpg」。</p>
   </details>
   <section id="cover-photo" className="fg-cover">
    <img loading="lazy" src={image('dishes/drinks-cover.webp')} alt="飲料店封面構圖示意，珍珠奶茶、柳橙果茶和抹茶鮮奶三杯並排，杯口與杯底完整入鏡" width="1402" height="1122"/>
    <div>
     <h3>封面照｜多款招牌商品合照</h3>
     <p>我們建議挑<b>至少 3 款</b>店裡實際販售的商品一起拍，讓顧客一眼看出店裡的特色。</p>
     <p>以飲料店為例，把三杯飲料並排，鏡頭稍微拉遠，從杯口到杯底都拍進去。四周留點空間，避免畫面裁切時切掉兩側的飲料。</p>
     <small>AI 生成的構圖示意。請用自家商品拍攝。</small>
    </div>
   </section>
   <h3 className="fg-items">餐點照｜單點拍單點，套餐拍整套</h3>
   <div className="fg-gallery">{examples.map(([file,label,alt,copy])=><div key={file}>
    <img loading="lazy" src={image('dishes/'+file+'.webp')} alt={alt+'示意照'} width="625" height="625"/>
    <div><h4>{label}</h4><p>{copy}</p></div>
   </div>)}</div>
   <ul>
    <li><b>讓餐點占畫面至少四分之三。</b>對焦清楚、主體置中，邊緣留一點裁切空間。不要拍成餐點只占一小角的雜誌形象照。</li>
    <li><b>保留食物原貌。</b>請勿後製文字、價格、商標或浮水印，也不要過度使用濾鏡或使用全黑、全白背景。</li>
    <li><b>只拍完成的餐點。</b>避開人臉、手指、爐台和招牌。請勿拍入酒精飲品或菸品。</li>
    <li><b>先確認照片使用權。</b>借用其他分店的照片要先取得同意，不能使用其他外送平台拍攝的照片。</li>
   </ul>
  </section>

  <section className="fg-update" id="replace-photo">
   <h2>上線後還能自己換照片嗎？</h2>
   <p>可以。上線後能自行更換餐點照，<b>實拍原圖或修圖成品都可以</b>。請先確認<a href="#requirements">尺寸和檔案大小</a>。還在申辦中，請把<a href="#ai-photo">照片和品名交給承辦專員</a>。</p>
   <ol>
    <li>登入<a href={url('backend','login')}>商家後台</a>，選對門市，在「價目表」或「菜單」的「概覽」點選餐點。</li>
    <li>在「相片」按「瀏覽檔案」上傳。已有照片時，點鉛筆圖示選「更換」，選好新圖按「完成」。</li>
    <li>確認裁切範圍，按「儲存」。如果跳出審核提示，再按「送審」，通過後確認顧客端顯示的新照片。</li>
   </ol>
   <p className="fg-keep"><b>換圖或調整菜單後，建議至少讓 5 樣在售餐點有照片。</b>菜單看起來更完整，顧客能看懂餐點內容和份量，也更容易決定下單。</p>
   <a className="text-link" href={url('editing','photos')}>看後台換圖步驟</a>
  </section>
 </article>
}
