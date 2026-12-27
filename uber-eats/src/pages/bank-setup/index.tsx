import {ArrowRight,ArrowUpRight,Check,ChevronDown,Landmark,Languages,MapPin,ShieldCheck} from 'lucide-react';
import {url} from '../../site';
import {TutorialImage} from '../../shared/tutorial';
import {LineLink} from '../../shared/contact';

const nameTool='https://www.boca.gov.tw/sp-natr-singleform-1.html';
const addressTool='https://www.post.gov.tw/post/internet/SearchZone/index.jsp?ID=130112';
const sections=[['account','適用帳戶'],['fields','後台填寫'],['english','英文範例'],['review','最後檢查']];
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
    <p>第一次設定 Uber Eats 收款帳戶，先確認能用誰的帳戶，再拿存摺對照後台填寫。</p>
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
   <div className="bs-pair">
    <div>
     <h3>先選對門市，再找「付款」</h3>
     <p>從歡迎信或<a href={url('backend','login')}>商家後台登入教學</a>進入。管理多家店時，先確認店名和地址。</p>
     <p><b>還在設定新店</b><br/>在待設定的門市按「繼續」，依提示找到「設定付款方式」，再新增銀行帳戶資訊。</p>
     <p><b>已進入後台首頁</b><br/>選「付款」→「銀行」→「新增」。若已有帳戶，請先核對，無須再建一筆。</p>
    </div>
    <TutorialImage file="aml/manager/bank.png" caption="查看「付款」和「銀行」的位置" alt="後台左側展開付款，選銀行，再點銀行帳戶詳細資訊下方的新增。" focus={[.18,.69]}/>
   </div>
   <p className="bs-safe"><ShieldCheck size={22} aria-hidden="true"/>如需再次驗證，請本人在商家後台操作。不要把密碼、簡訊驗證碼或網銀登入資料交給他人。</p>
   <div className="bs-pair">
    <div>
     <h3>對照存摺，逐欄填寫</h3>
     <dl className="bs-fields">
      <div><dt>帳戶類型與證號</dt><dd>依實際收款帳戶選擇。個人戶填本人身分證字號，公司戶填公司統編。若用行號帳戶但選項不清楚，先請專員核對。</dd></div>
      <div><dt>帳戶所有人姓名</dt><dd>照銀行留存的完整戶名填寫。存摺若同時列出商號和負責人，兩者都要核對，別只填外送平台上的店名。</dd></div>
      <div><dt>銀行名稱與代碼</dt><dd>填銀行和開戶分行全名。若畫面只有一格銀行代碼，填完整 7 碼，包含銀行 3 碼和分行 4 碼。分成兩格時依欄位分開填。</dd></div>
      <div><dt>銀行帳號</dt><dd>使用台幣收款帳號，開頭的 0 要保留。別填成金融卡卡號，也別把銀行代碼加到帳號前面。</dd></div>
     </dl>
    </div>
    <div><TutorialImage file="aml/manager/bank-fields.png" caption="查看銀行帳戶欄位" alt="後台銀行帳戶詳細資訊範例，包含中英文戶名、地址、銀行分行、帳號、代碼、證號和帳戶類型。" focus={[.42,.45]}/>
     <p className="bs-small">圖中資料僅供辨認欄位。代碼請向開戶銀行確認，收款頻率以實際後台為準。</p>
    </div>
   </div>
  </section>
  <section id="english">
   <h2><span>03</span>英文戶名和地址怎麼填？</h2>
   <p><b>英文戶名以銀行留存的拼法為準。</b>下方示範如何整理翻譯結果。若與銀行資料不同，先向銀行確認，別直接改寫。</p>
   <div className="bs-examples">
    <div id="name">
     <h3><Languages aria-hidden="true"/>個人英文姓名</h3>
     <p>需要查拼音時，可用外交部領事事務局的工具，分開輸入姓和名，參考「威妥瑪（WG）」欄。</p>
     <div className="bs-sample"><span>王小明</span><samp>WANG, HSIAO-MING</samp><strong>WANG HSIAO MING</strong></div>
     <p>將標點改為空格，姓、名各音節間留一格。行號或公司戶請查銀行登記的英文全名，勿用負責人姓名代替。</p>
     <a href={nameTool} target="_blank" rel="noopener noreferrer">查詢姓名拼音 <ArrowUpRight size={17} aria-hidden="true"/></a>
    </div>
    <div id="address">
     <h3><MapPin aria-hidden="true"/>帳戶持有人英文地址</h3>
     <p>用中華郵政的中文地址英譯，依序選縣市、鄉鎮市區和路名，再填門牌、樓層等資料。</p>
     <div className="bs-sample"><span>門牌為 15 之 1 號</span><samp>No. 15-1, Zhongshan Rd.</samp><strong>No 15-1 Zhongshan Rd</strong></div>
     <p>將逗號、句點等標點改為空格。門牌的短橫要保留，<b>15 之 1 號寫成 No 15-1</b>。請接著填完其餘地址。</p>
     <a href={addressTool} target="_blank" rel="noopener noreferrer">查詢英文地址 <ArrowUpRight size={17} aria-hidden="true"/></a>
    </div>
   </div>
  </section>
  <section id="review">
   <h2><span>04</span>按下「新增」前，再核對一次</h2>
   <div className="bs-pair">
    <div>
     <ul>{['門市選對，帳戶符合簽約身分。','中英文戶名、證號和帳戶類型相符。','銀行、分行及代碼正確，帳號沒有少一位。','存摺或網銀帳戶證明與後台資料一致。'].map(t=><li key={t}><Check aria-hidden="true" size={20}/>{t}</li>)}</ul>
     <p><b>首次新增後，要修改就得另外申請。</b>有疑問時，可以先告訴原申辦專員你的登記類型和不確定的欄位，不用傳完整帳號或證件照片。</p>
     <LineLink intent="documents">聯繫申辦專員</LineLink>
    </div>
    <div><TutorialImage file="aml/examples/account.png" caption="查看存摺與網銀證明" alt="紙本存摺封面和網路銀行帳戶資料示意，請確認銀行名稱及完整戶名清楚可辨。" focus={[.72,.51]}/>
     <p className="bs-small">紙本存摺封面要拍到四角。網銀畫面須看得到銀行名稱及戶名，請勿用交易明細代替。</p>
    </div>
   </div>
   <p className="bs-tip"><b>確認無誤後，按「新增」。</b>接著核對<a href={url('aml','invoice')}>發票設定</a>，再依後台提示<a href={url('aml','upload')}>上傳驗證文件</a>。只上傳存摺照片不會修改已登記的帳戶。</p>
   <p className="bs-small">參考 Uber Eats 台灣「提交上線資料」、「商家夥伴銀行收款帳戶常見問題」及「商家洗錢防制驗證說明」。畫面取自官方教學。英文標點整理為填寫建議，請依銀行資料及後台提示操作。</p>
  </section>
 </article>
}
