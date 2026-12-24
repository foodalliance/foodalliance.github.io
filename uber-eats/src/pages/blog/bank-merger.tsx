import {useState} from 'react';
import {ArrowDown,ArrowRight,ArrowUpRight,ShieldCheck} from 'lucide-react';
import {image,url} from '../../site';
import {ShortArticle} from '../../shared/short-article';

const banks=[
 {id:'kingstown',old:'京城銀行',code:'054',next:'永豐銀行',now:'807',digits:12,
  lookup:'2026 年底前可到京城銀行分行查詢。合併後，請到永豐銀行各分行臨櫃查詢，並核對分行資料。',
  transfer:'合併後一年內，永豐公告所列的臨櫃匯款及匯入款項可用 807 搭配原 12 碼帳號轉入。網銀、行動銀行跨行轉帳則應改用新帳號。請用銀行提供的新資料辦理收款變更。',
  links:[['合併公告','https://bank.sinopac.com/sinopacBT/merge/merge/notice/announcement.html'],['個人戶說明','https://bank.sinopac.com/sinopacBT/merge/merge/personal/personal-deposit.html'],['企業戶說明','https://bank.sinopac.com/sinopacBT/merge/merge/corporate-customer/corporate-deposit.html']]},
 {id:'shinkong',old:'新光銀行',code:'103',next:'台新銀行',now:'812',digits:13,
  lookup:'合併前，原新光網銀或行動銀行會員可先登入查詢。合併後可到台新網銀、行動銀行或 Richart App 的「新光專區」查看。部分分行也會更名。',
  transfer:'台新公告指出，臨櫃匯款及票據交換所的 ACH 媒體入扣帳原則上會自動轉換。其他交易要看各自的適用條件。若使用虛擬帳號，請另外向銀行確認。',
  links:[['合併公告','https://mkp.taishinbank.com.tw/s/2026/merger/index.html'],['帳號與轉帳說明','https://mkp.taishinbank.com.tw/s/2026/merger/rights/rights-item2.html']]}
];
function Checklist(){
 const items=[
  ['向銀行查新帳號','記下銀行、分行、戶名與完整帳號。不要自己在舊帳號前面補零。'],
  ['對照店裡的收款資料',<>依<a href={url('backend','sign-in')}>後台登入教學</a>選對門市，打開「付款」查看帳戶資訊。看不到完整帳號時，請帳務客服協助核對。</>],
  ['確認下一筆款項匯到哪裡',<>資料有差異，請先確認新帳號何時可收款，再和帳務客服確認變更時間。若已一致，留意下一期的實際入帳紀錄即可。</>]
 ] as const;
 const [done,setDone]=useState<boolean[]>(items.map(()=>false));
 return <section className="bank-check">
  <div><h2 id="check">收款資料核對清單</h2><span role="status">已核對 {done.filter(Boolean).length} / {items.length}</span></div>
  {items.map(([title,desc],i)=><div key={title}><label><input type="checkbox" checked={done[i]} onChange={()=>setDone(old=>old.map((v,j)=>j===i?!v:v))}/>{title}</label><p>{desc}</p></div>)}
  <small>勾選只供自己核對，離開後不保留，也不會送出申請。</small>
 </section>
}
export function BankMerger(){
 return <ShortArticle page="bankMerger" visual={<figure className="column-photo bank-photo">
  <img src={image('hero/bank-merger.webp')} width="1536" height="1024" alt="餐館老闆在櫃檯用平板核對存摺資料"/>
 </figure>} lead={<>
  <p>2027 年 1 月 1 日起，原京城、新光兩家銀行的一般台幣存款帳號都會換成 14 碼。用這兩家銀行收款的店家，請先核對後台資料，有差異再聯繫帳務客服。</p>
  <nav className="bank-pick" aria-label="依原收款銀行查看">{banks.map(b=><a href={'#'+b.id} key={b.id}>{b.old}<ArrowDown size={17}/></a>)}</nav>
  <a className="bank-more" href="#more">用其他銀行？看店家常用教學 →</a>
 </>}>
 <div className="bank-grid">{banks.map(b=><section id={b.id} key={b.id}>
  <h2><span>{b.old}<small>{b.code} · {b.digits} 碼</small></span><ArrowRight aria-label="合併至"/><span>{b.next}<small>{b.now} · 14 碼</small></span></h2>
  <h3>去哪裡查新帳號？</h3><p>{b.lookup}</p>
  <h3>舊帳號還能收到錢嗎？</h3><p>{b.transfer}</p>
  <footer>{b.links.map(([label,link])=><a key={link} href={link} target="_blank" rel="noopener noreferrer" aria-label={b.next+label+'（另開分頁）'}>{label}<ArrowUpRight size={15}/></a>)}</footer>
 </section>)}</div>
 <div className="column-body help-body bank-body">
  <h2>舊帳號還收得到錢，也要更新嗎？</h2>
  <p>即使舊帳號這次有收到錢，也無法據此確認 Uber Eats 已更新收款資料。銀行的轉入措施依交易方式而定，目前無法確認每筆平台撥款適用哪一種。</p>
  <Checklist/>
  <h2 id="change">資料不同，什麼時候申請修改？</h2>
  <p>拿到新帳號就可以先詢問。若銀行告知元旦起才能使用，請在信裡註明，確認送件時機及這一期款項的去向。別把方便接電話的時間當成指定生效日。</p>
  <a className="bank-action" href={url('bankChange','draft')}>複製銀行變更信件範本 <ArrowRight size={19}/></a>
  <p>寄出後留意核對電話，確認後台已更新，再依文件狀態<a href={url('aml','upload')}>上傳新存摺封面</a>。若款項已撥出卻沒收到，請<a href={url('paymentTrace','sent')}>先查這筆匯款</a>，不必重寄變更申請。</p>
  <aside className="bank-safe"><ShieldCheck aria-hidden="true"/>遇到自稱協助銀行合併的來電，請勿告知密碼或簡訊驗證碼，也不要操作 ATM。掛斷後自行撥打銀行客服確認。</aside>
  <h2 id="more">店裡常用的教學與工具</h2>
  <div className="bank-guides">{([['paymentTrace','查帳期與入帳金額','backend/dashboard.png'],['aml','確認存摺與驗證文件','aml/preparation.webp'],['tools','調整餐點與封面照片','dishes/pork-set.webp']] as const).map(([page,label,photo])=><a key={page} href={url(page)}><img src={image(photo)} alt="" loading="lazy"/><span>{label}</span><ArrowRight size={17}/></a>)}</div>
 </div></ShortArticle>
}
