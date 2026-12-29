import {useState,useEffect,useRef,type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import {List,ChevronDown,ZoomIn,Store} from 'lucide-react';
import {PhotoViewer} from '../../shared/guide-viewer';
import {url} from '../../site';

export function Handoff({example}:{example:string}){
 return <aside className="menu-handoff">
  <b><Store size={20} aria-hidden="true"/>新店或分店申辦中？</b>
  <p>把店內菜單交給承辦專員，註明{example}，由專員提交給 Uber Eats。<strong>不用自己登入後台建菜單。</strong></p>
  <a href={url('menu','assist')}>看申辦詢問範例 →</a>
 </aside>
}

export function OptionIndex({items}:{items:string[][]}){
 const box=useRef<HTMLDetailsElement>(null);
 const [active,setActive]=useState(0);
 useEffect(()=>{
  const menu=box.current!;
  const targets=items.map(([id])=>document.getElementById(id)!);
  const header=document.querySelector('header');
  function update(){
   const y=(header?.getBoundingClientRect().height??0)+menu.offsetHeight+36;
   let last=0;
   targets.forEach((node,i)=>{if(node.getBoundingClientRect().top<=y)last=i});
   setActive(last);
  }
  function hide(e:Event){if(!menu.contains(e.target as Node))menu.open=false}
  update();
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  document.addEventListener('pointerdown',hide);
  document.addEventListener('focusin',hide);
  return ()=>{
   window.removeEventListener('scroll',update);
   window.removeEventListener('resize',update);
   document.removeEventListener('pointerdown',hide);
   document.removeEventListener('focusin',hide);
  };
 },[items]);
 return <details className="option-index" ref={box} onKeyDown={e=>{
  if(e.key==='Escape'){e.currentTarget.open=false;e.currentTarget.querySelector('summary')?.focus()}
 }}>
  <summary><List size={19} aria-hidden="true"/>教學目錄<span>{items[active][1]}</span><ChevronDown size={18} aria-hidden="true"/></summary>
  <nav aria-label="本篇教學章節">{items.map(([id,label],i)=>
   <a href={'#'+id} key={id} aria-current={i===active?'location':undefined} onClick={()=>{box.current!.open=false}}>{label}</a>
  )}</nav>
 </details>
}

export function Shot({src,label,alt,children}:{src:string;label:string;alt:string;children:ReactNode}){
 const [open,show]=useState(false);
 return <>
  <button type="button" className="option-shot" aria-label={'放大'+label+'，'+alt} aria-haspopup="dialog" onClick={()=>show(true)}>
   {children}<span className="shot-lens"><ZoomIn size={18} aria-hidden="true"/></span>
  </button>
  {open&&createPortal(<PhotoViewer startFit photos={[{src,title:label,credit:label,alt,description:alt}]} close={()=>show(false)}/>,document.body)}
 </>
}

function Picks({label,choices,value,onPick}:{label:string;choices:string[];value:string;onPick:(value:string)=>void}){
 return <div role="group" aria-label={label} className="option-picks">
  {choices.map(x=><button key={x} type="button" aria-pressed={value===x} onClick={()=>onPick(x)}>{x}</button>)}
 </div>
}

export function ComboTrial(){
 const [action,setAction]=useState('換鮮奶茶');
 const extra=action==='換鮮奶茶'?15:action==='多買一杯'?45:0;
 return <div className="option-trial">
  <h3>同一份套餐，換飲料和加購差多少？</h3>
  <Picks label="選擇套餐飲料" choices={['保留紅茶','換鮮奶茶','多買一杯']} value={action} onPick={setAction}/>
  <div className="option-result" aria-live="polite" aria-atomic="true">
   <div><b>{extra===15?'鮮奶茶 1 杯':extra===45?'紅茶、鮮奶茶各 1 杯':'紅茶 1 杯'}</b><b>{95+extra} 元</b></div>
   <p>{extra===15?'原本的紅茶換成鮮奶茶，只補 15 元。':extra===45?'保留紅茶，再單點一杯 45 元的鮮奶茶。':'紅茶已含在 95 元的套餐裡，不另加價。'}</p>
  </div>
 </div>
}

export function TeaTrial(){
 const [temp,change]=useState('冰飲');
 const [ice,setIce]=useState('少冰');
 const [sugar,setSugar]=useState('半糖');
 const [pearl,setPearl]=useState(false);
 const [pudding,setPudding]=useState(false);
 const cold=temp==='冰飲';
 const taste=[cold?ice:'熱飲',sugar,pearl?'雙份珍珠':'一份珍珠',pudding?'加布丁':''].filter(Boolean).join('、');
 return <div className="option-trial">
  <h3>試選一杯珍珠鮮奶茶</h3>
  <p>切換冰飲和熱飲，看看客人接下來能選什麼。</p>
  <Picks label="冷熱" choices={['冰飲','熱飲']} value={temp} onPick={change}/>
  {cold&&<Picks label="冰量" choices={['正常冰','少冰','微冰','去冰']} value={ice} onPick={setIce}/>}
  <Picks label="甜度" choices={['正常糖','半糖','微糖','無糖']} value={sugar} onPick={setSugar}/>
  <div className="option-picks" role="group" aria-label="加料">
   <button type="button" aria-pressed={pearl} onClick={()=>setPearl(!pearl)}>珍珠再加一份 ＋10</button>
   <button type="button" aria-pressed={pudding} onClick={()=>setPudding(!pudding)}>加布丁 ＋15</button>
  </div>
  <div className="option-result" aria-live="polite" aria-atomic="true">
   <div><b>珍珠鮮奶茶（大杯）</b><b>{60+(pearl?10:0)+(pudding?15:0)} 元</b></div>
   <p>{taste}</p>
  </div>
 </div>
}
