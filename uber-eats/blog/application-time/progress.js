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
const picks=[...document.querySelectorAll('[data-pick]')];
const panes=[...document.querySelectorAll('.case-pane')];
const stages=one('#stages');
const stacked=matchMedia('(max-width:760px)');
function selectCase(id){
  one('.date-help').hidden=id==='tablet';
  if(id!=='tablet'||location.hash==='#tablet')tabletCases.forEach(item=>item.open=false);
  for(const link of picks){
    if(link.dataset.pick===id)link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  }
  for(const pane of panes){
    pane.hidden=pane.id!==id;
    pane.querySelectorAll('.copied').forEach(note=>note.textContent='');
  }
}
function alignCases(){
  const area=stacked.matches&&innerHeight<670?one('.case-body'):stages;
  area.scrollIntoView({block:'start'});
}
const tabletCases=[...document.querySelectorAll('.tablet-routes details')];
function showAnswer(item){
  if(!item.open || item.closest('.case-pane').hidden)return;
  const box=item.getBoundingClientRect();
  if(box.bottom>innerHeight || box.top<one('header').getBoundingClientRect().bottom){
    item.scrollIntoView({block:'start'});
  }
}
for(const item of tabletCases){
  item.addEventListener('toggle',()=>{
    // A queued close from switching stages must not rewrite a Back navigation.
    if(one('#tablet').hidden)return;
    if(!item.open){
      if(location.hash==='#'+item.id)history.replaceState(null,'','#tablet');
      return;
    }
    for(const sibling of tabletCases)if(sibling!==item)sibling.open=false;
    history.replaceState(null,'','#'+item.id);
    requestAnimationFrame(()=>showAnswer(item));
  });
}
function reveal(hash){
  const answer=tabletCases.find(item=>hash==='#'+item.id);
  if(answer){
    selectCase('tablet');
    answer.open=true;
    requestAnimationFrame(()=>answer.scrollIntoView({block:'start'}));
    return;
  }
  if(hash==='#apply'){show('callback');return;}
  const item=panes.find(p=>hash==='#'+p.id);
  if(item){
    selectCase(item.id);
    requestAnimationFrame(alignCases);
  }else if(!hash){
    selectCase(panes[0].id);
  }else if(hash==='#stages'){
    stages.scrollIntoView({block:'start'});
  }
}
for(const link of picks){
  link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||event.button!==0)return;
    event.preventDefault();
    if(location.hash!==link.hash)history.pushState(null,'',link.hash);
    selectCase(link.dataset.pick);
    const pane=document.getElementById(link.dataset.pick);
    if(event.detail===0)pane.focus({preventScroll:true});
    alignCases();
  });
}
for(const sample of document.querySelectorAll('.case-pane .sample')){
  const button=sample.querySelector('.copy-ask');
  const message=sample.querySelector('blockquote');
  const info=sample.querySelector('.copied');
  sample.closest('details')?.addEventListener('toggle',()=>{info.textContent='';});
  button.addEventListener('click',async()=>{
    try{
      await navigator.clipboard.writeText(message.textContent);
      info.textContent='已複製，請貼到對話中，修改後再傳送。';
    }catch{
      const range=document.createRange();
      range.selectNodeContents(message);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      info.textContent='請長按上方文字或按 Ctrl／⌘ + C 複製。';
    }
  });
}
selectCase(panes[0].id);
document.documentElement.classList.add('has-progress');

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
