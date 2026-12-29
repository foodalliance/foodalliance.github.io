import {ReviewList,SetupSteps} from '../../shared/setup-guide';
import {ArrowUpRight,ChevronDown,CircleAlert,ReceiptText} from 'lucide-react';
import {url} from '../../site';
import {TutorialImage} from '../../shared/tutorial';
import {LineLink} from '../../shared/contact';

const registration='https://www.etax.nat.gov.tw/etwmain/online-service/publicity-inquiry/taxation-registration';
const sections=[['status','怎麼勾選'],['fields','後台填寫'],['example','填寫範例'],['review','核對清單']];
const checklist=[
 '門市、登記名稱、地址及郵遞區號正確。',
 '統編及勾選項目符合這家店的稅籍狀態。',
 '收件信箱拼寫正確，能收到電子發票。',
 '已讀完並同意後台的免責聲明。'
];

function InvoiceArt(){
 return <svg className="bs-art" aria-hidden="true" viewBox="0 0 210 152" fill="none" stroke="#103928" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
  <ellipse cx="104" cy="139" rx="90" ry="7" stroke="none" fill="#d7ebde"/>
  <path fill="#a8efbf" d="M26 73 96 24l70 49v59H26z"/>
  <path fill="white" d="M45 113V12l11 6 11-6 11 6 11-6 11 6 11-6 11 6 11-6 12 6v95z"/>
  <path d="M61 37h43m-43 15h68M61 66h30m24 0h14M61 80h30m24 0h14"/>
  <path fill="#83dfa3" d="M26 73l70 44 70-44v57q0 7-7 7H33q-7 0-7-7Z"/>
  <path d="m29 134 50-28m33 0 50 28"/>
  <circle cx="162" cy="92" r="29" fill="#fff"/>
  <path d="m149 92 9 9 17-19" strokeWidth="6" stroke="#008544"/>
 </svg>
}

export default function InvoiceSetup(){
 return <article className="bs wrap invoice-guide">
  <header className="bs-head">
   <div>
    <a href={url('join','invoice-setup')} className="bs-kicker"><ReceiptText size={19} aria-hidden="true"/>上線前設定・申辦第 07 步</a>
    <h1>發票資訊怎麼填？</h1>
    <p>這裡設定的是 Uber Eats 開給店家的<b>平台服務費發票</b>。給顧客的餐費發票另行處理。</p>
   </div>
   <InvoiceArt/>
  </header>
  <div role="navigation" className="bs-nav" aria-label="發票設定教學目錄">{sections.map(([id,label])=><a key={id} href={'#'+id}>{label}<ChevronDown size={16} aria-hidden="true"/></a>)}</div>
  <section id="status">
   <h2><span>01</span>有統編，還要勾「免用」嗎？</h2>
   <p><b>有統編就填 8 碼。</b>是否勾選「無需開立統一發票」，要看這家店是否經核定免用。</p>
   <table className="invoice-options" aria-label="三種商家稅籍狀況與發票設定">
    <thead><tr><th scope="col">店家情況</th><th scope="col">統編欄</th><th scope="col">後台怎麼勾</th></tr></thead>
    <tbody>
     <tr><th scope="row">無統編</th><td>留空</td><td>先讀上方的未登記聲明，<b>符合全部條件才勾選</b>。</td></tr>
     <tr><th scope="row">有統編<br/>免用發票</th><td>填 8 碼</td><td>勾選統編欄下方的「無需開立統一發票」。</td></tr>
     <tr><th scope="row">有統編<br/>使用發票</th><td>填 8 碼</td><td>上方的未登記聲明和下方的免用選項<b>都不勾</b>。</td></tr>
    </tbody>
   </table>
   <aside className="bs-warning">
    <h3><CircleAlert size={22} aria-hidden="true"/>統編申請中，或不確定是否免用？</h3>
    <p>先向記帳人員或國稅局確認，別只看營業額自行判斷。已有統編的店家，即使免用發票，也不要勾未登記聲明。</p>
   </aside>
   <p className="invoice-lookup">忘了登記全名或統編？可用營業人名稱、統編或稅籍登記地址查詢。<br/>
    <a href={registration} target="_blank" rel="noopener noreferrer">查詢財政部稅籍資料 <ArrowUpRight size={17} aria-hidden="true"/></a>
   </p>
  </section>
  <section id="fields">
   <h2><span>02</span>到哪裡設定發票？</h2>
   <p>新店或分店可請<a href="#help">承辦專員協助設定</a>。自行操作時，依登入後看到的畫面選擇入口。</p>
   <div className="bs-pair">
    <div>
     <h3>登入商家後台，先選對門市</h3>
     <p>開啟歡迎信，或依<a href={url('backend','login')}>後台登入教學</a>進入 Uber Eats Manager。管理多家店時，先核對店名和地址。</p>
     <p><b>新店還在提交上線資料</b><br/>在待設定的門市按「繼續」，進入「設定付款方式」，找到「更新收據資訊」。</p>
     <p><b>已進入後台首頁</b><br/>在左側選「付款」→「發票設定」。已有資料時先核對，不用全部重填。</p>
    </div>
    <TutorialImage file="aml/manager/invoice.png" caption="查看發票設定與基本資料欄位" alt="商家管理後台左側展開付款，選發票設定，右側填寫公司或法定名稱、地址、郵遞區號和電子郵件地址。" focus={[.16,.79]}/>
   </div>
   <div className="bs-pair invoice-fields">
    <div>
     <h3>逐欄核對商家資料</h3>
     <dl className="bs-fields">
      <div><dt>公司／法定名稱</dt><dd>有統編請照稅籍登記全名填寫，別只填招牌或品牌名稱。無統編請核對簽約資料，名稱不確定時先請專員確認。</dd></div>
      <div><dt>地址與郵遞區號</dt><dd>依登記或簽約資料核對縣市、行政區、街道和門牌。郵遞區號請填 <b>3+2 碼，共 5 碼</b>，不用輸入「+」號。</dd></div>
      <div><dt>電子郵件地址</dt><dd>填入能收到平台服務費發票的聯絡信箱。留意英文拼字、數字和網域，避免漏信。</dd></div>
      <div><dt>統一編號與聲明</dt><dd>對照<a href="#status">三種店家情況</a>勾選。最後的「免責聲明」是另一個欄位，請另外閱讀。</dd></div>
     </dl>
    </div>
    <div>
     <TutorialImage file="aml/manager/invoice-fields.png" caption="查看統編、免用選項與送出位置" alt="統編欄上方是未登記聲明，下方是無需開立統一發票的選項，最下方另有免責聲明與送出按鈕。" focus={[.7,.29]}/>
     <p className="bs-small">圖中方框標出各欄位置，請依自己的情況勾選。圖中的統編和郵遞區號均為範例。</p>
    </div>
   </div>
  </section>
  <section id="example">
   <h2><span>03</span>用個人戶收款，發票填誰？</h2>
   <p>假設「禾日小館」的登記名稱是「禾日餐飲行」，屬於獨資行號，有統編且經核定免用統一發票。負責人王小明使用本人的個人戶收款。</p>
   <dl className="bs-accounts">
    <div><dt>第 06 步<br/>收款銀行</dt><dd>收款戶名填「王小明」，證號填本人的身分證字號。</dd></div>
    <div><dt>第 07 步<br/>發票設定</dt><dd>名稱填「禾日餐飲行」，填入<b>行號的 8 碼統編</b>，並勾選「無需開立統一發票」。</dd></div>
   </dl>
   <p className="bs-tip"><b>收款用個人戶，發票欄仍要看店家的稅籍。</b>請勿把身分證字號填進統編欄。分店或加盟店也要先核對本店的簽約與登記資料，別直接沿用總部統編。</p>
  </section>
  <section id="review">
   <h2><span>04</span>送出前，最後核對四件事</h2>
   <ReviewList items={checklist}/>
   <p><b>確認後，在後台按「送出」。</b>回到門市待辦，依<a href={url('aml','checklist')}>店家登記型態準備文件</a>，再<a href={url('aml','upload')}>上傳洗錢防制驗證文件</a>。</p>
   <SetupSteps page="invoiceSetup"/>
   <aside className="bs-contact" id="help">
    <div>
     <h3>不確定該勾哪一格？先別送出</h3>
     <p>申辦中請先找原承辦專員，說明有沒有統編、是否免用統一發票。還沒申辦，可用 LINE 詢問。</p>
     <p className="bs-small">不需要提供登入密碼或驗證碼。稅籍與開票義務請向記帳人員或國稅局確認。</p>
    </div>
    <LineLink intent="documents">聯繫申辦專員</LineLink>
   </aside>
   <p className="bs-small">操作畫面及欄位參考 Uber Eats 台灣「提交上線資料」、「發票資訊填寫教學」及「發票開立規範」。實際欄位依商家後台顯示為準。</p>
  </section>
 </article>
}
