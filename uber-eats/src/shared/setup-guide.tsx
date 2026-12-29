import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {url} from '../site';

export function ReviewList({items}:{items:string[]}){
 const [checked,setChecked]=useState<number[]>([]);
 return <div className="setup-check">
  <div className="setup-check-head">
   <strong role="status">已核對 {checked.length} / {items.length} 項</strong>
   <button type="button" disabled={!checked.length} onClick={()=>setChecked([])}>清除勾選</button>
  </div>
  {items.map((item,i)=><label key={item}>
   <input type="checkbox" checked={checked.includes(i)} onChange={e=>setChecked(e.currentTarget.checked?[...checked,i]:checked.filter(n=>n!==i))}/>
   <span>{item}</span>
  </label>)}
  <small>重新整理會清除勾選。資料請在商家後台送出。</small>
 </div>
}

const steps=[
 ['bankSetup','收款銀行'],
 ['invoiceSetup','發票資訊'],
 ['aml','驗證文件']
] as const;

export function SetupSteps({page}:{page:typeof steps[number][0]}){
 return <nav className="setup-steps" aria-label="上線前設定">
  {steps.map(([key,label],i)=><a key={key} href={key===page?'#primary':url(key)} aria-current={key===page?'step':undefined}>
   <span>0{i+6}</span>{label}{i<2&&<ArrowRight size={15} aria-hidden="true"/>}
  </a>)}
 </nav>
}
