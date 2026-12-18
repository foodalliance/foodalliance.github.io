import {LineLink} from '../../shared/contact';
import {Preparation} from '../../shared/restaurant-guide';
import {Intro} from '../../shared/intro';
import type {ActionProps} from '../../shared/types';
import {pages,url} from '../../site';

import {MessageCircle,Files,FilePenLine,Store} from 'lucide-react';
const flow=[
 {icon:MessageCircle,title:'用 LINE 說說店況',body:'傳店名、地區和餐點類型。專員會確認申請方式，說明費率、月費及優惠期限。'},
 {icon:Files,title:'專員整理資料',body:'把現有菜單拍照傳給專員，套餐和加購也可以一起說。確認方案後依指引提供資料，由專員協助建檔。'},
 {icon:FilePenLine,title:'你親簽電子合約',body:'核對店名、費用和合約內容，確認後親自簽署。專員接著協助送審、追蹤進度。'},
 {icon:Store,title:'核對菜單，開始接單',body:'專員協助設定售價、接單時段，安排平板和拍攝。審核通過並完成開通後，就能開始接單。'}
];
export default function Join(actions:ActionProps){
 return <>
  <Intro actions={actions} title="想加入 Uber Eats？專員陪你辦到上線" lead="先傳店名和營業地區，沒有統編也可以先問。資料整理、送件和菜單建檔都能請專員協助，電子合約由你親自簽署。" cover={pages.join.cover} alt="餐飲店老闆核對接單平板" intent="signup" cta="加 LINE 找新店申辦專員">
   <a href="#fees" className="text-link">先看合作費用</a>
   <a href={url('signupContact')} className="text-link">申辦專員 LINE 與電話</a>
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
  <div className="wrap optional-join">
   <details><summary>想先準備？依店況看範例、複製 LINE 訊息</summary><Preparation/></details>
   <details><summary>已簽約，收到文件上傳通知？</summary>
    <p>不確定要交哪份？<LineLink inline intent="documents">請專員幫忙確認</LineLink>，也可以依通知查看教學。</p>
    <a className="text-link" href={url('aml','checklist')}>核對文件</a>　<a className="text-link" href={url('aml','upload')}>上傳步驟</a>
   </details>
  </div>
  <div className="join-status"><div className="wrap">
   <div><strong>已經送件？不用重填。</strong><p>告訴專員店名、地區和大約送件時間即可。</p></div>
   <div><LineLink inline intent="progress">用 LINE 詢問進度</LineLink><br/><a className="text-link" href={url('applicationTime')}>看各階段的下一步</a></div>
  </div></div>
 </>
}
