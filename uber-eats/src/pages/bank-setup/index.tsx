import {ReviewList,SetupSteps} from '../../shared/setup-guide';
import {ArrowRight,ArrowUpRight,CircleAlert,ChevronDown,Landmark,Languages,MapPin,ShieldCheck} from 'lucide-react';
import {url} from '../../site';
import {TutorialImage} from '../../shared/tutorial';
import {LineLink} from '../../shared/contact';

const bankTool='https://www.cbc.gov.tw/tw/sp-bank-qform-1.html';
const nameTool='https://www.boca.gov.tw/sp-natr-singleform-1.html';
const addressTool='https://www.post.gov.tw/post/internet/SearchZone/index.jsp?ID=130112';
const sections=[['account','適用帳戶'],['fields','後台填寫'],['english','英文範例'],['review','核對清單']];
const accountTypes=[
 ['無統編','簽約負責人的個人帳戶'],
 ['獨資行號','行號帳戶，或登記負責人本人的個人帳戶'],
 ['合夥行號','合夥行號的帳戶，不能用其中一位合夥人的個人帳戶'],
 ['公司或組織','簽約公司、合作社或組織名下的帳戶']
];

function BankArt(){
 return <svg aria-hidden="true" className="bs-art" viewBox="0 0 210 152" fill="none" stroke="#103928" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
  <ellipse cx="106" cy="139" rx="94" ry="7" stroke="none" fill="#d7ebde"/>
  <path fill="#fff" d="M30 47h119v76H30z"/>
  <path fill="#85e5a2" d="M18 44 89 9l72 35v11H18z"/>
  <circle cx="89" cy="34" r="8" fill="white"/>
  {[35,67,99,131].map(x=><path key={x} d={'M'+x+' 55v60h13V55'} fill="#d4f6dc"/>)}
  <path fill="white" d="M25 115h129v11H25z"/><path fill="#85e5a2" d="M18 126h143v11H18z"/>
  <g transform="rotate(-8 149 105)">
   <rect x="104" y="76" width="91" height="57" rx="7" fill="#fff"/>
   <path d="M104 88h91v12h-91z" fill="#103928"/><path d="M115 114h24m-24 8h14"/>
  </g>
  <circle cx="177" cy="121" r="22" fill="#85e5a2"/><path d="m167 121 7 7 13-15" strokeWidth="5"/>
 </svg>
}

export default function BankSetup(){
 return <article className="bs wrap">
  <header className="bs-head">
   <div>
    <a href={url('join','payment-setup')} className="bs-kicker"><Landmark size={19} aria-hidden="true"/>上線前設定・申辦第 06 步</a>
    <h1>收款銀行怎麼設定？</h1>
    <p>戶名照存摺填寫，<b>證號要看收款帳戶類型。</b></p>
   </div>
   <BankArt/>
  </header>
  <div role="navigation" className="bs-nav" aria-label="收款銀行教學目錄">{sections.map(([id,label])=><a key={id} href={'#'+id}>{label}<ChevronDown size={16} aria-hidden="true"/></a>)}</div>
  <p className="bs-change">已填錯或想換帳戶？<a href={url('bankChange')}>帳戶變更教學 <ArrowRight size={16} aria-hidden="true"/></a></p>
  <section id="account">
   <h2><span>01</span>可以用誰的帳戶？</h2>
   <p>先看簽約時的商家名稱與負責人。若有統編，還要確認登記的是獨資、合夥或公司。</p>
   <dl className="bs-accounts">{accountTypes.map(([type,owner])=><div key={type}><dt>{type}</dt><dd>{owner}</dd></div>)}</dl>
   <p className="bs-tip"><b>一人開的有限公司，能用自己的帳戶嗎？</b>即使只有一位股東，有限公司仍要用公司帳戶。若不確定登記類型，可先<a href={url('aml','lookup')}>查商業或公司登記</a>，再請申辦專員一起核對。</p>
  </section>
  <section id="fields">
   <h2><span>02</span>到商家後台新增銀行帳戶</h2>
   <p>新店或分店可請<a href="#help">承辦專員協助設定</a>。已有資料就先核對，無須重複新增。</p>
   <div className="setup-skip"><a href="#account-check">戶名與證號 ↓</a><a href="#bank-code">查分行代碼 ↓</a></div>
   <div className="bs-pair">
    <div>
     <h3>先選對門市，再找「付款」</h3>
     <p>從歡迎信或<a href={url('backend','login')}>商家後台登入教學</a>進入。管理多家店時，先確認店名和地址。</p>
     <p><b>還在設定新店</b><br/>在待設定的門市按「繼續」，依提示找到「設定付款方式」，再新增銀行帳戶資訊。</p>
     <p><b>已進入後台首頁</b><br/>選「付款」→「銀行」→「新增」。</p>
    </div>
    <TutorialImage file="aml/manager/bank.png" caption="查看「付款」和「銀行」的位置" alt="後台左側展開付款，選銀行，再點銀行帳戶詳細資訊下方的新增。" focus={[.18,.69]}/>
   </div>
   <p className="bs-safe"><ShieldCheck size={22} aria-hidden="true"/>如需再次驗證，請本人在商家後台操作。不要把密碼、簡訊驗證碼或網銀登入資料交給他人。</p>
   <aside className="bs-warning" id="account-check" aria-labelledby="check-title">
    <h3 id="check-title"><CircleAlert size={23} aria-hidden="true"/>填寫前，先核對戶名和證號</h3>
    <p><b>「帳戶所有人姓名」可能會自動帶入店名。</b>例如畫面顯示「禾日小館」，存摺卻寫「王小明」，就要改填存摺上的完整戶名。</p>
    <table aria-label="中文戶名與證號填寫範例">
     <thead><tr><th scope="col">帳戶</th><th scope="col">戶名範例</th><th scope="col">應填證號</th></tr></thead>
     <tbody>
      <tr><th scope="row">個人戶</th><td>王小明</td><td><span>本人</span><span>身分證字號</span></td></tr>
      <tr><th scope="row">公司戶</th><td>禾日餐飲有限公司</td><td><span>公司</span><span>統一編號</span></td></tr>
     </tbody>
    </table>
    <p><b>簽約有統編，也不一定填統編。</b>例如，獨資行號簽約時有統編，但選用負責人的個人戶收款，仍要填負責人的身分證字號。</p>
    <p><b>簽約時沒有使用統編，就不能用公司戶。</b>請使用簽約負責人本人的個人戶。若不確定可用哪種帳戶，先看<a href="#account">帳戶類型對照表</a>。</p>
   </aside>
   <div className="bs-pair" id="bank-code">
    <div>
     <h3>核對銀行、分行與帳號</h3>
     <dl className="bs-fields">
      <div><dt>銀行名稱與代碼</dt><dd>填寫銀行和開戶分行全名。若後台只有一格銀行代碼，請填完整 7 碼，包含銀行 3 碼和分行 4 碼。分成兩格時依欄位分開填。</dd></div>
      <div><dt>不確定分行代碼怎麼查？</dt><dd>可在中央銀行的查詢系統選「金融機構名稱」，輸入銀行與分行名稱。<b>請核對開戶分行，別選成店家附近的分行。</b>查不到或名稱不一致時，請直接詢問開戶銀行。<br/>
       <a href={bankTool} target="_blank" rel="noopener noreferrer">查詢銀行與分行代碼 <ArrowUpRight size={17} aria-hidden="true"/></a>
      </dd></div>
      <div><dt>銀行帳號</dt><dd>使用台幣收款帳號，開頭的 0 要保留。別填成金融卡卡號，也別把銀行代碼加到帳號前面。</dd></div>
     </dl>
    </div>
    <div><TutorialImage file="aml/manager/bank-fields.png" caption="查看銀行帳戶欄位" alt="後台銀行帳戶詳細資訊範例，包含中英文戶名、地址、銀行分行、帳號、代碼、證號和帳戶類型。" focus={[.42,.45]}/>
     <p className="bs-small">圖中資料僅供辨認欄位。存摺若並列商號與負責人，請核對完整戶名。行號的帳戶類型若不確定，請先問申辦專員。</p>
    </div>
   </div>
  </section>
  <section id="english">
   <h2><span>03</span>英文戶名和地址怎麼填？</h2>
   <p><b>英文戶名以銀行留存的拼法為準。</b>若證件、卡片或翻譯結果與銀行資料不同，請先向銀行確認。</p>
   <div className="bs-examples">
    <div id="name">
     <h3><Languages aria-hidden="true"/>個人英文姓名</h3>
     <p>可先參考<b>護照或信用卡上的英文姓名</b>，再核對銀行留存的拼法。需要翻譯時，可用外交部領事事務局的工具，輸入姓和名，參考常用的「威妥瑪（WG）」拼音。</p>
     <div className="bs-sample"><span>王小明</span><samp>WANG, HSIAO-MING</samp><strong>WANG HSIAO MING</strong></div>
     <p>將標點改為空格，姓、名各音節間留一格。行號或公司戶請查銀行登記的英文全名，勿用負責人姓名代替。</p>
     <a href={nameTool} target="_blank" rel="noopener noreferrer">查詢姓名拼音 <ArrowUpRight size={17} aria-hidden="true"/></a>
    </div>
    <div id="address">
     <h3><MapPin aria-hidden="true"/>帳戶持有人英文地址</h3>
     <p>可用<b>中華郵政的中文地址英譯系統</b>查詢。依序選縣市、鄉鎮市區和路名，再填門牌、樓層等資料。</p>
     <div className="bs-sample"><span>門牌為 15 之 1 號</span><samp>No. 15-1, Zhongshan Rd.</samp><strong>No 15-1 Zhongshan Rd</strong></div>
     <p>將逗號、句點等標點改為空格。門牌的短橫要保留，<b>15 之 1 號寫成 No 15-1</b>。請接著填完其餘地址。</p>
     <a href={addressTool} target="_blank" rel="noopener noreferrer">查詢英文地址 <ArrowUpRight size={17} aria-hidden="true"/></a>
    </div>
   </div>
  </section>
  <section id="review">
   <h2><span>04</span>按「新增」前，再核對一次</h2>
   <div className="bs-pair">
    <div>
     <ReviewList items={['門市選對，帳戶符合簽約身分。','中英文戶名與銀行資料一致。','證號已依收款帳戶類型填寫。','分行、代碼和帳號正確，開頭的 0 已保留。','帳戶證明與後台資料一致。']}/>
     <p><b>已新增的帳戶如需更正，請看<a href={url('bankChange')}>帳戶變更教學</a>。</b></p>
    </div>
    <div><TutorialImage file="aml/examples/account.png" caption="查看存摺與網銀證明" alt="紙本存摺封面和網路銀行帳戶資料示意，請確認銀行名稱及完整戶名清楚可辨。" focus={[.72,.51]}/>
     <p className="bs-small">紙本存摺封面要拍到四角。網銀畫面須看得到銀行名稱及戶名，請勿用交易明細代替。</p>
    </div>
   </div>
   <p className="bs-tip"><b>確認無誤後，按「新增」。</b>接著核對<a href={url('invoiceSetup')}>發票資訊</a>，再按後台提示<a href={url('aml','upload')}>上傳驗證文件</a>。只換存摺照片無法更改收款帳戶。</p>
   <SetupSteps page="bankSetup"/>
   <aside className="bs-contact" id="help">
    <div>
     <h3>有欄位不確定？先別送出</h3>
     <p>新店或分店申辦中，請先找原承辦專員核對。還沒申辦，可用 LINE 詢問。</p>
     <p className="bs-small">先說明帳戶類型和有疑問的欄位即可，不用傳完整帳號或證件照片。</p>
    </div>
    <LineLink intent="documents">聯繫申辦專員</LineLink>
   </aside>
   <p className="bs-small">參考 Uber Eats 台灣「提交上線資料」、「商家夥伴銀行收款帳戶常見問題」及「商家洗錢防制驗證說明」。畫面取自官方教學。英文標點整理為填寫建議，請依銀行資料及後台提示操作。</p>
  </section>
 </article>
}
