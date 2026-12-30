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
const switches=[...document.querySelectorAll('.switches button')];
function selectCase(active){
  for(const btn of switches){
    const selected=btn===active;
    btn.setAttribute('aria-pressed',String(selected));
    document.getElementById(btn.getAttribute('aria-controls')).hidden=!selected;
  }
}
switches.forEach(btn=>btn.onclick=()=>{
  const hash='#'+btn.getAttribute('aria-controls');
  if(location.hash!==hash)history.pushState(null,'',hash);
  selectCase(btn);
});
selectCase(switches[0]);
document.querySelectorAll('.copy-draft').forEach(btn=>{
  const box=btn.closest('.case');
  const text=box.querySelector('textarea');
  const status=box.querySelector('[role=status]');
  const hint=status.textContent;
  text.oninput=()=>status.textContent=hint;
  btn.onclick=async()=>{
    if(!text.value.trim()){
      status.textContent='請先填寫想詢問的內容。';
      text.focus();
      return;
    }
    try{
      await navigator.clipboard.writeText(text.value);
      status.textContent='已複製，請開啟 LINE 貼上並傳送給專員。';
    }catch{
      text.focus(); text.select();
      status.textContent='請長按選取的文字，選擇「複製」後貼到 LINE。';
    }
  };
});
function reveal(hash){
  if(!hash)return;
  if(hash==='#apply'){if(!dialog.open)show('callback');return;}
  const el=document.getElementById(hash.slice(1));
  if(!el)return;
  const phase=el.closest('.phase');
  if(phase)phase.open=true;
  const panel=el.closest('.case');
  if(panel)selectCase(switches.find(btn=>btn.getAttribute('aria-controls')===panel.id));
  requestAnimationFrame(()=>{
    if(hash!==location.hash)return;
    if(el===panel){
      one('.switches [aria-pressed="true"]').focus({preventScroll:true});
      one('#shop-examples .tag').scrollIntoView({block:'start'});
    }else el.scrollIntoView({block:'start'});
  });
}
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
  if(a?.getAttribute('href')?.startsWith('#') && a.hash===location.hash)reveal(a.hash);
});
addEventListener('hashchange',()=>reveal(location.hash));
reveal(location.hash);
