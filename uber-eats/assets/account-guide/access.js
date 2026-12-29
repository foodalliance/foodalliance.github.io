(() => {
  'use strict';
  const get = s => document.querySelector(s);
  const tools = get('#access-tools');
  if (!tools) return;
  function showStep() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !target.matches('[data-step]')) return;
    const box = target.closest('details');
    if (box) box.open = true;
    requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
  }
  function step(el,id) {
    if(!el) return;
    el.id=id;
    el.dataset.step='';
  }
  function security() {
    const help = get('.ts #help');
    const transfer = get('#change-device');
    const cards = Array.from(help.querySelectorAll(':scope > details'));
    const sms = cards.find(a=>a.querySelector('summary').textContent.includes('收不到登入驗證碼'));
    if (!transfer || !sms) return;
    step(sms,'sms');
    const old = document.createElement('details');
    const heading = sms.querySelector('summary').cloneNode(true);
    heading.firstChild.textContent='換新手機，舊手機還能登入';
    old.append(heading,transfer);
    step(transfer,'change-device');
    step(old,'new-phone');
    help.querySelector('h2').after(sms,old);
    const lost = cards.find(a=>a.querySelector('summary').textContent.includes('舊手機不在身邊'));
    step(lost,'lost-phone');
    get('.ts-intro>p').textContent='用自己的手機設定帳戶安全。若已收到商家後台寄來的設定信，可直接從信件開始。';
    get('.ts-routes').after(tools.querySelector('.code-protect'));
    
    const reset=help.querySelector('a[href="/uber-eats/backend/#help"]');
    if(reset)reset.href='/uber-eats/backend/#manager-password';
  }
  function guide(page) {
    const backend = page==='backend';
    const intro=get('.tutorial-title p');
    intro.textContent=backend?'用簽約或受邀的信箱登入，管理菜單、查帳款，也能幫店員重設接單密碼。':'準備店內 Wi-Fi 密碼和接單帳號。登入後先確認門市和營業狀態，再開始接單。';
    const options=tools.querySelector('.login-options');
    options.firstElementChild.className='btn';
    get('.learn-actions').replaceChildren(...options.children);
    get('.tutorial-hero').after(tools.querySelector('.access-links'));
    if (backend) {
      get('#help .lesson-heading').after(tools.querySelector('#password-help'));
      const detail = Array.from(document.querySelectorAll('#help details')).find(el=>el.querySelector('summary').textContent.includes('忘記後台密碼'));
      step(detail,'manager-password');
      if(detail){
        const link=get('#sign-in a[href^="https://restaurant.uber.com"]').cloneNode(true);
        link.className='recover-link';
        detail.append(link);
      }
      get('#users li:nth-child(2) p').textContent='找「Uber Eats 訂單管理工具」或「Uber Eats 接單平台」（部分畫面稱「餐廳控制台」），核對分店和接單帳號。請勿重設下方管理人員的帳號。';
      const edit=get('#features a[href="/uber-eats/menu/#menu"]');
      if(edit)edit.href='/uber-eats/menu-editing/#prices';
      const setup=get('#setup ul li:last-child span');
      if(setup && setup.textContent.includes('先修正差異')){
        const note=document.createElement('p');
        note.className='lesson-hint';
        note.textContent='新店或分店還在申辦中？菜單請交給承辦專員提交，不用自行在後台建檔。';
        const last=setup.lastChild;
        if(last.nodeType===3)last.nodeValue=last.nodeValue.replace('先修正差異，再通知現場同事準備接單。','若與送件內容不同，請先跟承辦專員確認。');
        get('#setup ul').after(note);
      }
    } else {
      const backup=tools.querySelector('#backup');
      step(backup,'backup');
      get('#login').append(backup);
      get('#activate').append(tools.querySelector('.support-steps'));
      get('#first-order .lesson-split').after(tools.querySelector('#tablet-videos'));
    }
  }
  function mount(){
    const root=get('#root');
    if(!root)return;
    const page=root.dataset.page;
    const target=document.getElementById(location.hash.slice(1));
    const top=target?.getBoundingClientRect().top;
    if(page==='twoStep')security();
    else if(page==='backend'||page==='frontdesk')guide(page);
    tools.remove();
    if(target?.isConnected && !target.hasAttribute('data-step') && top>=0 && top<innerHeight) {
      window.scrollBy({top:target.getBoundingClientRect().top-top,behavior:'instant'});
    }
    showStep();
    addEventListener('hashchange',showStep);
    document.addEventListener('click',e=>{
      const a=e.target.closest('a');
      if(a && a.hash && a.hash===location.hash && a.pathname===location.pathname && a.origin===location.origin)showStep();
    });
  }
  // Let the article hydrate first to retain its image viewer, navigation and contact actions.
  if ('requestIdleCallback' in window) requestIdleCallback(mount,{timeout:320});
  else requestAnimationFrame(()=>requestAnimationFrame(mount));
})();
