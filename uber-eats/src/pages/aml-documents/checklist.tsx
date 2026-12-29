import {LineLink} from "../../shared/contact";
import {useState} from 'react';
import {ArrowUpRight, Check, ClipboardList, Copy} from 'lucide-react';

const identity={label:'簽約負責人身分證明',where:'identity'};
const current={label:'最新商業登記抄本，含現況資料',where:'registration'};
const owners={label:'持股或出資達 25% 的自然人證明，或依規定確認其他實質受益人',where:'ownership'};
const companyPapers=[
 {label:'公司最新設立／變更登記表全份',where:'registration'},
 {label:'股東名冊或同等持股證明，登記表已完整列明時可依通知免另附',where:'ownership'},
 owners
];
const types=[
 {name:'無統編',hint:'以個人簽約',note:'先確認這次確實以個人名義簽約。有統編但免用統一發票的店家，請選實際登記型態。',account:'簽約負責人本人的個人帳戶',extra:[]},
 {name:'獨資商號',hint:'有商業登記',note:'確認抄本上的組織是「獨資」，負責人與簽約人一致。一般不另補實質受益人文件。',account:'商號戶或登記負責人本人的個人帳戶',extra:[current]},
 {name:'僅有稅籍',hint:'查不到商工登記',note:'請先向承辦專員確認登記型態及可用文件。這是待確認的情況，光憑搜尋沒有結果，不能判定為獨資。',account:'先依登記型態確認，若為獨資可用商號戶或負責人個人戶',extra:[{label:'稅籍登記證明，先請窗口確認可否採用及是否需要其他佐證',where:'registration'}]},
 {name:'合夥商號',hint:'合夥人共同出資',note:'用合夥商號的帳戶收款。核對合夥人及出資比例，剛好占 25% 也要納入。',account:'合夥商號名下的帳戶',extra:[current,{label:'合夥人及出資資料，抄本未列完整時依通知補齊',where:'ownership'},owners]},
 {name:'公司',hint:'有限公司等',note:'以下以一般未公開發行公司為例。董監事證件依後台要求，兼具負責人或實質受益人身分時，請按該身分備件。',account:'簽約公司名下的帳戶',extra:companyPapers},
 {name:'分公司',hint:'有分公司登記',note:'先確認簽約主體、使用的統編、開票及收款安排。一般分店或加盟店未必有分公司登記。以下列出可先準備的資料，送哪一套請按窗口通知。',account:'與簽約主體相符的公司帳戶，總分公司收款安排請先確認',extra:[{label:'分公司最新設立／變更登記表',where:'registration'},{label:'總公司最新設立／變更登記表全份',where:'registration'},...companyPapers.slice(1)]}
];
export function StoreChecklist(){
 const [selected,setSelected]=useState<number|null>(null);
 const [done,setDone]=useState<number[]>([]);
 const [state,feedback]=useState<'none'|'manual'|'copied'>('none');
 const active=selected===null?null:types[selected];
 const papers=active?[identity,{label:'存摺封面或網銀帳戶證明。'+active.account,where:'bank'},...active.extra]:[];
 const outline=active?['Uber Eats 文件準備｜'+active.name,...papers.map(x=>'□ '+x.label),active.note,'請按後台必填欄和補件通知提交。'].join('\n'):'';
 async function copy(){
  try{await navigator.clipboard.writeText(outline);feedback('copied')}
  catch{feedback('manual')}
 }
 return <div className="store-docs">
  <div className="store-types" role="group" aria-label="選擇店家登記型態">
   {types.map((t,i)=><button type="button" key={t.name} aria-pressed={i===selected} onClick={()=>{
    if(i!==selected){setSelected(i);setDone([]);feedback('none')}
   }}><strong>{t.name}</strong><small>{t.hint}</small>
    {selected===i?<Check size={19}/>:<ArrowUpRight size={17}/>}
   </button>)}
  </div>
  {!active?<div className="doc-empty">
   <ClipboardList size={23}/><p><b>不確定店家型態？</b>先<a href="#lookup">查統編與登記型態</a>，或<LineLink inline intent="documents">詢問申辦專員</LineLink>。這裡不用填寫個人資料。</p>
  </div>:<div className="doc-result">
    <div className="doc-progress">
     <h3 aria-live="polite">{active.name}文件清單</h3>
     <span role="status">已備妥 {done.length} / {papers.length} 項</span>
    </div>
    <p>{active.note}</p>
    <ul>
     {papers.map((item,i)=><li key={item.label}>
      <label><input type="checkbox" checked={done.includes(i)} onChange={e=>setDone(e.currentTarget.checked?[...done,i]:done.filter(n=>n!==i))}/><span>{item.label}</span></label>
      <a href={'#'+item.where} aria-label={item.label+'的說明'}>看說明</a>
     </li>)}
    </ul>
    <p className="setup-local">勾選只記錄準備進度，不會送出文件。切換型態或重新整理會清除勾選。</p>
    <div className="doc-actions">
     <button type="button" onClick={copy}>{state==='copied'?<Check size={17}/>:<Copy size={17}/>}複製清單</button>
     <button type="button" onClick={()=>setDone([])} disabled={!done.length}>清除勾選</button>
    </div>
    <p role="status">{state==='copied'?'已複製空白清單，可貼到 LINE。':state==='manual'?'請長按下方文字複製。':''}</p>
    <div className="setup-skip"><a href="#watermark">選用浮水印 ↓</a><a href="#upload">看後台上傳步驟 ↓</a></div>
    {state==='manual'&&<textarea aria-label="手動複製文件清單" readOnly rows={6} value={outline} onFocus={e=>e.currentTarget.select()}/>}
  </div>}
 </div>
}
