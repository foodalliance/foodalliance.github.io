import {CircleHelp,Plus} from 'lucide-react';
import {LineLink,event} from './contact';
import {LINE_URL,url} from '../site';
import type {ActionProps} from './types';

const faq=[
 ['免上架費，還有哪些費用？','申辦諮詢、菜單建檔和上架都免費。接單會有平台服務費，是否另有月費、優惠適用多久，會由專員在簽約前逐項說明，實際費用以合約為準。'],
 ['上線後，餐點價格可以自己改嗎？','可以。從商家後台的「價目表」選擇餐點，在「價格及販售方式」更新售價並儲存。若門市由總部統一管理、已串接 POS 或有特定合作條件，請先確認操作權限和更新方式。'],
 ['接單需要自己買平板嗎？','不用特地購買。申辦時可以向專員提出免費借用接單平板的需求，借用與歸還方式由專員向你說明。'],
 ['免費拍攝包含幾張？之後能換照片嗎？','可免費拍攝 5 張餐點照和 1 張店家封面照。也可以直接提供自己的照片。上線後想換照片，從商家後台上傳新圖，審核通過後就會更新。'],
 ['菜單還沒做好，現在能申請嗎？','可以先告訴專員店名、開店地區和預計開幕日期。等餐點品項與價格確定後，再拍張清楚的菜單傳過來。'],
 ['小吃攤、飲料店和連鎖品牌都能問嗎？','可以。單店或攤商先提供營業地點和販售品項。品牌展店請提供門市數量及所在區域，方便專員協助確認適用方案。合作資格由平台審核。'],
 ['只能在離峰時段接外送，可以嗎？','可以依照店裡的人力設定菜單供應時段。臨時忙不過來時，也能從接單平板暫停接受新訂單。'],
 ['第一次聯絡就要傳證件嗎？','先傳店名和地區即可，不需要傳證件或銀行資料。進入正式審核後，再依平台指示提交文件。請勿將帳號密碼或簡訊驗證碼傳給他人。'],
 ['要多久才能上線接單？','實際時間會受文件準備、菜單建檔和平台審核進度影響。若希望配合開幕日期，請先告訴專員，方便一起安排送件和拍攝。'],
 ['已經申請過，還要再填一次嗎？','不用重複填寫。請直接透過 LINE 告訴專員店名、地區和先前送件的時間，先確認進度。'],
 ['已是合作商家，遇到帳款或訂單問題怎麼辦？','請從接單前台的「客服」或後台右下角訊息圖示聯繫商家客服，並備妥相關訂單編號或帳款期間，方便查詢。'],
 ['平板的接單帳號可以拿來改菜單嗎？','改菜單請用簽約或受邀的信箱登入 Uber Eats Manager。平板手冊上的帳號主要用於前台接單。'],
 ['已經登入平板，為什麼還顯示「無法使用」？','請先核對後台的上線資料、收款和發票設定。都已完成且準備營業時，請聯繫商家客服確認是否需要開通。']
];

export function Questions({showForm,onHome=false}:{showForm:ActionProps['showForm'];onHome?:boolean}){
 return (
     <section className="faq wrap" id="faq">
      <div className="faq-intro">
       <span className="eyebrow"><CircleHelp size={21}/>常見問題</span>
       <h2>申辦前，老闆常問的事</h2>
       <p>有其他想問的？直接找專員聊聊。</p>
       <LineLink>用 LINE 提問</LineLink>
       {onHome&&<a className="text-link faq-page-link" href={url('faq')}>查看全部問題</a>}
      </div>
      <div className="questions">
       {(onHome?faq.slice(0,6):faq).map(([question,answer],i)=><details name="faq" key={question} id={'question-'+(i+1)}><summary>{question}<Plus size={23}/></summary>
        <p>{answer}{i===0&&<a href="#apply" onClick={showForm} className="text-link">請專員說明方案</a>}{i===1&&<a href={url('menu')} className="text-link">查看後台畫面</a>}{i===2&&<a href={url('frontdesk')} className="text-link">看平板登入教學</a>}{i===11&&<a href={url('backend')} className="text-link">看後台教學</a>}{i===12&&<a href={url('frontdesk','activate')} className="text-link">看開通電話與步驟</a>}{i===3&&<a href={url('photos')} className="text-link">了解免費拍攝</a>}{i===7&&<a href={url('aml','watermark')} className="text-link">看文件準備和浮水印教學</a>}{i===9&&<a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="text-link" onClick={()=>event('click_line')}>用 LINE 詢問進度</a>}</p>
       </details>)}
      </div>
     </section>

 )
}
