(() => {
  'use strict';
  // No YouTube request is needed until the visitor activates a specific video.
  let active;
  const icons = [
    '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/>',
    '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M12 18v3M8 21h8"/>'
  ];
  const triangle = '<path fill="currentColor" d="M8 5.8v12.4c0 .9.9 1.4 1.7.9l9.3-6.2c.7-.4.7-1.4 0-1.8L9.7 4.9c-.8-.5-1.7 0-1.7.9Z"/>';
  const external = '<a target="_blank" rel="noopener noreferrer">在 YouTube 觀看 ↗</a>';
  const controls = '<div class="clip-tools"><span>Uber Eats 商家頻道</span><button type="button" hidden>關閉影片 ×</button>'+external+'</div>';
  const panel = '<div class="clip-stage"></div>'+controls;
  function readLink(a) {
    return {url:a.href, id:new URL(a.href).pathname.slice(1),time:a.querySelector('small').textContent};
  }
  function fallback(el,video) {
    el.href=video.url;
    el.setAttribute('aria-label','在 YouTube 觀看'+video.name+'影片（另開視窗）');
  }
  function player(watch,reset) {
    const stage=watch.querySelector('.clip-stage'), box=watch.querySelector('.clip-tools');
    const close=box.querySelector('button'), credit=box.querySelector('span'), link=box.querySelector('a');
    let trigger,frame;
    function stop() {
      if (!frame) return;
      frame.remove();
      stage.querySelector('.clip-loading')?.remove();
      frame=active=null;
      close.hidden=true;
      credit.hidden=false;
      reset(trigger);
    }
    close.onclick=()=>{stop();trigger.focus({preventScroll:true})};
    function start(video,button) {
      const before=button.getBoundingClientRect().top;
      if (active) active();
      const delta=button.getBoundingClientRect().top-before;
      if (Math.abs(delta)>1) window.scrollBy({top:delta,behavior:'instant'});
      trigger=button;
      active=stop;
      fallback(link,video);
      credit.hidden=true;
      close.hidden=false;
      const loading=document.createElement('span');
      loading.className='clip-loading';
      loading.setAttribute('role','status');
      loading.textContent='影片載入中…';
      frame=document.createElement('iframe');
      frame.title=video.name+'教學';
      frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen=true;
      frame.referrerPolicy='strict-origin-when-cross-origin';
      frame.src='https://www.youtube-nocookie.com/embed/'+video.id+'?autoplay=1&playsinline=1&rel=0';
      frame.onload=()=>loading.remove();
      stage.append(loading,frame);
      frame.focus({preventScroll:true});
    }
    return {start,stop,link};
  }
  function compact(watch) {
    const holder=document.createElement('div');
    holder.id=watch.id+'-player';
    holder.hidden=true;
    holder.innerHTML=panel;
    watch.append(holder);
    const media=player(holder,btn=>{
      btn.setAttribute('aria-expanded','false');
      holder.hidden=true;
    });
    watch.querySelectorAll(':scope > a').forEach(a=>{
      const video={...readLink(a),name:a.querySelector('b').textContent};
      const btn=document.createElement('button');
      btn.type='button';
      btn.className='clip-choice';
      btn.setAttribute('aria-controls',holder.id);
      btn.setAttribute('aria-expanded','false');
      btn.setAttribute('aria-label','播放'+video.name+'影片，'+video.time);
      btn.replaceChildren(...a.childNodes);
      btn.querySelector('small').insertAdjacentHTML('beforebegin','<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="currentColor" fill="none" stroke-width="1.7"/><g transform="translate(2 2) scale(.83)">'+triangle+'</g></svg>');
      btn.onclick=()=>{
        if(btn.getAttribute('aria-expanded')==='true'){media.stop();return}
        media.stop();
        holder.hidden=false;
        btn.setAttribute('aria-expanded','true');
        media.start(video,btn);
        if(holder.getBoundingClientRect().bottom>innerHeight)holder.scrollIntoView({block:'nearest',behavior:'instant'});
      };
      a.replaceWith(btn);
    });
  }
  function deviceWatch(watch,chatSteps) {
    const chat=!!chatSteps;
    const lesson=watch.closest('.lesson');
    const weekly=lesson?.id==='hours';
    const topic=chat?'聯絡商家客服':weekly?'設定每週營業時間':'設定臨時店休';
    const title=chat?'聯絡商家<br>線上客服':weekly?'設定每週<br>營業時間':'指定日期<br>設定店休';
    const id=(chat?'chat':lesson.id)+'-player';
    const videos=Array.from(watch.querySelectorAll('.watch-links a'),a=>({...readLink(a),name:a.querySelector('span').textContent+topic}));
    const graphic=chat?'<span class="dialog-art"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 4h14q2 0 2 2v10q0 2-2 2H9l-5 4v-4q-1 0-1-2V6q0-2 2-2ZM7 9h10M7 13h6"/></svg><span></span></span>':
      '<img alt="" loading="lazy" decoding="async"><span class="clip-calendar"><b>假日營業時間</b><span>選擇日期</span><i>✓</i> 全天休息</span>';
    const picker=videos.map((v,i)=>'<button type="button" aria-controls="'+id+'"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">'+icons[i]+'</svg>'+(i?'商家管理後台':'平板／接單前台')+'</button>').join('');
    watch.innerHTML='<div class="device-pick" role="group" aria-label="'+topic+'影片，選擇使用裝置">'+picker+'</div><div id="'+id+'">'+(chat?'<div class="chat-steps" aria-live="polite"></div>':'')+panel+'</div>';
    const cover=document.createElement('button');
    cover.type='button';cover.className='cover';
    cover.innerHTML='<span class="clip-label" aria-hidden="true"><small></small>'+title+'</span><span class="clip-screen" aria-hidden="true">'+graphic+'</span><span class="clip-play" aria-hidden="true"><svg viewBox="0 0 24 24">'+triangle+'</svg></span><span class="clip-time"></span>';
    watch.querySelector('.clip-stage').append(cover);
    const buttons=watch.querySelectorAll('.device-pick button'), media=player(watch,()=>cover.hidden=false);
    let selected;
    function choose(i) {
      if(selected===i)return;
      media.stop();selected=i;
      const v=videos[i];
      buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
      fallback(media.link,v);
      cover.dataset.device=i;
      cover.setAttribute('aria-label','播放'+v.name+'影片，'+Number(v.time.split(':')[1])+' 秒');
      cover.querySelector('small').textContent=i?'商家管理後台':'平板接單前台';
      cover.querySelector('.clip-time').textContent=v.time;
      if(chat){
        cover.querySelector('.dialog-art span').textContent=i?'右下角訊息圖示':'客服聊天';
        watch.querySelector('.chat-steps').replaceChildren(...Array.from(chatSteps[i].childNodes,n=>n.cloneNode(true)));
      }else{
        const img=cover.querySelector('img');
        img.hidden=!weekly&&i===1;
        if(!img.hidden)img.src=i?'/uber-eats/assets/images/menu/brunch/hours.webp':lesson.querySelector('.tutorial-image img').src;
      }
    }
    buttons.forEach((btn,i)=>btn.onclick=()=>choose(i));
    cover.onclick=()=>{media.start(videos[selected],cover);cover.hidden=true};
    choose(0);
  }
  document.querySelectorAll('.lesson-lead .watch').forEach(w=>deviceWatch(w));
  document.querySelectorAll('.clip-list').forEach(compact);
  // The legacy contact article hydrates its navigation and tracking. Keep both original paths for print and no-script readers.
  const tpl=document.querySelector('#chat-lessons');
  function insertChat(attempt=0) {
    // The article emits this event from its first React effect. Load alone can precede hydration.
    // Only read the existing signal. If scripts are blocked, keep the static paths available.
    if(!window.dataLayer?.some?.(item=>item?.event==='merchant_article_view') && attempt<50){
      setTimeout(()=>insertChat(attempt+1),40);
      return;
    }
    const dl=document.querySelector('#chat + dl'),steps=dl?.querySelectorAll('dd');
    if(steps?.length!==2)return;
    const watch=tpl.content.firstElementChild.cloneNode(true);
    deviceWatch(watch,steps);
    const target=document.getElementById(location.hash.slice(1));
    const top=target?.getBoundingClientRect().top;
    dl.hidden=true;
    dl.after(watch);
    const date=document.querySelector('.short-meta time');
    if(date){date.dateTime='2026-12-29';date.lastChild.nodeValue='2026.12.29'}
    if(target&&top>=0&&top<innerHeight)window.scrollBy({top:target.getBoundingClientRect().top-top,behavior:'instant'});
  }
  if(tpl)window.addEventListener('load',()=>insertChat(),{once:true});
  window.addEventListener('pagehide',()=>active?.());
})();
