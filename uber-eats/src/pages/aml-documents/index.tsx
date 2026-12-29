import {SetupSteps} from '../../shared/setup-guide';
import {type ReactNode} from 'react';
import {
 ArrowRight, Check, ChevronDown, CircleAlert, FileCheck2,
 FileUp, Lightbulb, ListChecks, Plus, ShieldCheck, Stamp, Users
} from 'lucide-react';
import {support,image,pages,url} from '../../site';
import {LessonGuide, TutorialImage, type Lesson} from '../../shared/tutorial';
import {LineLink} from '../../shared/contact';
import {StoreChecklist} from './checklist';
import {Watermark} from './watermark';

const examples='aml/examples/';
const manager='aml/manager/';
const shortcuts=[
 {id:'checklist',label:'文件清單',icon:ListChecks},
 {id:'watermark',label:'加浮水印',icon:Stamp},
 {id:'upload',label:'上傳步驟',icon:FileUp},
 {id:'review',label:'補件說明',icon:FileCheck2}
];

function Notice({title,children,attention=false}:{title:string;children:ReactNode;attention?:boolean}){
 const Icon=attention?CircleAlert:Lightbulb;
 return <aside className={'lesson-note'+(attention?' aml-alert':'')}><Icon size={21} aria-hidden="true"/>
  <p><b>{title}</b>{children}</p>
 </aside>
}

const forms=[
 {
  file:'tax.jpg',name:'營業稅稅籍登記證明',hint:'僅有稅籍時，先向專員確認',
  detail:'核對營業人名稱、統一編號、負責人和營業地址。若查得到商業或公司登記，請準備對應的登記文件。',pos:[.36,.26] as [number,number]
 },
 {
  file:'business.jpg',name:'商業登記抄本',hint:'獨資、合夥商號',
  detail:'找標題旁的「現況資料」，確認為最新核准版本。核對商業名稱、負責人、組織與出資額，合夥另看合夥人明細。',pos:[.43,.25] as [number,number]
 },
 {
  file:'company.jpg',name:'公司設立／變更登記表',hint:'公司簽約，範例只展示第一頁',
  detail:'以最新登記為準。已辦過變更就準備最新變更登記表。若公司剛成立，先確認設立登記表是否適用。依頁碼備齊全份，包含代表人及持股資料。',pos:[.56,.22] as [number,number]
 },
 {
  file:'branch.jpg',name:'分公司設立／變更登記表',hint:'有正式登記的分公司',
  detail:'核對總公司和分公司的名稱、統編與經理人。建議一併備妥總公司完整登記表，請窗口確認這次的簽約及上傳方式。',pos:[.48,.24] as [number,number]
 }
];

const lessons:Lesson[]=[
 {id:'checklist',short:'我的文件清單',heading:'我的店要準備哪些文件？',body:<>
  <p>選擇簽約時的登記型態，查看或複製清單。實際文件依後台與審核通知為準。</p>
  <StoreChecklist/>
  <noscript><p>請依實際型態準備負責人證明與收款證明。獨資、合夥另備商業登記抄本，公司請備完整登記表。合夥和公司請再核對持股文件。下方各節有詳細說明。勾選與浮水印功能需要啟用 JavaScript。</p></noscript>
  <details className="aml-aside">
   <summary>為什麼申請外送平台需要這些資料？<Plus/></summary>
   <p>Uber Eats 在台灣涉及第三方支付，依《洗錢防制法》及相關規定，須核對簽約者身分，並依組織型態確認實質受益人。平台會參照後台發票資訊、商家型態與個案審查結果要求文件。上傳後要等審核通過，才能進入後續開通流程。</p>
   <p>這份清單用於事前準備。合作社、非營利組織、公開發行公司等特殊情況，請依商家後台顯示及審核通知確認。</p>
  </details>
 </>},
 {id:'lookup',short:'查統編與型態',heading:'有統編，怎麼分辨登記型態？',body:<>
  <div className="lesson-split">
   <div>
    <h3>先查稅籍，再查商工登記</h3>
    <p>在財政部稅務入口網搜尋「稅籍登記資料公示查詢」，選「依營業人統一編號查詢」，輸入 8 碼統編及驗證碼，核對營業人名稱、地址與營業狀態。</p>
    <p>接著在經濟部「商工登記公示資料查詢服務」用相同統編搜尋。看結果標示為商業、公司或分公司，再對照手邊的登記文件。</p>
   </div>
   <div className="aml-shots">
    <TutorialImage file={examples+'etax.png'} focus={[.50,.54]} caption="財政部稅籍資料查詢" alt="依營業人統一編號查詢，選擇統一編號欄，輸入八碼及圖形驗證碼。"/>
    <TutorialImage file={examples+'findbiz.png'} focus={[.39,.395]} caption="經濟部商工登記查詢" alt="商工登記公示資料查詢服務，使用上方搜尋欄查統編，再看結果的登記種類。"/>
   </div>
  </div>
  <dl className="aml-pairs">
   <div><dt>查到「商業」</dt><dd>看登記資料中的「組織」是獨資或合夥。兩者能用的銀行帳戶不同。</dd></div>
   <div><dt>查到「公司」</dt><dd>依公司名義核對代表人、收款戶名與股東資料。店長或加盟主未必是簽約代表人。</dd></div>
   <div><dt>查到「分公司」</dt><dd>確認要以哪個統編簽約。有多家門市，請分別確認總公司、分公司或加盟店的資料。</dd></div>
   <div><dt>只查得到稅籍</dt><dd>先核對統編是否輸入正確，登記是否剛變更。請專員確認是否適用稅籍證明，不要直接選無統編。</dd></div>
  </dl>
  <div className="setup-skip"><a href="#checklist">回到文件清單 ↑</a><a href="#registration">看登記文件範例 ↓</a></div>
  <Notice title="查詢截圖用來核對資料。">正式送件請按指定欄位準備<a href="#registration">登記證明、抄本或登記表</a>。若查詢結果與簽約資料不同，先確認正確的簽約主體再送件。</Notice>
 </>},
 {id:'invoice',short:'發票資訊設定',heading:'先核對商家與發票資訊',body:<>
  <p>確認選對門市、商家登記名稱和統編。<b>有統編但免用統一發票，仍要填 8 碼統編。</b>不確定怎麼勾選，請看<a href={url('invoiceSetup')}>發票資訊對照表與獨資範例</a>。</p>
  <details className="aml-aside setup-more"><summary>查看後台發票欄位與操作圖解<Plus/></summary>
  <div className="lesson-split">
   <ol className="how-to">
    <li><strong>登入管理後台並選對分店</strong><p>用簽約或受邀管理的電子信箱，從歡迎信<a href={url('backend','login')}>登入 Uber Eats Manager</a>。不要用平板接單帳號。多店管理者請先核對店名和地址。</p></li>
    <li><strong>點「付款」→「發票設定」</strong><p>首次登入也可能看到「更新收據資訊」待辦。已由專員協助設定的店家，先檢查現有內容，不用重填。</p></li>
    <li><strong>照登記資料填寫</strong><p>核對公司或商業名稱、地址、郵遞區號和可收信的聯絡信箱。郵遞區號請填 <b>3+2 碼，共 5 碼</b>，不用輸入加號。</p></li>
   </ol>
   <TutorialImage file={manager+'invoice.png'} focus={[.18,.70]} caption="付款選單中的發票設定" alt="Uber Eats Manager 左側點付款，選發票設定，右側填商家名稱、地址及電子郵件。"/>
  </div>
  <div className="lesson-split">
   <div>
    <h3>有統編，卻免用統一發票？</h3>
    <p>仍要核對 8 碼統編。若實際核定免用統一發票，依畫面勾選對應選項。有開立統一發票的店家請保留正確統編，勿勾免用。</p>
    <p>沒有使用統編的店家，先確認符合畫面上的未登記聲明。閱讀聲明、確認資料正確後再勾選並按「送出」。</p>
   </div>
   <TutorialImage file={manager+'invoice-fields.png'} focus={[.68,.32]} caption="統編、免用發票與送出位置" alt="發票設定表單有統一編號和免用統一發票的選項，請按實際核定狀態填寫。"/>
  </div>
  <Notice attention title="免用統一發票和沒有統編是兩件事。">這裡填的是平台開立服務費發票所需資訊。請按實際稅籍與核定狀態填寫，別只看營業額自行判斷。拿不準時先問記帳人員或國稅局，再請承辦專員協助對照後台。</Notice>
  </details>
 </>},
 {id:'bank',short:'銀行與存摺',heading:'收款帳戶該用誰的名字？',body:<>
  <p>存摺上的<b>完整戶名和帳號</b>要和後台一致。第一次新增帳戶，請看<a href={url('bankSetup')}>收款銀行設定與英文填寫範例</a>。</p>
  <details className="aml-aside setup-more"><summary>查看適用帳戶與後台操作圖解<Plus/></summary>
  <dl className="aml-pairs aml-accounts">
   <div><dt>未使用統編</dt><dd>簽約負責人本人的個人帳戶。</dd></div>
   <div><dt>獨資</dt><dd>商號帳戶，或登記負責人本人的個人帳戶。</dd></div>
   <div><dt>合夥</dt><dd>合夥商號名下的帳戶。請勿填其中一名合夥人的個人戶。</dd></div>
   <div><dt>公司或組織</dt><dd>與簽約公司、合作社或組織相符的帳戶。分公司先確認總分公司收款安排。</dd></div>
  </dl>
  <div className="lesson-split">
   <ol className="how-to">
    <li><strong>選「付款」→「銀行」→「新增」</strong><p>新店也可能從「設定付款資訊」進入。若要求再次驗證，請本人在管理後台完成。</p></li>
    <li><strong>依銀行資料逐欄填寫</strong><p>核對帳戶類型、戶名、銀行與分行、帳號及對應身分證號或統編。戶名請照銀行留存的全名填，包含並列的商號與負責人名稱。保留帳號開頭的 0。</p></li>
    <li><strong>送出前再比一次</strong><p>英文戶名、分行代碼不確定就向銀行確認。請填收款帳號，別誤用金融卡卡號。核對無誤後按「新增」。</p></li>
   </ol>
   <div className="aml-shots">
    <TutorialImage file={manager+'bank.png'} focus={[.18,.69]} caption="銀行分頁與新增按鈕" alt="在左側「付款」下找到「銀行」，點銀行帳戶詳細資訊下方的新增。"/>
    <TutorialImage file={manager+'bank-fields.png'} focus={[.225,.48]} caption="銀行帳戶欄位範例" alt="依帳戶證明核對中英文戶名、銀行和分行、帳號與帳戶類型，勿照抄示意內容。"/>
   </div>
  </div>
  </details>
  <h3>存摺或網銀證明怎麼拍？</h3>
  <p>準備存摺封面正本照片或清楚掃描檔。使用網銀時，選可同時看到銀行名稱與完整戶名的帳戶證明頁，確認帳號與後台相符。若資訊被隱藏，請向銀行索取合適證明，避免傳入餘額或交易明細。</p>
  <TutorialImage file={examples+'account.png'} caption="紙本存摺和網路銀行範例" focus={[.72,.51]} alt="官方樣本對照紙本存摺與網路銀行畫面，請核對銀行、帳戶名稱及收款資料。"/>
  <Notice attention title="帳戶資料已送出，才發現填錯？">只換存摺照片不會改掉已登記的收款資料。請先看<a href={url('bankChange')}>收款帳戶更正方式</a>，再核對新資料和文件。</Notice>
 </>},
 {id:'identity',short:'身分證件',heading:'身分證、護照要拍哪一面？',body:<>
  <dl className="aml-pairs">
   <div><dt>本國籍</dt><dd>準備有效身分證正面。若該欄或個案補件通知明確要求背面，再按指示補上。</dd></div>
   <div><dt>非本國籍</dt><dd>依官方一般說明，可選護照個人資料頁，或中華民國居留證正反面。核對姓名拼法和效期。</dd></div>
   <div><dt>多位受益人</dt><dd>按各人身分準備對應證件，核對證件姓名與股東或合夥人資料，分別上傳至對應欄位。</dd></div>
  </dl>
  <TutorialImage file={examples+'identity.png'} focus={[.26,.48]} caption="官方證件樣本，僅供辨識文件種類" alt="左側是本國身分證正面樣本，右側是居留證正面樣本。選居留證時另需背面。"/>
  <p><b>拍攝時把文件平放</b>，鏡頭與紙面平行，保留四角和少量邊界。關掉閃光燈，避開護貝反光、手指與陰影。縮放檢查姓名、證號、照片及日期是否清楚。</p>
  <Notice title="想註明證件用途？">可以在空白處加註「僅供申請加入UberEats商家」或「僅供 Uber Eats 驗證使用」。請勿遮住照片、文字、印章或條碼。<a href="#watermark">在本機加浮水印</a></Notice>
 </>},
 {id:'registration',short:'登記文件範例',heading:'四種登記文件，怎麼看？',body:<>
  <p>先看文件標題，再對照統編、名稱、負責人和核准日期。點圖能看原始範例。<b>圖中遮蔽是為了保護範例資料</b>，實際送審請保留應核對的完整欄位。</p>
  <div className="aml-forms">
   {forms.map(doc=><article key={doc.file}>
    <TutorialImage file={examples+doc.file} caption={doc.name} focus={doc.pos} alt={doc.name+'的已遮蔽範例。'+doc.detail}/>
    <div><h3>{doc.hint}</h3><p>{doc.detail}</p></div>
   </article>)}
  </div>
  <Notice title="手上只有核准函、查詢截圖或統編章？">先向記帳人員確認是否有最新完整文件。缺商業或公司登記資料，可向原登記機關詢問抄本或影本申請方式。稅籍證明可向所轄國稅局詢問。</Notice>
 </>},
 {id:'ownership',short:'股東與實質受益人',heading:'股東名冊和 25% 怎麼判斷？',body:<>
  <p>合夥或公司先列出出資人，再確認最後持有或控制商家的自然人。未使用統編的個人、一般獨資商號，依平台一般說明無須另補實質受益人文件。</p>
  <ol className="how-to">
   <li><strong>看登記資料能不能說明持股結構</strong><p>若公司登記表已能完整呈現持股結構，平台說明可免另附股東名冊。資料不足時，補股東名冊、出資證明或股權架構表，列出股東姓名或名稱及持股數、出資額或比例，並蓋公司章。</p></li>
   <li><strong>法人股東要繼續往上找</strong><p>股東若是另一家公司，繼續整理上層的持股資料，直到能辨識最終自然人。不同路徑若指向同一人，要把他直接及間接持有的部分合計。</p></li>
   <li><strong>達 25% 的自然人逐一準備證件</strong><p>依 Uber Eats 台灣商家說明，剛好 25% 也包含在內。多位達門檻者各用對應欄位上傳。董監事證明一般列為非必填，若另有指定或兼具其他身分，仍須按該欄要求辦理。</p></li>
  </ol>
  <figure className="aml-math">
   <figcaption><Users size={21}/>同一人直接及間接持股的例子</figcaption>
   <dl>
    <div><dt>小林自己持有餐廳公司</dt><dd>10%</dd></div>
    <div><dt>小林持有甲公司 50%，甲公司持有餐廳公司 30%</dt><dd>50% × 30% ＝ 15%</dd></div>
    <div><dt>小林合計持有餐廳公司</dt><dd>10% ＋ 15% ＝ 25%</dd></div>
   </dl>
   <p>這個例子中，小林達到門檻。請同時備妥兩層的持股資料和他的身分證明。</p>
  </figure>
  <h3>查完後沒有任何自然人達 25% 呢？</h3>
  <p>先辨識是否有人透過其他方式實際控制商家。確認沒有這樣的人，才進一步辨識高階管理人員。若只是還沒取得上一層資料，要先補齊持股關係。</p>
  <p>依官方說明，適用此情況的公司可向專員或客服取得最新版「實質受益人聲明書」，填妥、蓋公司章，再按以下欄位提交。</p>
  <dl className="aml-pairs aml-routing">
   <div><dt>股東名冊欄</dt><dd>上傳已蓋章的實質受益人聲明書。若另需股東名冊或持股資料，按補件通知一起備妥。</dd></div>
   <div><dt>出資額 ≥ 25% 自然人股東／合夥人身分證明欄</dt><dd>上傳聲明書列示之實質受益人的身分證明。若現有欄位名稱、數量不同，先向窗口確認。</dd></div>
  </dl>
  <Notice title="公開發行公司等特殊組織">平台對公開發行公司等另有例外，請先讓專員確認適用文件。股份有限公司也可能尚未公開發行，不能只看公司名稱判斷。</Notice>
 </>},
 {id:'watermark',short:'照片加浮水印',heading:'在照片空白處加浮水印',body:<>
  <p>想限制文件用途，可在副本的空白處加上簡短註記。先選照片、調整文字位置，再下載副本。<b>浮水印並非必填</b>，請以文件資料能清楚辨識為優先。</p>
  <Watermark/>
  <div className="setup-skip"><a href="#checklist">回到文件清單 ↑</a><a href="#upload">看後台上傳步驟 ↓</a></div>
  <p><a className="text-link" href={url('watermark')}>開啟獨立浮水印工具</a>，方便下次直接使用。切換頁面前請先下載副本。</p>
  <div className="tutorial-help">
   <details><summary>下載後要做什麼？<Plus/></summary>
    <p>打開下載檔，放大核對每頁姓名、照片、證號、帳號、日期及印章。若有遮住，請移動文字後重新下載。整理完成再到<a href="#upload">商家後台上傳</a>。若在 LINE 裡無法存檔，可先用手機的 Chrome 或 Safari 重新開啟本頁。</p>
   </details>
   <details><summary>原本就是 PDF、TIFF 或手機 HEIC 呢？<Plus/></summary>
    <p>已有清楚的 PDF、TIFF，如不需註記可依後台限制直接送件。需要加註時，請使用可信任的本機文件工具。HEIC 可先用裝置內建的匯出功能另存為 JPG。更改副檔名無法轉換格式。</p>
   </details>
   <details><summary>這個工具會保留我的證件嗎？<Plus/></summary>
    <p>工具只在瀏覽器內讀取和處理照片，不會把檔案傳到本站伺服器、Uber Eats 或 LINE。按「全部清除」可以移除本頁的選取與預覽。你下載的檔案仍會留在裝置，使用共用設備時請一併處理下載紀錄與副本。</p>
   </details>
  </div>
  <Notice attention title="浮水印只能標明用途。">它無法防止檔案被轉傳，也不保證一定通過審核。沒有合適空白處時，請保留清楚的原件，先向承辦專員確認。不要用滿版文字蓋住文件。</Notice>
 </>},
 {id:'upload',short:'後台上傳步驟',heading:'到商家後台正式上傳',body:<>
  <p>先把文件存到自己的裝置。依 Uber Eats 台灣公開教學，文件上傳接受以下格式。若你的欄位有更具體要求，依該欄提示操作。</p>
  <ul className="aml-formats" aria-label="後台接受的檔案規格">
   <li>PDF</li><li>JPG</li><li>TIFF</li><li>每個檔案不超過 5 MB</li>
  </ul>
  <div className="lesson-split">
   <div><h3>第一步　選「文件」</h3>
    <p>從簽約歡迎信或平常使用的<a href={url('backend','sign-in')}>商家管理後台</a>登入。確認分店，在左側選單點「文件」。如果看不到，請檢查登入的帳號、分店和使用者權限。</p>
   </div>
   <TutorialImage file={manager+'documents-1.png'} focus={[.11,.86]} caption="左側選單的文件入口" alt="Uber Eats Manager 左側選單下方有文件入口，右側顯示待補文件。"/>
  </div>
  <div className="lesson-split">
   <div><h3>第二步　找對欄位按「新增」</h3>
    <p>逐列讀取文件名稱和必填提示，按該列右側的「新增」。負責人證件、存摺、登記文件和股東證件請分開。若清單和你的型態不符，先核對<a href="#invoice">發票資訊與統編</a>。</p>
   </div>
   <TutorialImage file={manager+'documents-2.png'} focus={[.66,.54]} caption="各個文件欄位的新增按鈕" alt="每個文件欄位各有新增按鈕。畫面是舊版範例，請以自己分店的最新清單為準。"/>
  </div>
  <div className="lesson-split">
   <div><h3>第三步　選檔並按「上傳」</h3>
    <p>按「選取檔案」或拖放檔案到視窗。核對檔名、頁數和送件對象，再按「上傳」。回到文件清單，確認該列狀態已有更新，再處理下一項。</p>
    <p>同一份登記表若有多頁而該欄只能選一個檔案，可先依順序<a href="#watermark">將各頁照片合併為 PDF</a>。不同人的證件請各放指定欄位。</p>
   </div>
   <TutorialImage file={manager+'documents-3.png'} focus={[.58,.59]} caption="選取檔案與上傳視窗" alt="視窗列出 PDF、JPG、TIFF 及 5 MB 限制，選擇檔案後按右下角上傳。"/>
  </div>
  <Notice title="你的畫面和教學圖不一樣？">截圖用來辨識按鈕位置，舊版範例的必填字樣不一定適用你的店。清單可能隨簽約資料、型態或審核進度調整，有疑問請先聯繫原承辦專員。</Notice>
 </>},
 {id:'review',short:'送件與補件檢查',heading:'送出後，怎麼知道還缺什麼？',body:<>
  <p className="setup-recheck"><b>先核對門市、文件名稱和補件原因。</b>申辦中的新店或分店，請與原承辦專員確認<a href={url('applicationTime','need-docs')}>補件進度</a>。已上線店家若無法重新上傳，請<a href={url('merchantHelp')}>聯絡商家客服</a>。</p>
  <ul className="check-steps">
   <li><Check/><span><b>逐一看必填欄位。</b>確認選對門市、文件都傳到對應欄位，同一份文件的頁數完整。</span></li>
   <li><Check/><span><b>留意審核狀態與信箱。</b>顯示等待審核時，代表仍在處理。也請查看商家登記信箱及垃圾郵件匣，留意補件通知。</span></li>
   <li><Check/><span><b>需要補件時，</b>到商家後台的「文件」，依提示更正後，在<a href="#upload">原欄位重新上傳</a>。</span></li>
   <li><Check/><span><b>核准後還有上線事項。</b>回到<a href={url('backend','setup')}>後台開通前檢查</a>核對收款、發票、菜單和營業時段。確認可上線後，再看<a href={url('frontdesk','activate')}>平板與電話開通</a>。</span></li>
  </ul>
  <SetupSteps page="aml"/>
  <Notice attention title="已上傳不代表審核通過。">不要為了加快審核重複申請，也不要用不相關的照片填滿欄位。店家所有權或簽約主體有變更時，先請原承辦專員或商家客服確認處理方式。</Notice>
 </>},
 {id:'help',short:'常見問題與協助',heading:'遇到問題，先查這幾項',body:<>
  <div className="tutorial-help">
   <details><summary>可以請專員幫忙嗎？需要提供密碼嗎？<Plus/></summary><p>新店與分店可請承辦專員協助核對及上傳文件。本人或獲授權管理員在管理後台完成驗證。請勿提供登入密碼、簡訊驗證碼、網銀密碼或金融卡密碼。</p></details>
   <details><summary>系統要我交股東名冊，但我是獨資？<Plus/></summary><p>先確認分店，再查簽約統編、<a href="#lookup">登記組織</a>和<a href="#invoice">發票設定</a>。若資料無誤卻仍列為必填，先詢問窗口。請勿自行改選不符實際情況的型態。</p></details>
   <details><summary>同一人既是負責人，又持股 25% 以上？<Plus/></summary><p>這兩欄驗證的角色不同。若系統分別列為必填，就依各欄要求提交該人的證明。若是其他人持股達門檻，請分別核對姓名與<a href="#ownership">股東資料</a>。</p></details>
   <details><summary>網銀畫面只有帳號，沒有戶名怎麼辦？<Plus/></summary><p>找「帳戶資料」、「電子存摺」或「帳戶證明」等功能，確認畫面同時顯示銀行和戶名。若仍找不到，請向銀行詢問，別用轉帳成功畫面代替。</p></details>
   <details><summary>上傳按鈕沒反應，或檔案超過 5 MB？<Plus/></summary><p>先核對檔案是真正的 PDF、JPG 或 TIFF，再看大小。照片可重新匯出 JPG，或將同份文件的各頁另存較小的 PDF。縮檔後要確認細字清楚。若仍失敗，改用外部瀏覽器或電腦重試，記下錯誤訊息。</p></details>
   <details><summary>專員說已經協助處理，我還需要上傳嗎？<Plus/></summary><p>先看後台目前的待辦和文件狀態，請原承辦專員確認剩下哪些項目需要你本人操作。已送出的資料不要重複送件。</p></details>
  </div>
  <div className="aml-contact">
   <h3>申辦中，可以這樣問原承辦專員</h3>
   <blockquote>您好，我是【地區／店名】，這次用【獨資、合夥或公司】申請。後台顯示要補【文件欄位名稱】，想請您先幫我確認需要哪份文件、應該傳到哪一欄。</blockquote>
   <p>提供欄位名稱和問題即可。若需畫面協助，請先遮住個資再截圖。正式文件請依指定管道提交。</p>
   <LineLink intent="documents">新店與分店申辦諮詢</LineLink>
  </div>
  <p>已上線店家收到補件通知，可從管理後台聯繫商家客服。台灣商家客服信箱為 <b className="aml-mail">{support.general}</b>，收款帳戶更正可洽 <b className="aml-mail">{support.payment}</b>。先確認處理管道，需要哪些附件依個案指示辦理。</p>
  <p className="lesson-hint">本頁參考 Uber Eats 台灣商家洗錢防制驗證、實質受益人、發票和銀行帳戶教學，以及《洗錢防制法》第 8 條與第三方支付相關規定。後台畫面與證件樣本取自台灣官方教學，登記文件為本站已遮蔽範例。實際要求依商家後台及審核通知為準。</p>
 </>}
];

export default function AMLDocuments(){
 return <div className="order-guide aml-guide">
  <section className="tutorial-hero">
   <div className="wrap crumb" aria-label="導覽路徑"><a href={url('home')}>申辦總覽（首頁）</a><span aria-hidden="true">／</span><a href={url('join')}>申辦流程</a><span aria-hidden="true">／</span><span>文件驗證</span></div>
   <div className="wrap tutorial-top">
    <div className="tutorial-title">
     <a href={url('join','documents')} className="eyebrow"><ShieldCheck size={20} aria-hidden="true"/>上線前設定・申辦第 08 步</a>
     <h1>洗錢防制文件<br/><span>準備與上傳教學</span></h1>
     <p>新店與分店可請承辦專員協助上傳。已交給專員的文件，先確認進度，避免重複送件。</p>
     <div className="setup-consult">還沒申辦？<LineLink inline intent="documents">加 LINE 詢問申辦專員</LineLink></div>
     <div className="operation-jumps" role="navigation" aria-label="文件教學快速前往">
      {shortcuts.map(item=><a key={item.id} href={'#'+item.id}><item.icon size={20} aria-hidden="true"/>{item.label}<ChevronDown size={17} aria-hidden="true"/></a>)}
     </div>
    </div>
    <div className="aml-visual">
     <img loading="lazy" src={image(pages.aml.cover)} alt="店家核對存摺、登記文件和持股結構資料" width={1600} height={900}/>
     <a href="#watermark"><span><Stamp size={23}/></span><div>照片加上用途浮水印<small>本機處理，原檔不變</small></div><ArrowRight size={20}/></a>
    </div>
   </div>
  </section>
  <LessonGuide lessons={lessons} next="backend"/>
 </div>
}
