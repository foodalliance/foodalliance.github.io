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
const aliases={37:"搬遷 搬店 遷址 換店面",38:"介紹朋友 推薦店家 推薦獎金 1000 家人開店 雲端廚房 轉介紹",2:"改價格 改價 修改價格 調價 改菜單價格",1:"抽成 多少錢 費率 成本 維護費",3:"借用 設備",6:"路邊攤 市場 夜市 餐車 早餐店",7:"忙不過來 一個人 營業時間",9:"申請多久 申請要多久 幾天 上架時間",10:"查進度 查詢進度 申請進度 申辦進度 查件 已送件 怎麼查進度 沒消息 已經送件 送件進度",11:"客服電話",13:"平板開通",14:"無統編 沒統編 沒有統一編號 個人戶",15:"籌備 試營運",16:"加盟 展店 第二家店 第二間店 開第二家 新增門市 加盟店 直營店 連鎖品牌 申請分店",18:"佣金 抽幾趴 抽多少",20:"解約 退租 停用 取消合作 違約金",22:"審核 退件 AML 洗錢防制",25:"賣光 缺貨 下架",26:"休假 放假 店休 關店",27:"忘記密碼 登不進去",28:"對帳 金額不對 少收到 入帳金額 少匯",36:"沒收到錢 未入帳 沒入帳 沒有入帳 沒收到款項 錢沒進來 沒收到款 沒收到匯款 雙週 雙周 匯款 收帳日 付款異常 撥款",29:"存摺 銀行",30:"統一編號",33:"歷史訂單",35:"登入後台 後台登入 網址 管理後台 登入商家後台"};
Object.assign(aliases,{
  10: aliases[10]+' 申請狀態 已申請 重填 重複申請',
  18: aliases[18]+' 外送抽成 自取抽成 趴數 %',
  1: aliases[1]+' 合作費用 手續費 上架費用 收費 申請費用 申辦費用 加入費用',
  5:'菜單還沒好 尚無菜單 沒有菜單 交菜單',
  15:aliases[15]+' 未開幕 開幕前',
  16:aliases[16]+' 開分店 分店申請 分店申辦 加開分店 總部代辦 總部送件',
  29:aliases[29]+' 換銀行 變更帳戶 更換帳戶 更換銀行帳戶',
  40:'申請資料 申辦資料 申請文件 申辦文件 文件清單 證件 申請要準備什麼 要準備哪些文件 需要哪些資料 需要什麼資料 申辦流程 申請流程 開店流程 加入UberEats 申請UberEats 如何加入 需要準備什麼資料 申請要準備什麼資料 申辦要準備什麼 申請需要哪些資料 申請需要哪些文件 申請需要準備哪些資料 申請需要準備什麼',
  41:'分店菜單 分店照片 沿用菜單 複製菜單 沿用照片 複製照片 分店複製菜單 分店沿用菜單',
  21:'填完表單 已填表 已經填表 已填申請表 留電話',
  37:aliases[37]+' 搬家 換地址 地址變更 變更地址 換地點',
  39:'盤店 換老闆 頂讓 換約 轉讓 接手店面 換負責人 負責人變更 變更負責人 改品牌 換品牌',
  42:'重新合作 恢復合作 解約後 重新加入 重新上線 重新申請 恢復營業 重新接單 再次合作 暫停營業'
});
const input=one('#faq-search');
const choose=one('#choose');
const groups=[...document.querySelectorAll('.topic')];
const tabs=[...document.querySelectorAll('[data-group]')];
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/統一編號/g,'統編')
  .replace(/臺/g,'台').replace(/沒有收到/g,'沒收到').replace(/[？?！!，、。\s]/g,'')
  .replace(/帐号|帳戶號碼/g,'帳號').replace(/申請條件|申辦資格/g,'申請資格');
const questions=[...document.querySelectorAll('.topic details')].map(el=>({
  el, index:normalize([el.closest('.topic').querySelector('h2').textContent,
    el.querySelector('summary').textContent, [...el.querySelectorAll('.reply p')].map(p=>p.textContent).join(' '),
    aliases[el.id.slice(9)]||''].join(' '))
}));
function filter(topic,query=''){
  const terms=query.trim().split(/\s+/).map(normalize).filter(Boolean);
  let count=0;
  for(const {el,index} of questions){
    const matches=(topic==='faq'||topic===el.parentElement.id)&&terms.every(t=>index.includes(t));
    el.hidden=!matches;
    if(!matches)el.open=false;
    if(matches)count++;
  }
  groups.forEach(group=>group.hidden=!group.querySelector('details:not([hidden])'));
  tabs.forEach(tab=>{
    if(tab.dataset.group===topic)tab.setAttribute('aria-current','true');
    else tab.removeAttribute('aria-current');
  });
  choose.value=topic;
  one('#results').textContent=terms.length?'搜尋結果・'+count+' 題':'';
  one('#none').hidden=count!==0;
  one('#clear').hidden=!query;
}
function search(){
  if(location.hash)history.replaceState(null,'',location.pathname+location.search);
  filter('faq',input.value);
}
input.addEventListener('input',search);
input.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.isComposing){
    input.blur();
    one('#answers').scrollIntoView();
  }
});
one('#clear').onclick=one('#reset').onclick=()=>{
  input.value='';
  search();
  input.focus();
  one('#faq').scrollIntoView();
};
function reveal(hash){
  if(hash==='#apply'){show('callback');return;}
  const target=document.getElementById(hash.slice(1)||'faq');
  if(!target)return;
  const topic=target.closest('.topic');
  if(!topic&&target.id!=='faq'&&target.id!=='home')return;
  input.value='';
  filter(topic?.id||'faq');
  if(target.matches('.topic details'))target.open=true;
  if(hash){
    const point=target===topic?one('.layout'):target;
    point.scrollIntoView();
    if(target.matches('.topic details'))target.querySelector('summary').focus({preventScroll:true});
  }
}
choose.onchange=()=>{
  const hash='#'+choose.value;
  if(hash===location.hash)reveal(hash);
  else location.hash=hash;
};
one('#answers').addEventListener('click',async e=>{
  const button=e.target.closest('.share');
  if(!button)return;
  const url=location.origin+location.pathname+'#'+button.closest('details').id;
  try{
    await navigator.clipboard.writeText(url);
    button.textContent='已複製連結';
    setTimeout(()=>button.textContent='複製此題連結',2200);
  }catch{
    let field=button.parentElement.querySelector('input');
    if(!field){
      field=document.createElement('input');
      field.readOnly=true;
      field.setAttribute('aria-label','請手動複製此題連結');
      button.after(field);
    }
    field.value=url;
    field.select();
    button.textContent='請手動複製';
  }
});
document.documentElement.classList.add('ready-faq');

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
