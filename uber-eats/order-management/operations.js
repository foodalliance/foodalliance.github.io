'use strict';
// This tutorial has its own static article, with the same navigation and image controls as the other guides.
(() => {
 const $ = selector => document.querySelector(selector);
 const toggle = $('.nav-toggle'), nav = $('#nav'), toc = $('.lesson-toggle'), list = $('#lesson-list');
 const dialog = $('.image-dialog'), viewport = $('.image-viewport'), zoom = $('.image-enlarge'), detail = $('.image-tools button');
 const lessons = [...list.querySelectorAll('a')].map(link => ({link, section: $(link.hash)}));
 function menu(open) {
   nav.classList.toggle('open', open);
   toggle.setAttribute('aria-expanded', open);
   toggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
   if (!open) nav.querySelectorAll('details[open]').forEach(d => d.open = false);
 }
 function index(open) {
   list.classList.toggle('expanded', open);
   toc.setAttribute('aria-expanded', open);
 }
 toggle.onclick = () => menu(!nav.classList.contains('open'));
 toc.onclick = () => index(!list.classList.contains('expanded'));
 function dismiss(event) {
   if (!event.target.closest('.lesson-index')) index(false);
   if (!event.target.closest('#nav,.nav-toggle')) menu(false);
 }
 document.addEventListener('focusin', dismiss);
 document.addEventListener('click', event => {
   dismiss(event);
   const link = event.target.closest('a');
   if (!link) return;
   menu(false);
   index(false);
   if (link.dataset.line && typeof window.dataLayer?.push === 'function')
     window.dataLayer.push({event:'click_line',line_intent:link.dataset.line});
 });
 if (!window.dataLayer) window.dataLayer = [];
 document.addEventListener('keydown', e => {
   if (e.key !== 'Escape' || dialog.open) return;
   if (list.classList.contains('expanded')) toc.focus();
   if (nav.classList.contains('open')) toggle.focus();
   else nav.querySelector('details[open] > summary')?.focus();
   index(false); menu(false);
 });
 matchMedia('(max-width:860px)').addEventListener('change', () => {menu(false);index(false)});
 let current, pending = false;
 function sync() {
   pending = false;
   const top = $('.site-header').offsetHeight + toc.offsetHeight + 45;
   let next = lessons[0];
   for (const lesson of lessons) if (lesson.section.getBoundingClientRect().top <= top) next = lesson;
   if (current === next) return;
   current = next;
   lessons.forEach(({link}) => link.removeAttribute('aria-current'));
   next.link.setAttribute('aria-current','location');
   toc.querySelector('strong').textContent = next.link.textContent.replace(/^(\d+)/,'$1　');
 }
 function schedule() {
   if (!pending) {pending = true; requestAnimationFrame(sync)}
 }
 ['load','resize','scroll','hashchange','pageshow'].forEach(name => window.addEventListener(name,schedule,{passive:true}));
 sync();
 function magnify(on, x=0.5, y=0.5) {
   zoom.classList.toggle('zoomed',on);
   detail.textContent = on ? '縮小圖片' : '放大細節';
   zoom.setAttribute('aria-label',on ? '點圖縮小' : '點圖放大細節');
   viewport.scrollLeft = on ? x * zoom.offsetWidth - viewport.clientWidth / 2 : 0;
   viewport.scrollTop = on ? y * zoom.offsetHeight - viewport.clientHeight / 2 : 0;
 }
 document.querySelectorAll('.tutorial-image,.tool-device').forEach(trigger => {
   trigger.onclick = () => {
     const original = trigger.querySelector('img'), img = new Image();
     const title = trigger.getAttribute('aria-label').replace(/^放大/,'');
     $('#image-title').textContent = title;
     img.alt = title + '原始截圖';
     img.src = original.currentSrc || original.src;
     const annotated = trigger.querySelector('.marked');
     if (annotated) {
       const copy = annotated.cloneNode(true);
       copy.querySelector('img').replaceWith(img);
       zoom.replaceChildren(copy);
     } else zoom.replaceChildren(img);
     $('.image-tools p').textContent = original.alt;
     dialog.showModal();
     magnify(false);
   };
 });
 detail.onclick = () => magnify(!zoom.classList.contains('zoomed'));
 zoom.onclick = e => {
   const box = zoom.getBoundingClientRect();
   magnify(!zoom.classList.contains('zoomed'),e.detail ? (e.clientX-box.left)/box.width : .5,e.detail ? (e.clientY-box.top)/box.height : .5);
 };
 $('.image-head button').onclick = () => dialog.close();
 dialog.onclick = e => {if (e.target === dialog) dialog.close()};
})();
