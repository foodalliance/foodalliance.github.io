import {Intro} from '../../shared/intro';
import type {ActionProps} from '../../shared/types';
import {dishes,image,url,pages} from '../../site';

const examples=[
 ['便當、小吃','招牌主餐搭配平常出餐的配菜，讓人看得出一份餐點有哪些內容。'],
 ['飲料、咖啡','挑選有代表性的飲品，讓茶色、奶泡或配料在照片裡看得清楚。'],
 ['早餐、輕食','三明治切開後露出內餡，讓客人看見雞蛋、肉片和蔬菜的份量。'],
 ['甜點、烘焙','選擇有特色的口味，拍出酥皮層次、內餡和實際販售的顆數。']
];
export default function Photos(actions:ActionProps){
 return <>
  <Intro actions={actions} title="5 張餐點照＋1 張封面照" lead="申辦時可以請專員安排免費拍攝。已有喜歡的成品照，也能自行提供，讓專員協助上傳。" cover={pages.photos.cover} alt="半熟蛋與青菜搭配滷肉飯" intent="photos" cta="用 LINE 詢問免費拍攝">
   <a className="text-link" href="#replace-photo">已經有照片？</a>
  </Intro>
  <section className="ideas"><div className="wrap">
   <h2>挑哪五道菜來拍？</h2>
   <p>先挑店裡的招牌，再補足不同類別的餐點。下面是幾種店型的拍攝示意。</p>
   <div className="ideas-list">{examples.map(([label,copy],i)=><article key={label}>
    <img loading="lazy" src={image('dishes/'+dishes[i]+'.webp')} alt={label+'餐點示意'} width="625" height="625"/>
    <h3>{label}</h3><p>{copy}</p>
   </article>)}</div>
  </div></section>
  <section className="wrap topic-list" id="replace-photo"><h2>自備照片和後續換圖</h2>
    <div>
     <article><h3>想用自己的照片</h3><p>把餐點原圖和對應的品名一起傳給專員，另外標示哪張想用作封面。挑選能代表店家、份量與實際供餐一致的照片。</p><a className="text-link" href={url('tools')}>調整餐點照與封面照尺寸</a></article>
     <article><h3>上線後想換一張</h3><p>進入商家後台的價目表，找到對應餐點，上傳照片並儲存。若畫面提示送審，請一併提交。審核通過後，客人就能看到新照片。</p><a className="text-link" href={url('editing','photos')}>看換圖步驟和照片規格</a></article>
    </div>
  </section>
 </>
}
