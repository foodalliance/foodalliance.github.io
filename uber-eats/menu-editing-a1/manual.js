'use strict';
const one = selector => document.querySelector(selector);
const nav = one('#nav');
const toggle = one('#toggle');
const dialog = one('dialog');
const content = one('#dc');
const mobile = matchMedia('(max-width:1020px)');

function signal(event, intent) {
  const data = intent ? { event, line_intent: intent } : { event };
  if (!window.dataLayer) window.dataLayer = [];
  if (typeof window.dataLayer.push === 'function') window.dataLayer.push(data);
}


function menu(show) {
  nav.classList.toggle('open', show);
  toggle.setAttribute('aria-expanded', String(show));
  toggle.setAttribute('aria-label', show ? '關閉選單' : '開啟選單');
  if (!show) nav.querySelectorAll('details').forEach(el => el.open = false);
}
toggle.addEventListener('click', () => menu(!nav.classList.contains('open')));
mobile.addEventListener('change', () => menu(false));
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || dialog.open) return;
  const open = nav.querySelector('details[open] > summary');
  if (nav.classList.contains('open')) toggle.focus();
  else if (open) open.focus();
  menu(false);
});
document.addEventListener('focusin', e => {
  if (!nav.contains(e.target) && !toggle.contains(e.target)) menu(false);
});
function callback() {
  const form = content.querySelector('form');
  const text = content.querySelector('textarea');
  const status = content.querySelector('[role=status]');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fields = new FormData(form);
    const read = name => fields.get(name).trim();
    for (const field of form.querySelectorAll('input')) {
      if (field.value.trim().length < Math.max(1,field.minLength)) {
        field.setCustomValidity('請填寫完整資料');
        field.reportValidity();
        field.oninput = () => field.setCustomValidity('');
        return;
      }
    }
    text.value = ['您好，想了解新店申辦，請專員方便時回電。',read('shop')+'（'+read('district')+'）','聯絡人：'+read('contact'),'手機：'+read('phone'),'方便接聽的時段：'+read('time')].join('\n');
    form.hidden = true;
    one('#ready').hidden = false;
    text.focus();
  });
  one('#copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text.value);
      status.textContent = '已複製，請在 LINE 貼上並傳送給專員。';
      signal('copy_callback_message');
    } catch {
      text.focus();
      text.select();
      status.textContent = '請長按複製上方訊息，再貼到 LINE 傳送。';
    }
  });
}

function show(key){
  if(!['proof','callback'].includes(key))return;
  one('#dt').textContent=key==='callback'?'請專員回電':'LINE 好友人數';
  content.replaceChildren(document.getElementById(key).content.cloneNode(true));
  if(key==='callback'){
    callback();
    signal('open_callback_form');
  }else{
    const img=content.querySelector('img');
    const link=document.createElement('a');
    link.href=img.src;
    link.target='_blank';
    link.rel='noopener noreferrer';
    link.className='enlarge';
    link.textContent='另開原圖放大 ↗';
    img.after(link);
    signal('view_line_proof');
    if(matchMedia('(min-width:761px)').matches)signal('view_line_qr');
  }
  dialog.showModal();
  dialog.scrollTop=0;
}
one('#close').onclick=()=>dialog.close();
dialog.onclose=()=>{ if(!dialog.open)content.replaceChildren(); };
dialog.onclick=e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
};
const list=one('#lesson-list'),toc=one('.lesson-index'),opener=one('.lesson-toggle');
const topics=Array.from(list.querySelectorAll('a'));
const chapters=topics.map(a=>one(a.hash));
function expand(yes){
 list.classList.toggle('expanded',yes);
 opener.setAttribute('aria-expanded',String(yes));
}
opener.onclick=()=>expand(!list.classList.contains('expanded'));
document.addEventListener('click',e=>{
 if(!toc.contains(e.target)||e.target.closest('a'))expand(false);
});
document.addEventListener('focusin',e=>{if(!toc.contains(e.target))expand(false)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&list.classList.contains('expanded')){expand(false);opener.focus()}
});
let selected=-1,pending=false;
function mark(){
 pending=false;
 const threshold=one('header').offsetHeight+opener.offsetHeight+36;
 let active=0;
 for(let i=0;i<chapters.length;i++){
   if(chapters[i].getBoundingClientRect().top<=threshold)active=i;
   else break;
 }
 if(active===selected)return;
 selected=active;
 topics.forEach((link,i)=>{
    if(i===active)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
 });
 const link=topics[active];
 opener.querySelector('strong').textContent=link.textContent.replace(/^([0-9]{2})/,'$1 ');
 if(!opener.offsetHeight){
   const delta=link.getBoundingClientRect().top-toc.getBoundingClientRect().top;
   if(delta<0||delta+link.offsetHeight>toc.clientHeight)toc.scrollTop+=delta-toc.clientHeight/2;
 }
}
function queue(){if(!pending){pending=true;requestAnimationFrame(mark)}}
addEventListener('scroll',queue,{passive:true});
addEventListener('resize',queue);
function reveal(hash){
 if(hash==='#apply'){if(!dialog.open)show('callback');return}
 if(!hash)return;
 const target=document.getElementById(hash.slice(1));
 if(!target)return;
 let el=target;
 while(el){if(el.tagName==='DETAILS')el.open=true;el=el.parentElement}
 requestAnimationFrame(()=>{target.scrollIntoView({block:'start'});queue()});
}
const review=one('.editor-review');
const checks=Array.from(review.querySelectorAll('input'));
function sync(){
 const n=checks.filter(t=>t.checked).length;
 one('.review-header span').textContent='已核對 '+n+' / '+checks.length+' 項';
 one('.review-header button').disabled=!n;
 one('#sum').textContent=one('#egg').checked?'80 元':'65 元';
}
review.onchange=sync;
one('.review-header button').onclick=()=>{checks.forEach(t=>t.checked=false);sync()};
one('#egg').onchange=sync;
addEventListener('pageshow',sync);
const picture=one('#picture'), photo=one('#zoomed'),pane=one('.viewport');
let factor=1;
function scale(value){
 const old=factor;
 factor=Math.max(1,Math.min(value,4));
 const centerX=(pane.scrollLeft+pane.clientWidth/2)*factor/old;
 const centerY=(pane.scrollTop+pane.clientHeight/2)*factor/old;
 layer.style.width=(100*factor)+'%';
 one('#ratio').value=(factor*100)+'%';
 one('#larger').disabled=factor===4;
 one('#smaller').disabled=factor===1;
 if(!marks.hidden&&old===1) pane.scrollTo(0,0);
 else pane.scrollTo(Math.max(centerX-pane.clientWidth/2,0),Math.max(centerY-pane.clientHeight/2,0));
}
for(const btn of document.querySelectorAll('.menu-photo')){
 btn.onclick=()=>{
  const img=btn.querySelector('img');
  marks.hidden=btn!==mapWindow;photo.src=img.src; photo.alt=img.alt;
  one('#caption').textContent=img.alt;
  one('#full').href=img.src;
  picture.showModal();scale(1);pane.scrollTo(0,0);one('#dismiss').focus();
 };
}
one('#smaller').onclick=()=>scale(factor-.5);
one('#larger').onclick=()=>scale(factor+.5);
one('#dismiss').onclick=()=>picture.close();
picture.onclick=e=>{if(e.target===picture)picture.close()};
document.documentElement.classList.add('enhanced');
sync();queue();
const mapWindow=one('#map-window'),plane=one('.map-plane');
const points=[...plane.querySelectorAll('.pointer')];
const legend=[...document.querySelectorAll('.legend-row')];
const layer=document.createElement('div');
layer.className='zoom-plane';
photo.before(layer);
layer.append(photo);
const marks=one('.pins').cloneNode(true);
layer.append(marks);
let activeSpot=-1;
function frameSpot(){
 plane.removeAttribute('style');
 if(activeSpot<0)return;
 const point=points[activeSpot];
 const x=parseFloat(point.style.getPropertyValue('--x'))/100;
 const y=parseFloat(point.style.getPropertyValue('--y'))/100;
 const width=mapWindow.clientWidth,height=mapWindow.clientHeight;
 const size=Math.min(width*4.9,2270);
 const left=Math.max(width-size,Math.min(0,width*.5-size*x));
 const top=Math.max(height-size*791/1536,Math.min(0,height*.5-size*y*791/1536));
 Object.assign(plane.style,{width:size+'px',left:left+'px',top:top+'px'});
}
function locate(i){
 activeSpot=i;
 mapWindow.classList.toggle('focused',i>=0);
 points.forEach((p,j)=>p.classList.toggle('chosen',i===j));
 legend.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 one('#reset-map').hidden=i<0;
 one('#focus-note').textContent=i<0?'點選下方功能，放大對應位置':(i===0?'左側選單':'上方第 '+i+' 個分頁')+'・'+legend[i].querySelector('b').textContent;
 frameSpot();
 const box=mapWindow.getBoundingClientRect();
 const edge=one('header').offsetHeight+opener.offsetHeight+10;
 if(box.top<edge||box.bottom>innerHeight)mapWindow.scrollIntoView({block:'start'});
}
legend.forEach((b,i)=>b.onclick=()=>locate(activeSpot===i?-1:i));
one('#reset-map').onclick=()=>{const old=activeSpot;locate(-1);legend[old]?.focus({preventScroll:true})};
one('#view-full').onclick=()=>mapWindow.click();
addEventListener('resize',frameSpot);
document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  const open=e.target.closest('button[data-open]');
  if(!nav.contains(e.target)&&!toggle.contains(e.target)||a)menu(false);
  if(a?.dataset.line)signal('click_line',a.dataset.line);
  if(a?.protocol==='tel:')signal('click_phone');
  if(open)show(open.dataset.open);
  if(a?.getAttribute('href')==='#apply'){
    e.preventDefault();
    show('callback');
    return;
  }
  if(!e.defaultPrevented&&a?.getAttribute('href')?.startsWith('#') && a.hash===location.hash)reveal(a.hash);
});
addEventListener('hashchange',()=>reveal(location.hash));
reveal(location.hash);
