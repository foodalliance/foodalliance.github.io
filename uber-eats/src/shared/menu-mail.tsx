import {useState,type ReactNode} from 'react';
import {Copy} from 'lucide-react';

const email='tw-eats-menu@uber.com';
const subject='菜單修改';
const header='店名：【平台完整店名，含分店】\n電話：【申請時的電話】\nEmail：【申請時的 Email】\n\n您好，我是【餐廳名稱】，請協助修改菜單，內容如下：\n\n';
const sample='「蜂蜜檸檬」新增甜度選項（必選 1 項）\n正常／半糖／無糖\n\n「豬排套餐」新增加購選項（非必選，最多 2 樣）\n紅茶 +10 元／豆干小菜 +10 元／海帶 +20 元\n\n「炸雞排」新增加辣選項（非必選，最多 1 樣）\n加辣 +0 元';
const blank='餐點名稱：\n要修改的內容：\n選項與各項加價：\n是否必選、最多選幾項：\n適用的菜單與時段：';
export function CopyLetter({to,title,body,children,id}:{to:string;title:string;body:string;children?:ReactNode;id?:string}){
 const [notice,setNotice]=useState('');
 const text='主旨：'+title+'\n\n'+body;
 async function copy(value:string,label:string){
  try{await navigator.clipboard.writeText(value);setNotice('已複製'+label)}
  catch{setNotice('請長按要複製的文字，選取後手動複製。')}
 }
 return <div className="mail-template" id={id}>
  <div className="recipient"><b>{to}</b><button type="button" onClick={()=>copy(to,'信箱')}>複製信箱</button></div>
  {children}
  <div className="mail-actions"><button type="button" onClick={()=>copy(text,'主旨與內文')}><Copy size={17}/>複製整封信</button>
   <button type="button" onClick={()=>copy(body,'內文')}>只複製內文</button></div>
  <span role="status">{notice}</span>
  <pre>{text}</pre>
 </div>
}
export function MenuMail(){
 const [example,setExample]=useState(true);
 return <CopyLetter key={String(example)} id="menu-email" to={email} title={subject} body={header+(example?sample:blank)+'\n\n謝謝！'}>
  <p>填上平台完整店名、申請時的電話與 Email，方便客服核對身分，避免改錯分店。</p>
  <div className="mail-switch" role="group" aria-label="菜單信件版本">{[true,false].map(v=><button key={String(v)} type="button" aria-pressed={example===v} onClick={()=>setExample(v)}>{v?'完整範例':'空白範本'}</button>)}</div>
  <p>{example?'寄出前，請將下方三道示範餐點換成自家品項。':'每道餐點各寫一段，不適用的欄位可刪除。'}</p>
 </CopyLetter>
}
