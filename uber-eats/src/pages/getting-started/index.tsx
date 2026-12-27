import {applicationForm} from '../../shared/application-entry';
import {LineLink,PhoneLink} from '../../shared/contact';
import {Preparation} from '../../shared/restaurant-guide';
import {Intro} from '../../shared/intro';
import type {ActionProps} from '../../shared/types';
import {pages,url} from '../../site';

import {ArrowUpRight,ArrowRight,Clock3,Tablet,Store} from 'lucide-react';
import type {ReactNode} from 'react';

function Stage({title,range,children}:{title:string;range:string;children:ReactNode}){
 return <section className="process-stage">
  <div className="stage-name"><span>{range}</span><h3>{title}</h3></div>
  <div className="stage-steps">{children}</div>
 </section>
}

function Step({id,n,title,children}:{id:string;n:string;title:string;children:ReactNode}){
 return <section id={id} className="join-step" aria-labelledby={id+'-heading'} tabIndex={-1}>
  <h4 id={id+'-heading'}><span>{n}</span>{title}</h4>
  <div className="step-info">{children}</div>
 </section>
}

function Process(){
 return <>
  <section className="wrap join-flow" id="process" aria-labelledby="flow-heading">
   <h2 id="flow-heading">從申請到上線，四階段八步驟</h2>
   <p>這是一般申辦順序。有些資料可以一起準備，實際進度請和專員確認。</p>
   <Stage title="開始申辦" range="第一階段">
    <Step id="consult" n="01" title="諮詢申辦專員">
     <p>告訴專員店名、地區和餐點類型，先問清楚外送和自取費率、月費及優惠期限。</p>
     <div className="step-links"><LineLink inline>用 LINE 詢問</LineLink><PhoneLink signup/></div>
    </Step>
    <Step id="application" n="02" title="提供申請資料">
     <p>選一種方式即可。已經提供過資料，請先向原專員確認，不用重填。</p>
     <div className="apply-options">
      <div>
       <strong id="application-title">資料已備齊</strong>
       <p id="application-note">Google 表單需填寫負責人身分證字號。</p>
       <a className="btn dark" href={applicationForm} target="_blank" rel="noopener noreferrer" aria-describedby="application-note">填寫完整申辦資料<ArrowUpRight aria-hidden="true" size={18}/></a>
      </div>
      <div>
       <strong>想請專員協助</strong>
       <p>先用 LINE 提供店名和地區，向專員確認文件的交付方式。</p>
       <LineLink intent="signup">加 LINE 聯絡專員</LineLink>
      </div>
     </div>
    </Step>
   </Stage>
   <Stage title="確認合作" range="第二階段">
    <Step id="contract" n="03" title="親簽電子合約">
     <p>專員會把電子合約寄到你指定的信箱。核對店家資料、費率與合作條件後，請親自簽署。沒收到信或有疑問，請先聯絡專員。</p>
    </Step>
   </Stage>
   <Stage title="準備上架" range="第三階段">
    <Step id="prepare" n="04" title="提供菜單，請專員協助建檔">
     <p>拍下清楚的菜單，列出品名、價格和供應時段。若有不同尺寸、套餐或加購選項，也請標明價差。</p>
     <details><summary>看一個早餐店的例子</summary><p>原味蛋餅 35 元，加起司多 10 元。升級套餐多 30 元，含中杯紅茶，換大杯再加 5 元。早餐只供應到上午 11 點。</p></details>
     <a className="text-link" href={url('menu')}>查看菜單與售價範例</a>
    </Step>
    <Step id="photo-options" n="05" title="準備餐點照片">
     <p>兩種方式擇一，先跟專員確認適合你家店的方案。</p>
     <ul><li><b>預約拍攝</b>　挑選招牌餐點，和專員約好拍攝時間。</li>
     <li><b>自備照片申請 AI 修圖</b>　提供原始照片和對應品名，請專員確認照片是否適用。</li></ul>
     <a href={url('photos')} className="text-link">看拍攝準備和自備照片範例</a>
    </Step>
   </Stage>
   <Stage title="完成上線設定" range="第四階段">
    <Step id="payment-setup" n="06" title="設定收款銀行">
     <p>對照存摺確認戶名、銀行、分行和帳號。若不確定該用哪個帳戶，送出前先請專員協助核對。</p>
     <a className="text-link" href={url('aml','bank')}>核對戶名與收款帳戶</a>
    </Step>
    <Step id="invoice-setup" n="07" title="設定發票資訊">
     <p>依店家的登記情況核對營業人名稱與統編。遇到不確定的欄位，可以請專員一起對照後台畫面。</p>
     <a className="text-link" href={url('aml','invoice')}>查看發票設定與常見錯誤</a>
    </Step>
    <Step id="documents" n="08" title="上傳洗錢防制文件">
     <p>依店家類型準備文件，確認相片清楚、資料一致。可請專員協助上傳，若收到本人驗證通知，請親自完成。</p>
     <div className="step-links"><a className="text-link" href={url('aml','checklist')}>查看文件清單</a><a className="text-link" href={url('aml','upload')}>看上傳步驟</a></div>
    </Step>
   </Stage>
  </section>
  <section className="join-next" id="next" aria-labelledby="next-title">
   <div className="wrap"><h2 id="next-title">資料交齊了，接下來呢？</h2>
    <div className="next-routes">
     <a href={url('applicationTime','stages')}><Clock3 aria-hidden="true"/><strong>還在等審核？</strong><span>查詢進度與補件方式<ArrowRight aria-hidden="true"/></span></a>
     <a href={url('frontdesk')}><Tablet aria-hidden="true"/><strong>已經收到平板？</strong><span>登入、開通與第一筆訂單<ArrowRight aria-hidden="true"/></span></a>
     <a href={url('operations')}><Store aria-hidden="true"/><strong>已經開始營業？</strong><span>設定營業時間、店休與售完<ArrowRight aria-hidden="true"/></span></a>
    </div>
   </div>
  </section>
 </>
}

export default function Join(actions:ActionProps){
 return <>
  <Intro actions={actions} title="想加入 Uber Eats？專員陪你辦到上線" lead="先問清楚合作費用，再決定怎麼申請。已有專員在協助？可以直接查看目前的步驟。" cover={pages.join.cover} alt="餐飲店老闆核對接單平板" intent="signup" cta="加 LINE 找新店申辦專員">
   <a href="#fees" className="text-link">先看合作費用</a>
   <a href="#application" className="text-link">提供申請資料</a>
   <a href="#process" className="text-link">看完整申辦流程</a>
   <a href={url('applicationTime')} className="text-link">已送件，怎麼問進度？</a>
  </Intro>
  <Process/>
  <section className="help-first">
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
    <article><h3>已有門市，想再開分店</h3><p>每家分店都要另辦接單帳號並簽約。建議至少預留一週，先填分店申請表，再用 LINE 聯絡專員。</p><a className="text-link" href={url('newBranch')}>看分店申請與開幕時程</a></article>
    <article><h3>有菜單，還沒有餐點照</h3><p>可先選出五道招牌餐點，和專員討論免費拍攝餐點照及一張店家封面照，也能自備照片。</p><a className="text-link" href={url('photos')}>看拍攝準備與範例</a></article>
    <article><h3>店裡沒有接單設備</h3><p>申辦時可提出免費借用平板的需求，先確認借用及歸還方式。收到設備後，再連上 Wi-Fi 並登入。</p><a className="text-link" href={url('frontdesk')}>看平板登入與開通教學</a></article>
   </div>
  </section>
  <div className="wrap optional-join">
   <details><summary>朋友介紹我申請，要先告訴專員嗎？</summary><p>要。申請前請用 LINE 告訴專員推薦店名和分店名，方便協助登記。符合條件並通過公司審核後，推薦店家可獲得 1,000 元。</p><a className="text-link" href={url('signupContact','refer')}>確認推薦資格與 LINE 訊息範例</a><p><a href={url('referral')} className="text-link">店家推薦獎金怎麼領？看登記流程與審核時間</a></p></details>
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
