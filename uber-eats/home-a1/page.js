'use strict';
const one = selector => document.querySelector(selector);
const nav = one('#nav');
const toggle = one('#toggle');
const header = one('header');
const dialog = one('dialog');
const content = one('#dc');
const carousel = one('#voice-list');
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

const plates = one('#dishes');
const play = one('#play-voices');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let playing = !motion.matches;
let inView = false;
let touching = false;
let timer;
function position(track) {
  const stride = track.children[1].getBoundingClientRect().left - track.children[0].getBoundingClientRect().left;
  const last = Math.round((track.scrollWidth - track.clientWidth) / stride);
  return { stride, last, at: Math.max(0, Math.min(last,Math.round(track.scrollLeft / stride))) };
}
function moveSlide(track, step) {
  const {stride, last, at} = position(track);
  track.scrollTo({ left: ((at + step + last + 1) % (last + 1)) * stride, behavior: motion.matches ? 'instant' : 'smooth' });
}
function moveReview(step) { moveSlide(carousel, step); }
function schedule() {
  clearTimeout(timer);
  if (!playing || !inView || touching || dialog.open || document.hidden) return;
  timer = setTimeout(() => {moveReview(1); schedule();},5000);
}
function reviewPosition() {
  const {at, last} = position(carousel);
  document.querySelectorAll('.voice-progress i').forEach((dot,i) => {
    dot.classList.toggle('active', i >= at && i < at + carousel.children.length - last);
  });
  schedule();
}
function foodPosition() {
  one('#count').textContent = (position(plates).at + 1) + ' / ' + plates.children.length;
}
function setPlaying(enabled) {
  playing = enabled;
  play.classList.toggle('stopped', !playing);
  play.setAttribute('aria-label', playing ? '暫停輪播' : '播放輪播');
  schedule();
}
play.onclick = () => setPlaying(!playing);
motion.addEventListener('change', () => setPlaying(!motion.matches));
carousel.addEventListener('scroll', reviewPosition, { passive:true });
plates.addEventListener('scroll', foodPosition, { passive:true });
for (const track of [carousel,plates]) {
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      moveSlide(track,e.key === 'ArrowRight' ? 1 : -1);
    }
  });
}
carousel.addEventListener('pointerdown',()=>{touching=true;schedule();});
for (const type of ['pointerup','pointercancel']) addEventListener(type,()=>{if(touching){touching=false;schedule();}});
carousel.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))setPlaying(false);});
new IntersectionObserver(([entry])=>{inView=entry.intersectionRatio>=.25;schedule();},{threshold:[0,.25]}).observe(carousel);
new ResizeObserver(()=>{reviewPosition();foodPosition();}).observe(carousel);
addEventListener('resize',foodPosition);
document.addEventListener('visibilitychange',schedule);
dialog.addEventListener('close',schedule);
setPlaying(playing);
reviewPosition();
foodPosition();

function preparePoster() {
  const button = one('.zoomable');
  const pan = one('#dc .pan');
  const text = one('#transcript');
  const zoom = one('#zoom');
  function change(big) {
    button.classList.toggle('big',big);
    zoom.textContent = big ? '顯示全圖' : '放大細節';
    button.setAttribute('aria-label',zoom.textContent);
    pan.scrollLeft = big ? (pan.scrollWidth - pan.clientWidth) * .95 : 0;
    dialog.scrollTop = 0;
  }
  zoom.onclick = button.onclick = () => change(!button.classList.contains('big'));
  text.onclick = () => {
    const read = content.classList.toggle('read');
    text.textContent = read ? '查看回饋原圖' : '閱讀文字版';
    change(false);
  };
}
function addViewerControls(key, dish) {
  const size = dish ? plates.children.length : carousel.children.length;
  const prefix = dish ? 'dish' : 'review';
  const at = Number(key.slice(prefix.length));
  const controls = document.createElement('div');
  controls.className = 'pic-buttons viewer-tools';
  controls.innerHTML = '<button>‹ 上一張</button><span aria-live="polite"></span><button>下一張 ›</button>';
  controls.children[1].textContent = (at+1) + ' / ' + size;
  function advance(step) {
    const index = (at + size + step) % size;
    show(prefix + index);
    content.querySelector('.viewer-tools').children[step>0?2:0].focus({preventScroll:true});
  }
  controls.firstChild.onclick = () => advance(-1);
  controls.lastChild.onclick = () => advance(1);
  dialog.onkeydown = e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      advance(e.key === 'ArrowLeft' ? -1 : 1);
    }
  };
  content.prepend(controls);
}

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
  clearTimeout(timer);
  content.classList.remove('read');
  dialog.onkeydown = null;
  const dish = key.startsWith('dish');
  const review = key.startsWith('review');
  dialog.classList.toggle('wide', key === 'poster' || dish);
  dialog.classList.toggle('chat', review);
  one('#dt').textContent = key === 'poster' ? '三則店家回饋' : dish ? '餐點示意圖' : titles[key] || '店家回饋';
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
  if (key === 'poster') preparePoster();
  if (review || dish) addViewerControls(key, dish);
  if (image && key !== 'poster') {
    const link = document.createElement('a');
    link.href = image.src;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'enlarge';
    link.textContent = '另開原圖放大 ↗';
    image.after(link);
  }
  if (!dialog.open) dialog.showModal();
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
  if (b?.dataset.step) moveSlide(plates,Number(b.dataset.step));
});
function anchor() {
  if (location.hash === '#apply' && !dialog.open) show('callback');
  const el = document.getElementById(location.hash.slice(1));
  if (el?.tagName === 'DETAILS') el.open = true;
}
addEventListener('hashchange',anchor);
anchor();
