import {articles,image,url} from '../../site';
import {ShortArticle} from '../../shared/short-article';

import {Handoff,OptionIndex,Shot as Enlarge} from './menu-options';
import {BowlTrial} from './bowl-trial';

const sections=[['bowls','試選兩碗'],['ordering','點餐畫面'],['create-bowls','後台建檔'],['groups','選料與辣度'],['price','主食計價'],['check','核對分裝']];
const pictures={
 item:[1190,'第一碗放在自選滷味類，範例使用 0 元起價，主食另計。','第一碗、第二碗分開建立，兩碗都放進「自選滷味」。'],
 attach:[776,'主食選擇群組已勾選第一碗和第二碗。','同一組主食可以套用到兩碗，不必把冬粉建兩次。'],
 extras:[896,'主食選擇的價格欄，冬粉 20 元、烏龍麵 30 元。','以 0 元起算，右側填主食的完整售價。'],
 select:[1136,'第一碗已選冬粉與不辣，尚未加配料，小計 20 元。','先選冬粉和不辣。還沒加菜時，這碗是 20 元。'],
 cart:[940,'第一碗冬粉不辣 60 元，第二碗烏龍麵小辣 100 元，餐點小計 160 元。','確認每碗都列出自己的食材和辣度。']
} as const;
function Shot({name}:{name:keyof typeof pictures}){
 const [height,alt,note]=pictures[name];
 const label=name==='cart'||name==='select'?'顧客點餐畫面':'商家後台設定';
 const src=image('menu/luwei/'+name+'.webp');
 return <figure className="tea-shot">
  <div>{label}</div>
  <Enlarge src={src} label={label} alt={alt}>
   <img src={src} width="780" height={height} loading="lazy" alt={alt}/>
  </Enlarge>
  <figcaption>{note}</figcaption>
 </figure>
}
export default function Luwei(){
 return <ShortArticle page="luwei" headline={<>滷味怎麼分碗點？<br/>每碗各選配料和辣度</>} visual={<figure className="column-photo"><img src={image(articles.luwei.cover)} width="1050" height="700" alt="分裝的兩碗滷味，左邊是豆干冬粉，右邊是小辣豬肉烏龍麵"/><figcaption>第一碗不辣，第二碗小辣。餐點為教學示意。</figcaption></figure>} lead={<>
  <p>一碗冬粉不辣，另一碗烏龍麵小辣。把「第一碗」和「第二碗」分開建成兩個餐點，客人就能各自選料。</p>
  <nav className="option-quick" aria-label="分碗設定快速查找"><a href="#bowls">試選兩碗 ↓</a><a href="#price">主食怎麼計價 ↓</a></nav>
 </>}>
 <Handoff example="最多能分幾碗、每碗必選什麼和配料價格"/>
 <div className="option-tutorial">
 <OptionIndex items={sections}/>
 <div className="tea-guide bowl-guide">
  <section id="bowls">
   <h2>兩碗怎麼分開選料？</h2>
   <p>把第二碗改成中辣，再取消豬肉片。第一碗維持不辣，第二碗少 45 元。</p>
   <BowlTrial/>
   <p className="demo-tip">這裡用 0 元起價示範。兩碗可以共用同一份配料清單，每碗的選擇和金額分開記錄。</p>
  </section>
  <section id="ordering">
   <h2>顧客怎麼點兩碗不同口味？</h2>
   <p>先把「第一碗」選好加入購物車，再點「第二碗」選另一種口味。只把第一碗的數量改成 2，店家看到的會是兩份相同的搭配。</p>
   <div className="tea-pair bowl-app">
    <div>
     <figure className="tea-shot" id="app-menu">
      <div>菜單上選第幾碗</div>
      <Enlarge src={image('menu/luwei/app-menu.webp')} label="自選滷味菜單" alt="自選滷味第一碗到第四碗分開排列，第一碗與第二碗以綠框標出，按加購選項計價。">
       <img src={image('menu/luwei/app-menu.webp')} width="780" height="1276" loading="lazy" alt="自選滷味第一碗到第四碗分開排列，第一碗與第二碗以綠框標出，按加購選項計價。"/>
      </Enlarge>
      <figcaption>圖中可分成四碗。店裡只提供兩碗，就建前兩個品項。</figcaption>
     </figure>
     <p className="tea-note">圖中的「按加購選項計價」表示金額會隨選料改變。<a href="#price">看每碗怎麼計價</a>。</p>
    </div>
    <figure className="tea-shot" id="app-detail">
     <div>點進第一碗，選口味和配料</div>
     <Enlarge src={image('menu/luwei/app-detail.webp')} label="第一碗選料與辣度" alt="第一碗選料畫面節錄，辣度、乾拌或湯滷各必選一項，再按加號選青菜與豆製品。">
       <img src={image('menu/luwei/app-detail.webp')} width="780" height="1876" loading="lazy" alt="第一碗選料畫面節錄，辣度、乾拌或湯滷各必選一項，再按加號選青菜與豆製品。"/>
      </Enlarge>
     <figcaption>選料畫面節錄。這家店有乾拌和湯滷，客人每碗各選一次。</figcaption>
    </figure>
   </div>
  </section>
  <section id="create-bowls">
   <h2>後台怎麼建第一碗和第二碗？</h2>
   <div className="tea-pair"><div>
    <p>店家上線後，進入<a href={url('backend','login')}>商家後台</a>的「價目表」，在全日菜單建立「自選滷味」類別。到「餐點」新增「第一碗｜自選滷味」和「第二碗｜自選滷味」，兩個都選這個類別。</p>
    <p><b>可用 0 元起價時</b>，這兩個餐點填 0 元，再把付費主食設為必選。若後台無法儲存，改用<a href="#price">含主食的 20 元起價</a>。</p>
    <p className="tea-note"><b>餐點說明可以這樣寫</b><br/>每碗請選一份主食，再選配料和辣度。要分裝請另外點第二碗。</p>
   </div><Shot name="item"/></div>
  </section>
  <section id="groups">
   <h2>辣度每碗選一次，配料自由加</h2>
   <p>在「自訂項目」建立下列群組。打開「編輯選項」，在「一般」挑選品項，在「價格」填每份金額，再到「自訂規則」設定能選幾份。這裡用 0 元起價示範。</p>
   <dl className="tea-plan">
    <div><dt>主食選擇</dt><dd>冬粉 20 元、烏龍麵 30 元</dd><dd>必選 1 份</dd></div>
    <div><dt>辣度</dt><dd>不辣、小辣、中辣，均不加價</dd><dd>必選 1 項</dd></div>
    <div><dt>青菜類</dt><dd>青江菜、高麗菜，每份 25 元</dd><dd>可選 0～2 份</dd></div>
    <div><dt>豆製品</dt><dd>豆干 15 元、凍豆腐 20 元</dd><dd>可選 0～2 份</dd></div>
    <div><dt>肉類</dt><dd>豬肉片 45 元、牛肉片 55 元</dd><dd>可選 0～2 份</dd></div>
    <div><dt>火鍋料類</dt><dd>魚餃 15 元、貢丸 20 元</dd><dd>可選 0～2 份</dd></div>
   </dl>
   <p className="tea-note"><b>店裡也有乾拌和湯滷？</b>　像<a href="#app-detail">上方的點餐畫面</a>，另外建立「口味選擇」，乾拌、湯滷各填 0 元，下限和最大數量都填 1。只賣一種做法的店家可以省略這組。</p>
   <div className="tea-pair"><div><h3>把同一組選項套用到兩碗</h3>
    <p>每組都到「新增至商品」，同時勾選第一碗和第二碗，再儲存。兩碗共用選項清單，客人仍能各自選不同的內容。</p>
    <p>主食和辣度的下限、最大數量都填 1。配料各組下限填 0、最大數量填 2。預設數量都填 0，讓客人自己選。</p>
    <p>共用群組調價會影響兩碗。如果第二碗有不同價格，請另建群組，只套用到第二碗。</p></div><Shot name="attach"/></div>
   <details><summary>想讓客人點兩份豆干，或只選菜不選麵？</summary>
    <p><b>兩份豆干</b>　在豆製品群組允許重複選取，最大數量至少填 2。每份 15 元，選兩份要多收 30 元。各組的數量上限分開計算。</p>
    <p><b>只選菜、不選麵</b>　可改用包含豆干或青菜的付費基本碗，主食改為選填。若主品項是 0 元，別讓所有付費選項都能跳過，否則可能只選辣度就完成一碗。</p>
   </details>
  </section>
  <section id="price">
   <h2>主食只收一次，兩種算法擇一</h2>
   <p>先確認後台是否接受 0 元起價。以冬粉 20 元、烏龍麵 30 元為例，無論用哪一種起價，選完烏龍麵、還沒加料時都應該是 30 元。</p>
   <div className="bowl-cost"><div><b>每碗 0 元起</b><span>冬粉 ＋20 元</span><span>烏龍麵 ＋30 元</span></div><div><b>每碗 20 元起</b><span>冬粉 ＋0 元</span><span>烏龍麵 ＋10 元</span></div></div>
   <p>兩種做法都要選一份主食。若用 20 元起價，說明請寫「已含冬粉，換烏龍麵補 10 元」。這時若烏龍麵仍填 30 元，還沒加料就會收到 50 元。</p>
   <div className="tea-pair"><Shot name="extras"/><Shot name="select"/></div>
  </section>
  <section id="check">
   <h2>對照原始範例，核對兩碗的分裝</h2>
   <div className="tea-pair"><div>
    <div className="bowl-ticket"><b>第一碗 · 不辣</b><p>冬粉 20 ＋ 青江菜 25 ＋ 豆干 15</p><strong>60 元</strong></div>
    <div className="bowl-ticket"><b>第二碗 · 小辣</b><p>烏龍麵 30 ＋ 高麗菜 25 ＋ 豬肉片 45</p><strong>100 元</strong></div>
    <p>按試選區的「重設」即可還原這組搭配。兩碗餐點小計應為 <b>160 元</b>。在顧客端試點時，分別核對每碗的主食、辣度和配料。核對到購物車就好，不用送出訂單。</p>
   </div><Shot name="cart"/></div>
   <details><summary>第二碗找不到，或少了一組配料？</summary>
    <p>整碗看不到，先查第二碗有沒有放進「自選滷味」，再看<a href={url('editing','categories')}>類別是否掛在供應中的菜單</a>。只有少一組料，就回到那一組的「新增至商品」，確認第二碗已勾選。</p>
    <p>第一碗、第二碗是方便分裝的品名，沒有強制點餐順序。即使客人只點第二碗，也要能單獨完成選料與計價。</p>
   </details>
   <p className="tea-note">想把固定內容做成一份？<a href={url('combo','fixed')}>看固定套餐教學</a>。有很多食材需要一次建好？<a href={url('menuBatch')}>看菜單客服寄信範例</a>。</p>
  </section>
 </div>
 </div>
 </ShortArticle>
}
