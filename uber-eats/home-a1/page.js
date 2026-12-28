'use strict';
const one = selector => document.querySelector(selector);
const nav = one('#nav');
const toggle = one('#toggle');
const header = one('header');
const dialog = one('dialog');
const content = one('#dc');
const carousel = one('.reviews');
const mobile = matchMedia('(max-width:1020px)');
const hasLine = [...document.querySelectorAll('main .line')];

function signal(event, intent) {
  const data = intent ? { event, line_intent: intent } : { event };
  if (!window.dataLayer) window.dataLayer = [];
  if (typeof window.dataLayer.push === 'function') window.dataLayer.push(data);
}
signal('page_view');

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
function syncBar() {
  const top = header.offsetHeight;
  const visible = hasLine.some(link => {
    const r = link.getBoundingClientRect();
    return r.top < innerHeight - 10 && r.bottom > top + 5;
  });
  header.classList.toggle('past', !visible && one('.choices').getBoundingClientRect().bottom <= top + 5);
}
addEventListener('scroll', syncBar, { passive:true });
addEventListener('resize', syncBar);
syncBar();

function reviewPosition() {
  one('[data-move="-1"]').disabled = carousel.scrollLeft <= 1;
  one('[data-move="1"]').disabled = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 1;
}
function moveReview(direction) {
  const cards = carousel.querySelectorAll('button');
  const width = cards[1].offsetLeft - cards[0].offsetLeft;
  carousel.scrollBy({ left: direction * width, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}
carousel.addEventListener('scroll', reviewPosition, { passive:true });
carousel.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    moveReview(e.key === 'ArrowRight' ? 1 : -1);
  }
});
addEventListener('resize', reviewPosition);
reviewPosition();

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
function show(key) {
  const template = document.getElementById(key);
  if (!(template instanceof HTMLTemplateElement)) return;
  const titles = { application:'填寫申請資料', callback:'請專員回電', proof:'LINE 好友人數', stock:'調整餐點供應狀態', hours:'營業時間設定' };
  one('#dt').textContent = titles[key] || '店家回饋';
  content.replaceChildren(template.content.cloneNode(true));
  if (key === 'callback') {
    callback();
    signal('open_callback_form');
  }
  if (key === 'proof') {
    signal('view_line_proof');
    if (matchMedia('(min-width:761px)').matches) signal('view_line_qr');
  }
  const image = content.querySelector('img');
  if (image) {
    const link = document.createElement('a');
    link.href = image.src;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'enlarge';
    link.textContent = '另開原圖放大 ↗';
    image.after(link);
  }
  dialog.showModal();
  dialog.scrollTop = 0;
}
one('#close').onclick = () => dialog.close();
dialog.onclose = () => content.replaceChildren();
dialog.onclick = e => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
};
document.addEventListener('click', e => {
  const a = e.target.closest('a');
  const b = e.target.closest('button');
  if ((!nav.contains(e.target) && !toggle.contains(e.target)) || a) menu(false);
  if (a?.dataset.line) signal('click_line',a.dataset.line);
  if (a?.protocol === 'tel:') signal('click_phone');
  if (b?.dataset.open) show(b.dataset.open);
  if (b?.dataset.move) moveReview(Number(b.dataset.move));
});
function anchor() {
  if (location.hash === '#apply' && !dialog.open) show('callback');
  const el = document.getElementById(location.hash.slice(1));
  if (el?.tagName === 'DETAILS') el.open = true;
}
addEventListener('hashchange',anchor);
anchor();
