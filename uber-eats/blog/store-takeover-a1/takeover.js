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
const situation=one('#situation');
const inquiry=one('#inquiry');
const note=one('.copy-note');
const original=inquiry.textContent;
const openers={
  brand:'您好，我接手了一間餐廳，準備換店名或品牌，想申請加入 Uber Eats。',
  paused:'您好，我接手的店家已經歇業或很久沒接 Uber Eats 訂單了。',
  unknown:'您好，我最近接手了一間餐廳，不清楚原店是否還在 Uber Eats 接單。'
};
function changeMessage(){
  inquiry.textContent=openers[situation.value]?original.replace(/^[^\n]+/,openers[situation.value]):original;
  note.textContent='';
}
situation.addEventListener('change',changeMessage);
for(const a of document.querySelectorAll('a[data-case]')){
  a.addEventListener('click',e=>{
    if(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.button!==0)return;
    situation.value=a.dataset.case;
    changeMessage();
  });
}
one('.copy-message').addEventListener('click',async()=>{
  const text=inquiry.textContent;
  try{
    await navigator.clipboard.writeText(text);
    if(text===inquiry.textContent)note.textContent='已複製。貼到 LINE 後，請先替換【】內的文字再傳送。';
  }catch{
    const r=document.createRange();
    r.selectNodeContents(inquiry);
    const s=window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
    note.textContent='請長按上方訊息或按 Ctrl／⌘ + C 手動複製。';
  }
});
const tasks=[...document.querySelectorAll('.tasks input')];
function count(){
  one('#count').textContent='已確認 '+tasks.filter(t=>t.checked).length+' / '+tasks.length;
}
tasks.forEach(t=>{t.checked=false;t.addEventListener('change',count)});
function reveal(hash){
  if(hash==='#apply'&&!dialog.open)show('callback');
}
addEventListener('pageshow',()=>{changeMessage();count()});
document.documentElement.classList.add('interactive');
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
