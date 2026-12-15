import {LineLink} from '../../shared/contact';
import {Preparation} from '../../shared/restaurant-guide';
import {Intro} from '../../shared/intro';
import type {ActionProps} from '../../shared/types';
import {pages,url} from '../../site';

export default function Join(actions:ActionProps){
 return <>
  <Intro actions={actions} title="加入 Uber Eats，要準備什麼？" lead="第一次聯絡，先說店名和營業地區就好。有菜單可以拍照傳給專員，還不用準備證件或銀行資料。" cover={pages.join.cover} alt="餐飲店老闆核對接單平板" intent="signup" cta="用 LINE 開始申辦">
   <a href="#fees" className="text-link">先看合作費用</a>
   <a href="#prepare" className="text-link">看我的準備清單</a>
   <a href={url('aml','checklist')} className="text-link">依店家型態查驗證文件</a>
  </Intro>
  <div className="join-status"><div className="wrap">
   <div><strong>已送過申請？不用重新填寫。</strong><p>請告訴專員店名、地區和大約送件時間，方便確認進度。</p></div>
   <div><a className="text-link" href={url('applicationTime')}>查看各階段要確認的事</a><br/><LineLink inline intent="progress">用 LINE 詢問進度</LineLink></div>
  </div></div>
  <Preparation/>
  <section className="wrap fee-guide" id="fees" aria-labelledby="fee-title">
   <div className="fee-lead">
    <h2 id="fee-title">免上架費，還要付哪些費用？</h2>
    <p>申辦諮詢、菜單建檔和上架都免費。簽約前，請專員用店裡的一道招牌餐點，算算外送和自取各能收到多少錢。</p>
    <LineLink intent="signup">用 LINE 詢問合作方案</LineLink>
   </div>
   <div>
    <dl>
     <div><dt>每筆訂單｜平台服務費</dt><dd>外送和外帶自取的費率可能不同。可以直接問「這份便當賣 120 元，兩種訂單各扣多少？」</dd></div>
     <div><dt>每月固定支出｜系統維護費</dt><dd>先確認有沒有月費。若有免月費優惠，問清楚從哪一天起算、何時結束，以及之後每月收多少。</dd></div>
     <div><dt>優惠到期後｜費率與條件</dt><dd>請專員列出優惠期間和到期後的費率，確認適用門市、合作期限及終止方式。實際收費與條件以合約為準。</dd></div>
    </dl>
    <details><summary>外送菜單可以另外定價嗎？</summary><p>可以依合作條件調整平台售價。先把食材、包材與平台服務費算進去，再決定每道菜的價格。總部統一管理或串接 POS 的門市，請先確認誰能修改。</p><a className="text-link" href={url('menu')}>看菜單價格怎麼調整</a></details>
   </div>
  </section>
  <section className="wrap topic-list">
   <h2>接下來，專員會協助哪些事？</h2>
   <div>
    <article><h3>確認方案再簽約</h3><p>告訴專員想做外送、外帶自取，或兩種都做。確認適用方案後，由店家本人依指引簽約。</p><a href={url('faq')} className="text-link">看費用與申請問題</a></article>
    <article><h3>核對資料與菜單</h3><p>店家本人依指引完成身分驗證。專員協助整理品名、售價、加購選項和營業時段。想借用接單平板或預約免費拍攝，也可以一起告訴專員。</p><a href={url('photos')} className="text-link">看拍攝前要準備什麼</a><br/><a href={url('backend','setup')} className="text-link">看後台上線前檢查清單</a><br/><a href={url('aml','upload')} className="text-link">看洗錢防制文件怎麼上傳</a></article>
    <article><h3>開啟接單前再確認</h3><p>審核通過後，和專員核對招牌菜、售價、營業時段與接單設備。第一次營業前，先熟悉查看訂單和標示售完的位置。</p><a href={url('frontdesk')} className="text-link">收到平板，怎麼登入與開通？</a></article>
   </div>
  </section>
 </>
}
