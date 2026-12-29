(() => {
  'use strict';
  // The four standalone articles hydrate first. Keep the original text and tools intact.
  const extras = document.getElementById('menu-supplement');
  function mount() {
    const entry = document.querySelector('.menu-topic .walk-entry');
    if (!entry || !extras) return;
    const tip = extras.querySelector('.pending-menu');
    const video = extras.querySelector('.clip-list');
    if (!video || !tip) return;
    const target = document.getElementById(location.hash.slice(1));
    const top = target?.getBoundingClientRect().top;
    entry.before(tip);
    entry.prepend(document.createTextNode('店家上線後，請'));
    const anchor = document.querySelector('#quick-add .walk-step') || entry;
    anchor.after(video);
    extras.remove();
    if (target && video.contains(target)) {
      video.scrollIntoView({block:'start',behavior:'instant'});
    } else if (target && top>=0 && top<innerHeight) {
      window.scrollBy({top:target.getBoundingClientRect().top-top,behavior:'instant'});
    }
  }
  // Allow the legacy page to finish its first render before adding sibling elements.
  if ('requestIdleCallback' in window) requestIdleCallback(mount,{timeout:600});
  else requestAnimationFrame(()=>requestAnimationFrame(mount));
})();
