import {useState} from 'react';
import {MailOpen,Reply,Paperclip} from 'lucide-react';
import {CopyLetter} from '../../shared/menu-mail';
import {ShortArticle} from '../../shared/short-article';
import {support,articles,image,url} from '../../site';

const verify=`【資料驗證】
Uber Eats 商家完整名稱（含分店）：
負責人姓名：
申請 Uber Eats 使用的電話：
申請 Uber Eats 使用的 Email：

【後台目前的銀行資料（若需核對）】
帳戶中文戶名：
銀行帳號末兩碼：`;
const sample=`您好，我是【餐廳名稱】。今天上午 10 點登入商家後台後，門市清單只看到中山店，找不到原本的信義店。重新登入後仍然一樣。

附件是目前的門市清單截圖，請協助確認這個帳號能否管理信義店，謝謝！`;
const blank=`您好，我是【餐廳名稱】。我在【發生時間】使用【平板或商家後台】時，遇到【問題描述】。

附件是【截圖或檔案內容】，請協助【希望客服處理的事項】，謝謝！`;

export function GeneralEmail(){
 const [example,setExample]=useState(false);
 const post=articles.generalEmail;
 return <ShortArticle page="generalEmail" visual={<figure className="column-photo"><img src={image(post.cover)} width={post.width} height={post.height} alt="店家在櫃檯旁用手機查看郵件"/></figure>} lead={<>
  <p>一般營運問題可寄到 <strong>{support.general}</strong>。說清楚哪家店、遇到什麼問題、希望客服怎麼幫忙。</p>
  <div className="call-tips"><a href="#draft">複製範本</a><a href="#case">沒收到案件編號？</a><a href="#reply">怎麼回信？</a></div>
 </>}>
 <div className="column-body help-body letter-guide">
  <h2 id="draft">① 複製範本，換成你的店家資料</h2>
  <p>把範本貼到信件裡，填上店名、負責人姓名、註冊電話和 Email，方便客服核對身分。依問題不同，客服可能還會請你提供戶名、銀行帳號末兩碼或其他資料。</p>
  <CopyLetter key={String(example)} to={support.general} title={example?'登入商家後台後找不到信義店':'【店名】＋【希望客服處理的問題】'} body={(example?sample:blank)+'\n\n'+verify}>
   <div className="mail-switch" role="group" aria-label="信件版本">{[false,true].map(v=><button key={String(v)} type="button" aria-pressed={example===v} onClick={()=>setExample(v)}>{v?'看填寫範例':'空白範本'}</button>)}</div>
  </CopyLetter>
  <aside className="letter-note"><Paperclip aria-hidden="true"/><div><strong>有附圖，也要打字說明</strong><p>例如「截圖中只看得到中山店，請幫我確認信義店的管理權限。」沒附圖就刪掉附件那句。</p></div></aside>
  <h2 id="case">② 寄出後，先找案件編號</h2>
  <p>依店家實務經驗，通常在寄出後約 30 分鐘內會收到系統回信。時間可能有差異。看到案件編號，先保留這封信，接著等真人客服回覆。</p>
  <figure className="letter-inbox">
   <figcaption>收件匣示意圖・編號為範例</figcaption>
   <div><MailOpen aria-hidden="true"/><div><b>系統通知</b><span>已收到您的來信</span><mark>案件編號 #A12345</mark></div></div>
   <div><Reply aria-hidden="true"/><div><b>真人客服回覆</b><span>請補充登入時的畫面，方便我們確認。</span><strong>↩ 在這封信按「回覆」</strong></div></div>
  </figure>
  <h3>找不到編號？先查這兩個地方</h3>
  <dl><div><dt>寄件備份裡有這封信嗎？</dt><dd>核對收件人是否為 {support.general}，看看有沒有退信。若信還在草稿或寄件匣，先確認是否已送出。</dd></div>
  <div><dt>信箱有沒有把回信擋掉？</dt><dd>在所有郵件搜尋「Uber」，查看垃圾郵件、封鎖名單和篩選規則。確認已寄出仍找不到，可請<a href={url('merchantHelp','chat')}>線上客服</a>協助查詢，提供店名、寄件時間和主旨。</dd></div></dl>
  <h2 id="reply">③ 同一件事，直接回覆原信</h2>
  <p>打開真人客服的來信，按「回覆」，保留原主旨。另寄新信可能會建立第二個案件，客服看不到前面的紀錄，也可能關閉重複案件，請你回到原信處理。</p>
  <aside className="letter-note"><Reply aria-hidden="true"/><div><strong>補寄截圖可以這樣寫</strong><p>您好，已附上今天上午 10 點重新登入後的畫面，信義店仍未出現在清單中。麻煩協助確認，謝謝！</p></div></aside>
  <h3>原案件已關閉，還沒解決怎麼辦？</h3>
  <p>確實需要重寄時，寫上原案件編號、前次回覆、試過的方法和目前狀況。重新附上相關檔案，說明要客服怎麼處理。</p>
  <CopyLetter to={support.general} title="【店名】原案件【編號】已關閉，請協助追蹤【問題】" body={'您好，我是【餐廳名稱】。\n\n我在【日期】反映【問題】，原案件編號為【編號】。客服當時建議【處理方式】，我已試過【做過的操作】，目前仍然【現況】。\n\n附件是【檔案內容】，請協助【希望處理的事項】，謝謝！\n\n'+verify}/>
  <p>如果是整批改價，請用<a href={url('menuBatch')}>菜單客服範本</a>，並寫明「附件是新版菜單，請依照附件更新各餐點價格。」</p>
 </div>
 </ShortArticle>
}
