'use strict';
(()=>{
const first=(selector)=>document.querySelector(selector);
const all=(selector)=>Array.from(document.querySelectorAll(selector));
const rail=first('.ruler');
function progress(){
 if(rail)rail.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/Math.max(document.documentElement.scrollHeight-innerHeight,1)))+')';
}
addEventListener('scroll',progress,{passive:true});
addEventListener('resize',progress);
progress();
const calculator=first('[data-calc]');
if(calculator){
 const boxes=all('.fields input');
 const number=new Intl.NumberFormat('zh-TW',{maximumFractionDigits:2});
 function calc(){
   const output=first('[data-result]');
   if(!boxes.every(e=>e.validity.valid&&Number.isFinite(e.valueAsNumber))){
     output.textContent='請填完金額與數量。費率限 0 到 100%，營業日限 1 到 31 天。';
     return;
   }
   const [price,materials,packing,other,fee,discount,fixed,wage,days,orders]=boxes.map(e=>e.valueAsNumber);
   const margin=Math.round((price-materials-packing-other-discount-price*fee/100)*100)/100;
   const breakCount=margin>0?Math.ceil(fixed*100/Math.round(margin*100)):null;
   const target=margin>0?Math.ceil((fixed+wage)*100/(days*Math.round(margin*100))):null;
   const net=margin*days*orders-fixed;
   const money=v=>number.format(v)+' 元';
   const lines=[['每單剩下',money(margin)],['每月打平單量',breakCount===null?'無法打平':number.format(breakCount)+' 單'],['每天含報酬目標',target===null?'先調整單價或成本':number.format(target)+' 單'],['每月扣固定成本後',money(net)],['再扣自己的目標報酬',money(net-wage)]];
   output.replaceChildren(...lines.map(([label,v])=>{const row=document.createElement('div'),value=document.createElement('b');value.textContent=v;row.append(label,value);return row}));
 }
 calculator.addEventListener('input',calc);
 first('[data-reset]').addEventListener('click',()=>{boxes.forEach(e=>e.value=e.defaultValue);calc()});
 calc();
}
const tasks=first('[data-tasks]');
if(tasks){
 const items=all('[data-tasks] input');
 const sync=()=>{let n=items.filter(e=>e.checked).length;first('[data-count]').textContent=n+' / '+items.length+' 項'; first('progress').value=n};
 tasks.addEventListener('change',sync);
 first('[data-clear]').addEventListener('click',()=>{items.forEach(e=>e.checked=false);sync()});
 addEventListener('pageshow',sync);sync();
}
const categories=all('[data-category]');
if(categories.length){
 const rows=all('[data-cat]');
 function select(key){
  if(!categories.some(e=>e.dataset.category===key))key='all';
  categories.forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.category===key)));
  rows.forEach(e=>e.hidden=key!=='all'&&e.dataset.cat!==key);
  first('#total').textContent=rows.filter(x=>!x.hidden).length+' 篇';
 }
 categories.forEach(e=>e.addEventListener('click',()=>{select(e.dataset.category);history.replaceState(null,'','#'+e.dataset.category)}));
 const restore=()=>select(location.hash.slice(1));
 restore();addEventListener('hashchange',restore);addEventListener('pageshow',restore);
}
})();