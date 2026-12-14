import {ShieldCheck} from 'lucide-react';
import {CONTACT_PHONE, LINE_URL, OPERATOR, url} from '../../site';

const sections=[
  {
    id:'inquiries',label:'諮詢與申辦',title:'我們會收到哪些資料？',
    body:<>
      <p>您可以直接閱讀教學或使用工具，不用留下姓名或電話。透過 LINE 或電話諮詢時，我們會依您提供的內容，取得聯絡人稱呼、手機號碼、LINE 顯示名稱、方便接聽的時段、店名、所在地及詢問事項。</p>
      <p>若您委託我們協助申辦，還可能提供門市地址、聯絡信箱、菜單、餐點照片或申辦進度。您可以自行決定提供哪些資料。未提供電話就無法安排回電，缺少必要的店家資料也可能影響申辦進度。</p>
    </>
  },
  {
    id:'tools',label:'草稿與浮水印',title:'哪些資料只在您的裝置上處理？',
    body:<>
      <p><strong>回電預約與諮詢草稿。</strong>填寫欄位、產生或複製訊息時，本站不會把內容送到伺服器。您在 LINE 貼上並傳送後，專員才會收到訊息。</p>
      <p><strong>文件浮水印。</strong><a href={url('aml','watermark')}>浮水印工具</a>在您的瀏覽器內處理照片並產生檔案。選取圖片或下載檔案都不會將文件上傳到本站或 Uber Eats，也不會完成送件。</p>
      <p>若使用共用裝置，請在操作後清除預覽、剪貼簿與不再需要的下載檔。初次諮詢不必附上證件或存摺。需要驗證時，請先確認<a href={url('aml','upload')}>商家後台的上傳位置</a>，切勿提供密碼或簡訊驗證碼。</p>
    </>
  },
  {
    id:'browsing',label:'網站瀏覽紀錄',title:'瀏覽網站時會留下什麼紀錄？',
    body:<>
      <p>本站使用 GitHub Pages 提供網頁服務。為維護資訊安全，GitHub 會記錄並保存訪客的 IP 位址，即使您沒有登入 GitHub 也一樣。</p>
      <p>本站目前未安裝第三方廣告追蹤碼，也未使用 Cookie 儲存您填寫的資料。開啟 LINE 等外部服務後，該服務如何使用 Cookie 或處理資料，依各自的隱私政策辦理。</p>
    </>
  },
  {
    id:'handling',label:'資料使用與保存',title:'誰會使用資料？保存多久？',
    body:<>
      <p><strong>使用目的與方式。</strong>負責諮詢及申辦的專員透過電話或電子訊息回覆問題、安排回電、核對店家資料，並協助您準備上架及追蹤進度。</p>
      <p><strong>資料分享。</strong>您委託我們協助申辦時，專員會依您的授權，在辦理所需的範圍內將必要資料提供給 Uber Eats。依法須提供資料給主管機關或司法機關時，我們依規定辦理。我們不會出售或出租您的個人資料。</p>
      <p><strong>處理地區。</strong>專員主要在台灣提供服務。依您使用的服務，GitHub、LINE 或 Uber Eats 可能在台灣及境外的伺服器所在地處理相關資料。</p>
      <p><strong>保存期間。</strong>我們在處理您的諮詢、申辦及後續服務所需期間內保留資料。目的消失或期限屆滿時，會依法刪除或停止處理、利用。依法須留存的資料，依規定期限保存。</p>
    </>
  },
  {
    id:'rights',label:'個人資料權利',title:'如何查詢、更正或刪除資料？',
    body:<>
      <p>依《個人資料保護法》，您可向我們查詢、請求閱覽個人資料或取得複製本，也可請求補充、更正、停止蒐集、處理或利用，以及刪除個人資料。</p>
      <p>請透過下方聯絡方式告知您的需求與先前聯繫的大致時間。為保護您的資料，我們會先核對身分，再依法處理並回覆。若不希望再收到行銷訊息，也可直接告知我們停止聯繫。</p>
    </>
  },
  {
    id:'contact',label:'聯絡與政策更新',title:'與我們聯絡',
    body:<>
      <p>如有隱私疑問或要行使個人資料權利，請透過 <a href={LINE_URL} target="_blank" rel="noopener noreferrer">LINE 聯絡專員</a>，或致電 <a href={'tel:'+CONTACT_PHONE}>{CONTACT_PHONE}</a>，向{OPERATOR}提出。</p>
      <p>服務內容或法令如有變動，我們會在本頁公布修訂內容，並同步更新頁首日期。</p>
    </>
  }
];

export default function PrivacyPolicy(){
  return <article className="wrap policy" aria-labelledby="policy-title">
    <header className="policy-heading">
      <h1 id="policy-title">隱私政策</h1>
      <span><ShieldCheck aria-hidden="true" size={18}/>最後更新 <time dateTime="2026-12-14">2026 年 12 月 14 日</time></span>
    </header>
    <div className="policy-layout">
      <div className="policy-index" role="navigation" aria-label="隱私政策目錄">
        {sections.map(({id,label},i)=><a href={'#'+id} key={id}><span aria-hidden="true">0{i+1}</span>{label}</a>)}
      </div>
      <div className="policy-text">
        <p className="policy-intro">本站由{OPERATOR}營運，提供 Uber Eats 商家申辦協助與操作教學。本政策說明您瀏覽本站、使用工具，或透過 LINE 及電話與我們聯繫時，我們如何處理您的個人資料。</p>
        {sections.map(({id,title,body},i)=><section id={id} key={id} aria-labelledby={id+'-title'}>
          <h2 id={id+'-title'}><span aria-hidden="true">0{i+1}</span>{title}</h2>
          {body}
        </section>)}
      </div>
    </div>
  </article>
}
