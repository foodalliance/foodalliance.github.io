// The owning component handles its toggle. This module keeps the disclosure
// and scroll behaviour consistent on the standalone and legacy layouts too.
(() => {
  const nav = document.querySelector('header #nav.td-nav');
  if (!nav) return;
  const head = nav.closest('header');
  const button = head.querySelector('[aria-controls="nav"]');
  const mobile = matchMedia('(max-width:1020px)');
  if (!button) return;
  const shut = () => {
    nav.querySelectorAll('details[open]').forEach(el => el.open = false);
    nav.scrollTop = 0;
  };
  const shared = head.hasAttribute('data-td-standalone');
  if (shared) {
    const open = on => {
      button.setAttribute('aria-expanded',String(on));
      button.setAttribute('aria-label',on ? '關閉選單' : '開啟選單');
      nav.classList.toggle('open',on);
      if (!on) shut();
    };
    button.addEventListener('click',()=>open(!nav.classList.contains('open')));
    const away = e => { if (!head.contains(e.target)) open(false); };
    for (const type of ['focusin','pointerdown']) document.addEventListener(type,away);
    nav.addEventListener('click',e=>{if (e.target.closest('a')) open(false);});
    mobile.addEventListener('change',()=>open(false));
    document.addEventListener('keydown',e=>{
      if (e.key!=='Escape') return;
      const current=nav.querySelector('details[open] details[open]')||nav.querySelector('details[open]');
      if(current){current.open=false;current.querySelector('summary')?.focus();}
      else if(nav.classList.contains('open')){open(false);button.focus();}
    });
  }
  nav.addEventListener('toggle', e => {
    const el = e.target;
    if (!(el instanceof HTMLDetailsElement)) return;
    if (!el.open) {
      el.querySelectorAll('details[open]').forEach(c=>c.open=false);
      return;
    }
    el.parentElement.querySelectorAll(':scope > details[open]').forEach(n=>{if(n!==el)n.open=false;});
    requestAnimationFrame(()=>{
      if (!el.open || !el.closest('.nav-links')) return;
      const box = mobile.matches ? nav : el.closest('.nav-links');
      const frame=box.getBoundingClientRect(), r=el.getBoundingClientRect();
      if (r.bottom>frame.bottom) box.scrollTop+=Math.min(r.bottom-frame.bottom+6,Math.max(0,r.top-frame.top));
    });
  },true);
  button.addEventListener('click',()=>{nav.scrollTop=0;});
  // Only log the outbound choice. Do not track form content or generate a lead.
  // The C2 homepage already owns its data-form="google" signal.
  document.addEventListener('click', e => {
    const a=e.target.closest('a[href]');
    if (!a || a.href!=='https://forms.gle/Rm3iXWisgww64oft7') return;
    if (a.dataset.form==='google' && document.getElementById('voice-list')) return;
    const key=location.pathname.replace(/-a1\/$/,'/');
    const point=key.endsWith('/blog/new-branch/') ? 'branch' :
      /\/(apply|getting-started)\/$/.test(key) ? 'apply' : 'article';
    const layer=window.dataLayer||(window.dataLayer=[]);
    if (typeof layer.push==='function') layer.push({event:'click_google_form',cta_location:point});
  });
})();
