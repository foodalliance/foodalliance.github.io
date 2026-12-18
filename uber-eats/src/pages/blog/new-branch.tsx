import {Store} from 'lucide-react';
import {url} from '../../site';
import {ShortArticle} from '../../shared/short-article';
import {SignupLinks} from './signup-contact';

const example=[
 ['地點','台北大安店','新竹東區店'],
 ['開幕','營業中','下月試營運'],
 ['簽約','總部','待總部確認'],
 ['供餐','06:00–14:00','07:00–13:00'],
 ['蛋餅','35 元','40 元'],
 ['炸物','全天供應','暫時不賣']
];
export default function NewBranch(){
 return <ShortArticle page="newBranch" lead={<>
  <p>原店繼續營業，準備開第二家店？先把新店地區、預計開幕日和想參考的原店告訴專員。專員會和您確認簽約窗口、需要的資料，以及哪些菜單內容可以沿用。</p>
  <SignupLinks/>
  <p className="service-note">原店搬到新地址，沒有多開一家？請看<a href={url('storeInfo')}>原店地址變更說明</a>。</p>
 </>} visual={<div className="branch-sheet">
  <table><caption><Store size={20} aria-hidden="true"/> 早餐店展店範例</caption>
   <thead><tr><th scope="col">核對項目</th><th scope="col">原店</th><th scope="col">新分店</th></tr></thead>
   <tbody>{example.map(([key,a,b])=><tr key={key}><th scope="row">{key}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
  </table>
 </div>}>
  <div className="column-body help-body branch-guide">
   <h2 id="contact">第一則 LINE，這樣說就可以</h2>
   <blockquote className="merchant-note">您好，我們是台北大安區的早餐店，預計下個月在新竹市東區開第二家。新店是加盟店，想參考原店菜單，部分品項和價格會調整。請問要怎麼辦理？</blockquote>
   <p>開幕日還沒定，可以先說預計月份。若打算一次開多家，每家店各列一行，寫上店名、地區、預計開幕日和主要聯絡人。</p>
   <h2 id="owner">直營店、加盟店，誰負責申請？</h2>
   <dl>
    <div><dt>直營分店</dt><dd>先問總部是否已有統一的申辦窗口。若由總部簽約、店長負責現場接單，請分別確認誰核對合約與收款資料、誰安排設備和試單。</dd></div>
    <div><dt>加盟分店</dt><dd>先向品牌確認由總部或加盟主簽約、誰管理菜單與售價。若總部已送件，先向原窗口<a href={url('applicationTime','stages')}>詢問進度</a>，避免重複申請。</dd></div>
   </dl>
   <h2 id="menu-differences">能沿用原店的菜單嗎？</h2>
   <p>可以先拿原店菜單當範本，請專員確認哪些內容能沿用。若有好幾家分店，請指明要參考哪一家。即使兩店招牌相同，也要分開確認帳號、合約與收款設定。</p>
   <p>以表中的早餐店為例，新竹店晚一小時開、早一小時收。除了把蛋餅改成 40 元，還要檢查早餐套餐裡是否仍能加購炸物。若只移除單點炸物，顧客可能還是能從套餐選到。</p>
   <h2 id="opening-check">開賣前，用顧客的角度看一次</h2>
   <p>先在後台確認選到新分店，再核對地址、<a href={url('editing')+'hours/'}>供餐時段</a>、價格和加購選項。若由總部或收銀系統管理菜單，請先和管理人確認修改方式。</p>
   <p>準備開賣時，確認<a href={url('frontdesk','activate')}>接單平板已開通</a>。在供餐時段用顧客 App 選擇新店附近的外送地址，找到正確分店，把一份套餐加進購物車，檢查總價與選項即可，不必送出訂單。</p>
   <p>身邊也有朋友準備開店？<a href={url('signupContact','refer')}>把申辦專員的聯絡方式轉給他</a>。</p>
  </div>
 </ShortArticle>
}
