import {useState} from 'react';
import {Mail,Copy} from 'lucide-react';

const email='tw-eats-menu@uber.com';
const subject='菜單修改';
const header='店名：【平台完整店名，含分店】\n電話：【申請時的電話】\nEmail：【申請時的 Email】\n\n您好，我是【餐廳名稱】，請協助修改菜單，內容如下：\n\n';
const sample='「蜂蜜檸檬」新增甜度選項（必選 1 項）\n正常／半糖／無糖\n\n「豬排套餐」新增加購選項（非必選，最多 2 樣）\n紅茶 +10 元／豆干小菜 +10 元／海帶 +20 元\n\n「炸雞排」新增加辣選項（非必選，最多 1 樣）\n加辣 +0 元';
const blank='餐點名稱：\n要修改的內容：\n選項與各項加價：\n是否必選、最多選幾項：\n適用的菜單與時段：';
export function MenuMail({expanded=false}:{expanded?:boolean}){
 const [example,setExample]=useState(expanded);
 const [notice,setNotice]=useState('');
 const body=header+(example?sample:blank)+'\n\n謝謝！';
 const text='主旨：'+subject+'\n'+body;
 const link='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body.replaceAll('\n','\r\n'));
 async function copy(){
  try{await navigator.clipboard.writeText(text);setNotice('已複製主旨與內文，貼上後請換成自己的資料。')}
  catch{setNotice('請長按下方範本，選取文字後複製。')}
 }
 return <div className="mail-template" id="menu-email">
  <b>菜單客服信箱</b><span>{email}</span>
  <p>請填寫 Uber Eats 平台上的完整店名、申請時的電話與 Email，方便客服核對身分，避免改錯分店。</p>
  <div className="mail-switch" role="group" aria-label="菜單信件版本">{[true,false].map(v=><button key={String(v)} type="button" aria-pressed={example===v} onClick={()=>{setExample(v);setNotice('')}}>{v?'完整範例':'空白範本'}</button>)}</div>
  <p>{example?'範例含三道示範餐點，寄出前請換成自家品項。':'填好店家資料後，每道餐點各寫一段。不適用的欄位可刪除。'}</p>
  <div className="mail-actions"><a href={link}><Mail size={18}/>開啟草稿</a><button onClick={copy} type="button"><Copy size={17}/>{example?'複製範例':'複製範本'}</button></div>
  <span role="status">{notice}</span>
  {expanded?<pre>{text}</pre>:<details><summary>查看信件內容</summary><pre>{text}</pre></details>}
 </div>
}
