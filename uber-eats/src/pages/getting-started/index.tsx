import {LineLink} from '../../shared/contact';
import {Preparation} from '../../shared/restaurant-guide';
import {Intro} from '../../shared/intro';
import type {ActionProps} from '../../shared/types';
import {pages,url} from '../../site';

import {MessageCircle,Files,FilePenLine,Store} from 'lucide-react';
const flow=[
 {icon:MessageCircle,title:'先說明店況',body:'傳店名、地區和餐點類型。專員會確認申請方式，說明費率、月費及優惠期限。'},
 {icon:Files,title:'專員整理資料',body:'把現有菜單拍照傳給專員，套餐和加購也可以一起說。確認方案後依指引提供資料，由專員協助建檔。'},
 {icon:FilePenLine,title:'你親簽電子合約',body:'核對店名、費用和合約內容，確認後親自簽署。專員接著協助送審、追蹤進度。'},
 {icon:Store,title:'核對菜單，開始接單',body:'專員協助設定售價、接單時段，安排平板和拍攝。審核通過並完成開通後，就能開始接單。'}
];
export default function Join(actions:ActionProps){
 return <>
  <Intro actions={actions} title="想加入 Uber Eats？專員陪你辦到上線" lead="先傳店名和營業地區，沒有統編也可以先問。資料整理、送件和菜單建檔都能請專員協助，電子合約由你親自簽署。" cover={pages.join.cover} alt="餐飲店老闆核對接單平板" intent="signup" cta="加 LINE 找新店申辦專員">
   <a href="#fees" className="text-link">先看合作費用</a>
   <a href={url('signupContact')} className="text-link">申辦專員與電話</a>
   <a href="#process" className="text-link">看申請流程</a>
   <a href={url('applicationTime')} className="text-link">已送件，怎麼問進度？</a>
  </Intro>
  <section id="process" className="wrap handoff">
   <h2>從第一則訊息到開始接單</h2>
   <ol>{flow.map(({icon:Icon,title,body},i)=><li key={title}>
    <span><Icon size={28} aria-hidden="true"/></span>
    <h3>{i+1}. {title}</h3><p>{body}</p>
   </li>)}</ol>
   <p>申請文件可請專員協助設定及上傳，或依照<a href={url('aml','upload')}>教學自行上傳</a>。如需本人驗證，請依通知親自完成。</p>
  </section>
  <section id="prepare" className="help-first">
   <div className="wrap"><div><h2>還沒整理好菜單？</h2><p>菜單還能再調整，不用等資料備齊。傳一句「我在桃園開早餐店，想加入 Uber Eats」，專員會告訴你接下來要準備什麼。</p></div>
   <LineLink intent="signup">加 LINE 交給專員協助</LineLink></div>
  </section>
  <section className="wrap fee-guide" id="fees" aria-labelledby="fee-title">
   <div className="fee-lead">
    <h2 id="fee-title">免上架費，還要付哪些費用？</h2>
    <p>諮詢、菜單建檔和上架都免費。簽約前，請專員算給你看。</p>
    <LineLink intent="signup">用 LINE 詢問合作方案</LineLink>
   </div>
   <div>
    <dl>
     <div><dt>每筆訂單｜平台服務費</dt><dd>外送和外帶自取的費率可能不同。可以直接問「這份便當賣 120 元，兩種訂單各扣多少？」</dd></div>
     <div><dt>每月固定支出｜系統維護費</dt><dd>有月費嗎？免月費到哪一天，之後每月收多少？</dd></div>
     <div><dt>優惠到期後｜費率與條件</dt><dd>優惠結束後費率多少？合作多久、如何終止？實際收費與條件以合約為準。</dd></div>
    </dl>
    <details><summary>外送菜單可以另外定價嗎？</summary><p>可以依合作條件調整平台售價。先把食材、包材與平台服務費算進去，再決定每道菜的價格。總部統一管理或串接 POS 的門市，請先確認誰能修改。</p><a className="text-link" href={url('menu')}>看調價和套餐範例</a></details>
   </div>
  </section>
  <section className="wrap join-decisions" aria-labelledby="before-sign">
   <h2 id="before-sign">申請前，先看你的店況</h2>
   <div>
    <article><h3>還沒開幕或沒有統編</h3><p>先說明營業地區、餐點類型和預計開幕日。沒有統編，可請專員確認是否適用個人名義申辦。</p><a className="text-link" href={url('signupContact','first-contact')}>看第一次聯絡範例</a></article>
    <article><h3>已有門市，想再開分店</h3><p>新店點須另辦接單帳號並簽約。可請專員複製原店菜單，預留至少一週辦理。</p><a className="text-link" href={url('newBranch')}>看分店申請與開幕時程</a></article>
    <article><h3>有菜單，還沒有餐點照</h3><p>可先選出五道招牌餐點，和專員討論免費拍攝餐點照及一張店家封面照，也能自備照片。</p><a className="text-link" href={url('photos')}>看拍攝準備與範例</a></article>
    <article><h3>店裡沒有接單設備</h3><p>申辦時可提出免費借用平板的需求，先確認借用及歸還方式。收到設備後，再連上 Wi-Fi 並登入。</p><a className="text-link" href={url('frontdesk')}>看平板登入與開通教學</a></article>
   </div>
  </section>
  <div className="wrap optional-join">
   <details><summary>開分店或介紹朋友，怎麼聯絡？</summary><p>新增分店時，先告訴專員新店地址、開幕時間和菜單差異。請朋友申請前先透過 LINE 告知推薦店名。<a className="text-link" href={url('signupContact','refer')}>看 1,000 元推薦獎金條件</a>。</p><a className="text-link" href={url('home','feedback')}>查看店家回饋</a></details>
   <details><summary>想先準備？依店況看範例、複製 LINE 訊息</summary><Preparation/></details>
   <details><summary>已簽約，收到文件上傳通知？</summary>
    <p>不確定要交哪份？<LineLink inline intent="documents">請專員幫忙確認</LineLink>，也可以依通知查看教學。</p>
    <a className="text-link" href={url('aml','checklist')}>核對文件</a>　<a className="text-link" href={url('aml','upload')}>上傳步驟</a>
   </details>
  </div>
  <div className="join-status"><div className="wrap">
   <div><strong>已經送件？不用重填。</strong><p>本站無法即時查件。請備妥店名、地區和送件日期，向原申辦窗口確認。</p></div>
   <div><a className="text-link" href={url('applicationTime','stages')}>看詢問範本</a></div>
  </div></div>
 </>
}
