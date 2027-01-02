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
const tasks=first('[data-tasks]');
if(tasks){
 const labels=all('[data-tasks] label');
 const buttons=all('[data-kind]');
 const info=all('[data-profile]');
 const count=tasks.querySelector('[data-count]');
 const bar=tasks.querySelector('progress');
 const clear=tasks.querySelector('[data-clear]');
 const caption=first('[data-list-caption]');
 const match=(n,k)=>!k||!n.dataset.for||n.dataset.for.split(' ').includes(k);
 const sync=()=>{
  const visible=labels.filter(l=>!l.hidden);
  const ready=visible.filter(l=>l.querySelector('input').checked).length;
  count.textContent=ready+' / '+visible.length+' 項';
  bar.max=visible.length; bar.value=ready;
 };
 function choose(key){
  const active=buttons.find(b=>b.dataset.kind===key);
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===active)));
  info.forEach(p=>p.hidden=!match(p,key));
  labels.forEach(l=>l.hidden=!match(l,key));
  if(caption)caption.textContent=key?active.textContent+'的清單':'所有類型的清單';
  sync();
 }
 if(buttons.length){
  first('[data-switch]').hidden=false;
  buttons.forEach(b=>b.addEventListener('click',()=>choose(b.dataset.kind)));
 }
 bar.hidden=false; clear.hidden=false;
 tasks.addEventListener('change',sync);
 clear.addEventListener('click',()=>{labels.forEach(l=>l.querySelector('input').checked=false);sync()});
 addEventListener('pageshow',sync);
 choose('');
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