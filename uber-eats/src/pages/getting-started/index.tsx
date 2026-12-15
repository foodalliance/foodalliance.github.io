import {LineLink} from '../../shared/contact';
import {Preparation} from '../../shared/restaurant-guide';
import {Intro} from '../../shared/intro';
import type {ActionProps} from '../../shared/types';
import {pages,url} from '../../site';

export default function Join(actions:ActionProps){
 return <>
  <Intro actions={actions} title="加入 Uber Eats，要準備什麼？" lead="先告訴專員店名和營業地區。有紙本菜單就拍照傳過來，還在籌備也可以先聊。" cover={pages.join.cover} alt="餐飲店老闆核對接單平板" intent="signup" cta="用 LINE 開始申辦">
   <a href="#prepare" className="text-link">看我的準備清單</a>
   <a href={url('aml','checklist')} className="text-link">依店家型態查驗證文件</a>
  </Intro>
  <div className="join-status"><div className="wrap">
   <div><strong>已送過申請？不用重新填寫。</strong><p>請告訴專員店名、地區和大約送件時間，方便確認進度。</p></div>
   <div><a className="text-link" href={url('applicationTime')}>查看各階段要確認的事</a><br/><LineLink inline intent="progress">用 LINE 詢問進度</LineLink></div>
  </div></div>
  <Preparation/>
  <section className="wrap topic-list">
   <h2>接下來，專員會協助哪些事？</h2>
   <div>
    <article><h3>先確認合作條件</h3><p>讓專員依地區與店型說明適用方案，確認平台服務費、月費及合約內容。已送件請先查進度，免重複申請。</p><a href={url('faq')} className="text-link">看費用與申請問題</a></article>
    <article><h3>核對資料與菜單</h3><p>店家本人依指引完成簽約和身分驗證。專員協助整理品名、售價、加購選項和營業時段。想借用接單平板或預約免費拍攝，也可以一起告訴專員。</p><a href={url('photos')} className="text-link">看拍攝前要準備什麼</a><br/><a href={url('backend','setup')} className="text-link">看後台上線前檢查清單</a><br/><a href={url('aml','upload')} className="text-link">看洗錢防制文件怎麼上傳</a></article>
    <article><h3>開啟接單前再確認</h3><p>審核通過後，和專員核對招牌菜、售價、營業時段與接單設備。第一次營業前，先熟悉查看訂單和標示售完的位置。</p><a href={url('frontdesk')} className="text-link">收到平板，怎麼登入與開通？</a></article>
   </div>
  </section>
 </>
}
