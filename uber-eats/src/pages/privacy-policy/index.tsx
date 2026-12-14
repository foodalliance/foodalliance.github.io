import {ShieldCheck} from 'lucide-react';
import {CONTACT_PHONE, LINE_URL, OPERATOR, pages, url} from '../../site';

const sections=[
  {
    id:'scope',label:'適用範圍',title:'適用範圍',
    body:<>
      <p>本政策適用於您瀏覽本站、填寫回電預約欄位、使用文件工具，或透過 LINE、電話及電子郵件與本企業社聯繫時，本企業社對您個人資料的蒐集、處理及利用。</p>
      <p>您無須註冊帳號或提供聯絡資料，即可閱讀商家教學及使用本站工具。您在外部網站或應用程式內提供的資料，另適用該服務的隱私權政策。</p>
    </>
  },
  {
    id:'inquiries',label:'個人資料的使用',title:'個人資料的蒐集、處理及利用方式',
    body:<>
      <h3>您主動提供的資料</h3>
      <p>依您提出的諮詢或申辦需求，我們可能取得您的姓名或稱呼、手機號碼、電子郵件地址、LINE 顯示名稱、方便聯絡的時段、店家名稱、營業地區或地址、詢問內容及您提供的菜單、餐點照片等資料。</p>
      <p>回電預約及諮詢訊息在您的瀏覽器中產生。填寫或複製草稿時，本站不會將內容傳送至伺服器。您在 LINE 貼上並傳送後，專員才會收到訊息。</p>
      <h3 id="browsing">網站瀏覽紀錄</h3>
      <p>本站透過 GitHub Pages 提供網頁服務。為維護資訊安全，GitHub 會記錄並保存訪客的 IP 位址，無論您是否登入 GitHub。</p>
      <h3>使用目的、對象及方式</h3>
      <p>本企業社負責商家諮詢與申辦的專員會在服務所需範圍內，以電話、LINE、電子郵件或電子文件回覆問題、安排回電、核對資料、協助準備上架及追蹤申辦進度。涉及第三方的情形請參閱<a href="#sharing">第五節</a>。</p>
      <h3 id="handling">利用地區及保存期間</h3>
      <p>本企業社主要在台灣提供服務。依您使用的功能，GitHub、LINE 或 Uber Eats 可能在台灣及境外的服務或伺服器所在地處理相關資料。</p>
      <p>我們在處理諮詢、申辦及後續服務所需期間內保留資料。蒐集目的消失或期限屆滿時，我們會依法刪除或停止處理、利用。依法須留存的資料，依規定期限保存。</p>
      <h3>是否提供資料，由您決定</h3>
      <p>您可自行選擇提供哪些資料。未提供聯絡電話，專員無法安排回電。若缺少必要的店家或申辦資料，可能無法確認方案、協助送件或查詢進度。</p>
      <h3 id="rights">您可以行使的權利</h3>
      <p>依《個人資料保護法》，您可查詢或請求閱覽個人資料、請求提供複製本、補充或更正資料，亦可請求停止蒐集、處理或利用，以及刪除個人資料。</p>
      <p id="contact">如欲行使上述權利，請透過 <a href={LINE_URL} target="_blank" rel="noopener noreferrer">LINE 聯絡專員</a> 或致電 <a href={'tel:'+CONTACT_PHONE}>{CONTACT_PHONE}</a>，告知您的需求與先前聯繫的大致時間。我們會先核對身分，再依法處理並回覆。若您拒絕接收行銷訊息，我們會停止使用您的資料進行行銷。</p>
    </>
  },
  {
    id:'tools',label:'資料之保護',title:'資料之保護',
    body:<>
      <p>本企業社採取必要的安全維護措施，僅限獲授權的人員在辦理業務所需範圍內接觸個人資料。如委託其他業者處理資料，我們會要求受託者負起保密及資料保護責任。</p>
      <p>本站的<a href={url('aml','watermark')}>文件浮水印工具</a>只在您使用的裝置上處理照片。選取圖片、加上浮水印及下載檔案時，工具不會將文件上傳至本站或 Uber Eats。如需送件，請依<a href={url('aml','upload')}>商家後台上傳說明</a>另行辦理。</p>
      <p>初次諮詢無須附上證件或存摺。請勿提供帳號密碼或簡訊驗證碼。如使用共用裝置，使用完畢後請清除文件預覽、剪貼簿與不再需要的下載檔案。</p>
    </>
  },
  {
    id:'external',label:'網站對外連結',title:'網站對外連結',
    body:<p>當您點選本站連結前往 LINE 等外部服務，該服務會依其隱私權政策處理您的資料。請在傳送訊息或提供文件前確認接收對象。我們透過這些管道收到的個人資料，仍依本政策處理。</p>
  },
  {
    id:'sharing',label:'第三方資料分享',title:'與第三人共用個人資料之政策',
    body:<>
      <p>本企業社不會出售、出租或任意交換您的個人資料。當您委託我們協助申請時，專員會依您的授權，將辦理該次申請所需的資料提供給 Uber Eats，以便進行商家審核與上架作業。</p>
      <p>如依法須配合主管機關或司法機關的要求，或為避免危及生命、身體、自由或財產而有依法提供資料的必要，我們僅在法令允許的必要範圍內提供相關資料。</p>
    </>
  },
  {
    id:'cookies',label:'Cookie 之使用',title:'Cookie 之使用',
    body:<p>本站目前未使用 Cookie 儲存您的預約內容，也未安裝第三方廣告追蹤碼。您可在瀏覽器設定中查看、限制或清除 Cookie。若您開啟外部服務，限制 Cookie 可能影響該服務的登入或偏好設定。</p>
  },
  {
    id:'updates',label:'政策修正',title:'隱私權政策之修正',
    body:<p>本企業社會配合服務內容或法令變動修正本政策，並在本頁公布修訂內容與最後更新日期。若對政策或個人資料的使用有疑問，歡迎<a href="#contact">聯絡我們</a>。</p>
  }
];

export default function PrivacyPolicy(){
  return <article className="wrap policy" aria-labelledby="policy-title">
    <header className="policy-heading">
      <h1 id="policy-title">{pages.privacy.label}</h1>
      <span><ShieldCheck aria-hidden="true" size={18}/>最後更新 <time dateTime="2026-12-14">2026 年 12 月 14 日</time></span>
    </header>
    <div className="policy-layout">
      <div className="policy-index" role="navigation" aria-label="隱私權政策目錄">
        {sections.map(({id,label},i)=><a href={'#'+id} key={id}><span aria-hidden="true">0{i+1}</span>{label}</a>)}
        <a className="policy-contact" href="#contact">聯絡我們</a>
      </div>
      <div className="policy-text">
        <p className="policy-intro">本網站由{OPERATOR}營運，提供 Uber Eats 商家申請協助與顧問服務。為保障您的隱私權，以下說明我們如何處理您的個人資料，以及您可以行使的權利。</p>
        {sections.map(({id,title,body},i)=><section id={id} key={id} aria-labelledby={id+'-title'}>
          <h2 id={id+'-title'}><span aria-hidden="true">0{i+1}</span>{title}</h2>
          {body}
        </section>)}
      </div>
    </div>
  </article>
}
