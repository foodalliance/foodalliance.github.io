import {support} from '../site';
import {useState,useEffect,type ReactNode} from 'react';
import {Copy} from 'lucide-react';

const email=support.menu;
const subject='菜單修改';
const header='店名：【平台完整店名，含分店】\n電話：【申請時的電話】\nEmail：【申請時的 Email】\n\n您好，我是【餐廳名稱】，請協助修改菜單，內容如下：\n\n';
const sample='「蜂蜜檸檬」新增甜度選項（必選 1 項）\n正常／半糖／無糖\n\n「豬排套餐」新增加購選項（非必選，最多 2 樣）\n紅茶 +10 元／豆干小菜 +10 元／海帶 +20 元\n\n「炸雞排」新增加辣選項（非必選，最多 1 樣）\n加辣 +0 元';
const blank='餐點名稱：\n要修改的內容：\n選項與各項加價：\n是否必選、最多選幾項：\n適用的菜單與時段：';
export function CopyLetter({to,title,body,children,id}:{to:string;title:string;body:string;children?:ReactNode;id?:string}){
 const [notice,setNotice]=useState('');
 useEffect(()=>setNotice(''),[body]);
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
const batch=`適用範圍：中山店的平日早餐，其他分店及週末菜單不變。
希望生效日：【年／月／日】

附件是新版早餐菜單，請依附件調整以下項目，未列出的品項維持原設定。

1. 調價｜原味蛋餅單點從 35 元改為 40 元，蛋餅加紅茶套餐維持 55 元。
2. 新增｜早餐套餐的飲料必選 1 項：紅茶不加價、換鮮奶茶加 20 元。
3. 下架｜請移除玉米吐司單點及套餐中的玉米吐司選項。`;
export function MenuMail(){
 const [version,setVersion]=useState(0);
 const versions=[['選項範例',sample,'把三道示範餐點換成店裡要改的品項。'],['整批調價',batch,'請換成自己的分店、日期和價格。若沒附檔，請刪掉附件那句。'],['空白範本',blank,'每道餐點各寫一段，不適用的欄位可刪除。']];
 return <CopyLetter id="menu-email" to={email} title={subject} body={header+versions[version][1]+'\n\n謝謝！'}>
  <p>填上平台完整店名、申請時的電話與 Email，方便客服核對身分。不同分店請分開列出。</p>
  <div className="mail-switch" role="group" aria-label="菜單信件版本">{versions.map(([name],i)=><button key={name} type="button" aria-pressed={version===i} onClick={()=>setVersion(i)}>{name}</button>)}</div>
  <p>{versions[version][2]}</p>
 </CopyLetter>
}
