import {articles,image,url} from '../../site';
import {ShortArticle} from '../../shared/short-article';
import {LineLink} from '../../shared/contact';

export default function ApplicationTime(){
 const post=articles.applicationTime;
 return <ShortArticle page="applicationTime" visual={<figure className="column-photo">
  <img src={image(post.cover)} width={post.width} height={post.height} alt="準備開始營業的街邊咖啡店"/>
 </figure>} lead={<>
  <p>「下週五試營運，現在申請來得及嗎？」光看送件日期，還不能確定哪天能接單。菜單是否定案、文件是否需要補件，以及門市能否開通，都會影響上線時間。</p>
  <p>已經送過申請，先查原件進度，不用再填一次。還在籌備的店家，可以先把預計開幕日告訴專員。</p>
  <LineLink intent="progress">用 LINE 詢問申請進度</LineLink>
 </>}>
  <div className="column-body">
   <h2>先找出你手上最後一則通知</h2>
   <dl>
    <div><dt>剛留下聯絡資料</dt><dd>先確認是否已正式送件。若只留了回電資料，請專員核對店名和地區，再問下一步需要哪些資料。可以先拍一張看得清楚品名和價格的菜單。</dd></div>
    <div><dt>已送件，還在等審核</dt><dd>查看申請時使用的信箱和垃圾郵件匣，確認最近一封信是在通知已收到資料，還是請你補交文件。多家分店同時申請時，要核對門市名稱。</dd></div>
    <div><dt>收到補件通知</dt><dd>先看通知提到哪份文件，再對照<a href={url('aml','review')}>文件審核與補件教學</a>。完成後記下補交日期，查詢時可以請專員確認這次補件的進度。</dd></div>
    <div><dt>收到平板，還無法接單</dt><dd>先連上 Wi-Fi 並登入接單前台，核對平板上顯示的店名。若門市仍顯示無法使用，依<a href={url('frontdesk','activate')}>開通教學</a>確認是否需要聯絡商家客服。</dd></div>
   </dl>
   <h2>查進度時，這樣傳訊息</h2>
   <p>「您好，我是【縣市、行政區】的【店名】，約在【日期】送件，最後收到的是【通知內容】。希望【日期】開始接單，想確認目前還缺什麼、下一步由誰處理？」</p>
   <p>不知道確切日期，可以寫「上週三左右」。查進度先提供門市資訊即可，請勿傳送密碼、簡訊驗證碼或完整銀行資料。</p>
   <LineLink intent="progress">聯絡專員查進度</LineLink>
   <h2>還沒送件，開幕前能先做什麼？</h2>
   <p>假設週五試營運只賣午餐，先圈出午餐能穩定供應的品項、價格和接單時間。晚餐還沒決定，可以先跟專員討論午餐菜單，並確認<a href={url('photos')}>餐點拍攝安排</a>。</p>
   <p>第一次申請可先看<a href={url('join','prepare')}>開店準備清單</a>。實際上線日期仍要依審核結果與門市開通狀態確認。</p>
   <LineLink intent="signup">新店申辦，請專員協助</LineLink>
  </div>
 </ShortArticle>
}
