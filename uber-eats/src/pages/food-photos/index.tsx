import {ArrowDown,Camera,Smartphone,CircleAlert,CircleCheck,CircleX,ChevronDown} from 'lucide-react';
import {LineLink} from '../../shared/contact';
import type {ActionProps} from '../../shared/types';
import {dishes,image,url,pages} from '../../site';

const examples=[
 ['便當、小吃','半熟蛋滷肉飯與配菜','把一份飯裡原有的配菜拍清楚。加價才有的蛋，別放進基本款。'],
 ['飲料店封面','珍珠鮮奶和水果茶合照','兩款招牌飲品合照可當封面。單杯的品項照就只拍那一杯。'],
 ['早餐、輕食','切開的蔬菜蛋三明治','切開三明治露出內餡，兩半合起來仍是客人會收到的一份。'],
 ['甜點、烘焙','草莓奶油可頌','拍出酥皮和內餡。單顆販售就拍一顆，盒裝則按實際入數擺放。']
];
export default function Photos({actionBar}:ActionProps){
 return <article className="food-guide wrap">
  <header className="fg-hero">
   <div className="fg-heading">
    <a className="fg-label" href={url('join','photo-options')}>準備上架・申辦第 05 步</a>
    <h1>餐點照片怎麼準備？</h1>
    <p>兩種方式擇一，交給專員安排。</p>
   </div>
   <img src={image(pages.photos.cover)} alt="半熟蛋滷肉飯，主餐與配菜清楚入鏡" width="625" height="625" fetchPriority="high"/>
   <div className="fg-choices" role="navigation" aria-label="選擇餐點照片準備方式">
    <a href="#booking"><Camera aria-hidden="true"/><span><b>預約攝影師到店</b>免費拍 5 張餐點照＋1 張封面合照</span><ArrowDown aria-hidden="true"/></a>
    <a href="#ai-photo"><Smartphone aria-hidden="true"/><span><b>自備照片申請 AI 修圖</b>出餐時用手機拍，或提供現有原圖</span><ArrowDown aria-hidden="true"/></a>
   </div>
  </header>
  <div className="fg-shortcuts"><a href="#examples">拍攝範例</a><a href="#requirements">照片規範</a><a href="#replace-photo">上線後換圖</a></div>

  <div className="fg-options">
   <section id="booking">
    <h2><span>A</span>預約攝影師到店</h2>
    <h3>選離峰時段，提前預約</h3>
    <p>挑您確定會在店裡、廚房也不忙的時段，請申辦專員協助預約。拍攝前一兩天請留意攝影師的電話或簡訊。</p>
    <aside><b><CircleAlert size={19} aria-hidden="true"/>臨時取消或改期可能收費</b>
     <p>需要改期或取消，請至少提前 24 小時從「拍攝確認信」的連結辦理，並通知專員。距拍攝不到 24 小時，依合作方案可能收取 1,200 至 4,800 元。</p>
    </aside>
    <h3>備妥 5 道餐點、碗盤和桌面</h3>
    <p>從已交給專員的上架菜單挑 5 道，照平常份量準備餐點與容器，留一張乾淨的桌子。每道拍 1 張，再把餐點擺在一起拍 1 張封面。</p>
    <p>攝影師通常會帶簡單的背景紙和擺飾，款式無法指定。喜歡特定風格，可自備托盤或桌巾，現場討論是否適合入鏡。</p>
   </section>
   <section id="ai-photo">
    <h2><span>B</span>自備照片申請 AI 修圖</h2>
    <h3>把原圖和菜單品名一起傳給專員</h3>
    <p>出餐時找光線充足的地方，用手機拍清楚完整的一份。以前拍的照片也可以，先核對食材、數量和份量是否仍跟現在相同。</p>
    <div className="fg-example"><b>例如，海產粥怎麼拍？</b>
     <p>把這一碗原有的蝦和蚵仔撥到表面，讓鏡頭看得到。若原本只有兩尾蝦，就拍兩尾。看不清楚時請補拍，別讓 AI 猜配料。</p>
    </div>
    <h3>修圖後，再跟實際出餐比一次</h3>
    <p>確認碗的大小、食材和份量都沒變。若蝦變成龍蝦、配料多了一倍，或碗緣變形，請先告訴專員修正，再送審。</p>
    <p>請保留實拍原圖。若自行用 AI 生成圖片，須提供圖片來源、使用工具與生成方式，並經平台額外審核。</p>
   </section>
  </div>
  <div className="fg-contact" ref={actionBar}><p>還沒決定怎麼拍？把菜單或現有照片傳給專員，一起確認。</p><LineLink intent="photos">聯繫申辦專員</LineLink></div>

  <section className="fg-compare" id="examples">
   <img loading="lazy" src={image('dishes/brunch-combo.webp')} width="1050" height="700" alt="一個豬排漢堡搭配一杯紅茶，適合搭配含紅茶的套餐品項"/>
   <div>
    <h2>這張照片適合單點還是套餐？</h2>
    <p className="fg-yes"><CircleCheck aria-hidden="true"/><b>豬排堡＋紅茶套餐</b></p>
    <p>這份套餐含漢堡和紅茶，照片裡的兩樣商品客人都會收到。</p>
    <p className="fg-no"><CircleX aria-hidden="true"/><b>單點豬排堡</b></p>
    <p>只拍漢堡。需加購的飲料和薯條請移出畫面，避免客人誤以為有附餐，收餐後以缺少品項為由申請退款。</p>
   </div>
  </section>
  <section className="fg-rules" id="requirements">
   <h2>餐點照和封面照怎麼拍？</h2>
   <p><b>餐點照</b>只拍該品項包含的內容。<b>封面照</b>請用至少 2 樣實際販售的商品合照。</p>
   <div className="fg-gallery">{examples.map(([label,alt,copy],i)=><div key={label}>
    <img loading="lazy" src={image('dishes/'+dishes[i]+'.webp')} alt={alt+'示意照'} width="625" height="625"/>
    <h3>{label}</h3><p>{copy}</p>
   </div>)}</div>
   <ul>
    <li><b>讓餐點占畫面至少四分之三。</b>對焦清楚、主體置中，邊緣留一點裁切空間。不要拍成餐點只占一小角的雜誌形象照。</li>
    <li><b>保留食物原貌。</b>請勿後製文字、價格、商標或浮水印，也不要過度使用濾鏡或使用全黑、全白背景。</li>
    <li><b>只拍完成的餐點。</b>避開人臉、手指、爐台和招牌。請勿拍入酒精飲品或菸品。</li>
    <li><b>先確認照片使用權。</b>借用其他分店的照片要先取得同意，不能使用其他外送平台拍攝的照片。</li>
   </ul>
   <details>
    <summary>照片尺寸、格式與檔名<ChevronDown size={21} aria-hidden="true"/></summary>
    <p>使用 JPG 或 PNG，每張不超過 2 MB，最低 320 × 320 像素。建議依用途準備以下尺寸。</p>
    <p><b>餐點照 · 550 × 440 像素</b><br/>已上架請用完整品名當檔名。新店尚未上架，依「店名_餐點名稱_分類_價格」命名，例如「禾日小館_海產粥_主食_120元.jpg」。</p>
    <p><b>封面照 · 2880 × 2304 像素</b><br/>用「店名_封面照」命名，例如「禾日小館_封面照.jpg」。</p>
   </details>
   <a className="text-link" href={url('tools')}>調整餐點照與封面照尺寸</a>
  </section>

  <section className="fg-update" id="replace-photo">
   <h2>上線後還能自己換照片嗎？</h2>
   <p>可以。上線後可自行修改菜單、上傳照片。就算是攝影師拍的照片，也能換成您更滿意的版本。<a href="#ai-photo">還沒上線，想提供自己的照片？</a></p>
   <ol>
    <li>登入<a href={url('backend','login')}>商家後台</a>，選對門市，在「價目表」或「菜單」的「概覽」點選餐點。</li>
    <li>在「相片」按「瀏覽檔案」上傳。已有照片時，點鉛筆圖示選「更換」，選好新圖按「完成」。</li>
    <li>確認裁切範圍，按「儲存」。如果跳出審核提示，再按「送審」，通過後確認顧客端顯示的新照片。</li>
   </ol>
   <p className="fg-keep"><b>換圖或調整菜單後，請保持至少 5 樣在售餐點有照片。</b>菜單看起來更完整，顧客能看懂餐點內容和份量，也更容易決定下單。</p>
   <a className="text-link" href={url('editing','photos')}>看後台換圖步驟</a>
  </section>
 </article>
}
