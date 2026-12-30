'use strict';
const one = selector => document.querySelector(selector);
const nav = one('#nav');
const toggle = one('#toggle');
const dialog = one('dialog');
const content = one('#dc');
const carousel = one('#voice-list');
const mobile = matchMedia('(max-width:1020px)');

let dialogSource='direct';
function placement(el){
 if(!el) return 'direct';
 if(el.closest('dialog')) return dialogSource;
 if(el.closest('header')) return 'header';
 if(el.closest('.hero')) return 'hero';
 return el.closest('section[id]')?.id || 'other';
}
function signal(event,intent,source) {
  const data={event,page_variant:'C2',cta_location:source || (event==='page_view'?'home':dialogSource),line_intent:intent||null};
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
  const ready = one('#ready');
  const note = one('#callback-note');
  const details = one('#callback-details');
  const status = ready.querySelector('[role=status]');
  const manual = one('#manual-copy');
  const copy = one('#copy');
  // A personal note belongs to this dialog. Never regenerate it from the four contact fields.
  function resetCopy() {
    status.textContent = '';
    manual.value = '';
    manual.hidden = true;
  }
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
    details.textContent = [
      read('shop')+'（'+read('district')+'）',
      '聯絡人：'+read('contact'),
      '手機：'+read('phone')
    ].join('\n');
    resetCopy();
    form.hidden = true;
    ready.hidden = false;
    dialog.scrollTop = 0;
    note.focus({preventScroll:true});
    note.setSelectionRange(note.value.length,note.value.length);
  });
  one('#revise').onclick = () => {
    ready.hidden = true;
    form.hidden = false;
    resetCopy();
    dialog.scrollTop = 0;
    form.querySelector('input').focus({preventScroll:true});
  };
  note.addEventListener('input',resetCopy);
  const message = () => [note.value.trim() || note.defaultValue,details.textContent].join('\n');
  copy.addEventListener('click', async () => {
    const value = message();
    const current = () => ready.isConnected && !ready.hidden && value === message();
    try {
      await navigator.clipboard.writeText(value);
      if (!current()) return;
      resetCopy();
      status.textContent = '已複製留言與聯絡資料，請在 LINE 貼上並傳送給專員。';
      signal('copy_callback_message');
    } catch {
      if (!current()) return;
      manual.value = value;
      manual.hidden = false;
      manual.focus();
      manual.select();
      status.textContent = '請長按下方完整訊息複製，再貼到 LINE 傳送。';
    }
  });
}
function show(key) {
  const template = document.getElementById(key);
  if (!(template instanceof HTMLTemplateElement)) return;
  const titles = { callback:'請專員回電', proof:'LINE 好友人數', stock:'調整餐點供應狀態', hours:'午餐、晚餐分開接單', holiday:'指定日期全天休息' };
  clearTimeout(timer);
  content.classList.remove('read');
  dialog.onkeydown = null;
  const dish = key.startsWith('dish');
  const review = key.startsWith('review');
  const op = ['stock','hours','holiday'].includes(key); dialog.classList.toggle('operation',op); dialog.classList.toggle('wide', key === 'poster' || dish || op);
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
  if(op) setupOperation(key,image);
  else if (image && key !== 'poster') {
    const link=document.createElement("button");
    link.className='enlarge';
    link.textContent='放大細節';
    link.onclick=()=>{const big=image.classList.toggle('large-view');link.textContent=big?'顯示全圖':'放大細節'};
    image.before(link);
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
  if (a?.dataset.line) signal('click_line',a.dataset.line,a.closest('#ready')?'callback':placement(a));
  if (a?.dataset.form==='google') signal('click_google_form',null,placement(a));
  if (a?.protocol === 'tel:') signal('click_phone',null,placement(a));
  if (b?.dataset.open){dialogSource=placement(b);show(b.dataset.open);}
  if (b?.dataset.move) moveReview(Number(b.dataset.move));
  if (b?.dataset.step) moveSlide(plates,Number(b.dataset.step));
});
function anchor() {
  if (location.hash === '#apply' && !dialog.open) {dialogSource='apply_anchor';show('callback');}
  const el = document.getElementById(location.hash.slice(1));
  if (el?.tagName === 'DETAILS') el.open = true;
}
addEventListener('hashchange',anchor);
anchor();
function setupOperation(key,image){
  const info={
   stock:['找到賣完的餐點，從右側的供應狀態選單調整。',[.84,.1]],
   hours:['在「營業時段」選好日期，按「新增菜單供應時段」，分別填上午餐和晚餐的時間。',[.80,.52]],
   holiday:['選「假日營業時間」，逐日新增休假日期，選「全天休息」（部分版本為「全日未營業」），再按「儲存」。',[.57,.06]]
  };
  const [tip,focusAt]=info[key];
  const pane=document.createElement('div');
  pane.className='op-frame';
  pane.tabIndex=0;
  pane.setAttribute('role','region');
  pane.setAttribute('aria-label','設定截圖，放大後可捲動查看');
  const help=document.createElement('p');help.textContent=tip;
  const tools=document.createElement('div');tools.className='op-tools';
  const hint=document.createElement('span');hint.textContent='畫面僅示範設定位置';
  const zoom=document.createElement('button');zoom.type='button';zoom.textContent='放大細節';
  zoom.setAttribute('aria-pressed','false');
  function resize(){
    const big=pane.classList.toggle('zoomed');
    zoom.textContent=big?'顯示全圖':'放大細節';
    zoom.setAttribute('aria-pressed',String(big));
    hint.textContent=big?'可捲動查看細節':'畫面僅示範設定位置';
    pane.scrollLeft=big?focusAt[0]*pane.scrollWidth-pane.clientWidth/2:0;
    pane.scrollTop=big?focusAt[1]*pane.scrollHeight-pane.clientHeight/2:0;
  }
  zoom.addEventListener('click',resize);image.addEventListener('click',resize);
  pane.append(image);tools.append(hint,zoom);content.replaceChildren(help,tools,pane);
  const note=document.createElement('small');
  note.className='op-warning';
  const guidance={stock:'單品售完只要調整該品項，補貨後再恢復供應。',hours:'每週固定午休請分段設定營業時間。',holiday:'開幕延期先請原申辦專員確認上線時間。已上線且確定無法接單的日期，請預先設定休假。'};
  note.textContent=guidance[key]+(key==='stock'?'':'營業中臨時無法接單時，才短暫使用「暫停接單」。暫停會影響上線率，已接的訂單仍須處理。');
  content.append(note);
}
