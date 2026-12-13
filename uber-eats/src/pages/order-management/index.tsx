import {useEffect, useRef, useState} from 'react';
import {
 CalendarDays, CalendarOff, Check, ChevronDown, ChevronRight, Clock3, History, Link2,
 Plus, Settings, ShoppingBag, Tablet, Timer, Utensils
} from 'lucide-react';
import {pages,url} from '../../site';
import {LessonGuide, TutorialImage, type Lesson} from '../../shared/tutorial';

const folder='frontdesk/operations/';
const shortcuts=[
 {id:'hours',label:'改營業時間',icon:Clock3},
 {id:'holiday',label:'設定店休',icon:CalendarOff},
 {id:'availability',label:'售完與補貨',icon:Utensils},
 {id:'history',label:'查今日訂單',icon:History}
];

function HoursPath({holiday=false}:{holiday?:boolean}){
 return <p className="operation-path"><Settings size={19} aria-hidden="true"/>設定
  <ChevronRight aria-label="接著選" size={15}/>商店營業時間
  <ChevronRight aria-label="接著選" size={15}/><b>{holiday?'假日營業時間':'菜單時段'}</b>
 </p>
}

function CopyLesson({lesson}:{lesson:Lesson}){
 const [result,show]=useState<'idle'|'copied'|'manual'>('idle');
 const field=useRef<HTMLInputElement>(null);
 const link=()=>new URL(url('operations',lesson.id),window.location.origin).href;
 useEffect(()=>{
  if(result==='copied'){
   const timer=window.setTimeout(()=>show('idle'),2200);
   return ()=>window.clearTimeout(timer);
  }
  if(result==='manual'){field.current?.focus();field.current?.select()}
 },[result]);
 async function copy(){
  try{await navigator.clipboard.writeText(link());show('copied')}
  catch{show('manual')}
 }
 return <div className="copy-lesson">
  <button type="button" title="複製這一段的連結" aria-label={'複製「'+lesson.short+'」的連結'} onClick={copy}>
   {result==='copied'?<Check size={18}/>:<Link2 size={18}/>}<span>複製連結</span>
  </button>
  <span role="status">{result==='copied'&&'已複製連結'}</span>
  {result==='manual'&&<label>請長按複製連結<input ref={field} readOnly value={link()} onFocus={e=>e.target.select()} onBlur={()=>show('idle')} onKeyDown={e=>{if(e.key==='Escape')e.currentTarget.blur()}}/></label>}
 </div>
}

const lessons:Lesson[]=[
 {id:'hours',short:'修改營業時間',heading:'修改每週營業時間',body:<>
   <HoursPath/>
   <div className="lesson-split">
    <ol className="how-to">
     <li><strong>開啟要修改的菜單</strong><p>點接單畫面左側的齒輪，進入「商店營業時間」。選「菜單時段」，再點要調整的菜單。</p></li>
     <li><strong>勾選營業日，設定開店和打烊時間</strong><p>每週一固定公休，就把星期一從供應日移除。若有午餐、晚餐兩份菜單，兩份都要核對。</p></li>
     <li><strong>儲存後核對時段</strong><p>回到菜單時段，確認星期和時間都正確。若畫面顯示 AM、PM，記得分清楚上午和下午。</p></li>
    </ol>
    <TutorialImage file={folder+'weekly-hours.jpg'} focus={[.79,.32]} caption="菜單時段與營業日" alt="先在左側選菜單，再到右側選星期、供應時間和結束時間。下方可新增菜單供應時段。"/>
   </div>
   <aside className="lesson-note"><Clock3 size={21}/><p><b>午休兩小時怎麼設？</b>午餐填 11:00–14:00，再按「新增菜單供應時段」填 16:00–20:00。只休下週一？改用<a href="#holiday">假日營業時間</a>，就能保留每週固定的營業時間。</p></aside>
  </>},
 {id:'holiday',short:'設定與取消店休',heading:'設定與取消全日店休',body:<>
   <HoursPath holiday/>
   <div className="holiday-key"><CalendarDays size={24}/><div><small>指定日期整天店休</small><strong>選日期 → 全日未營業 → 儲存</strong></div></div>
   <div className="lesson-split">
    <div>
     <h3>只休下週一，怎麼設？</h3>
     <p>點「＋新增」，選下週一的日期，勾選<b className="holiday-label">「全日未營業」</b>，再按「儲存」。圖中第一列的「全天休息」就是這個選項。</p>
     <p>連休幾天就逐日新增。畫面上的起訖時間代表當天的<b>營業時段</b>。整天店休不用填時間，也不用改每週的<a href="#hours">菜單時段</a>。</p>
    </div>
    <TutorialImage file={folder+'holiday-hours.jpg'} focus={[.76,.28]} caption="設定或取消全日店休" alt="第一列日期旁勾選「全天休息」代表整天店休。要取消時，點該日期那一列最右側的「×」，再按下方的「儲存」。"/>
   </div>
   <h3>中午設了店休，晚上想開店？</h3>
   <p>準備好接單後，回到「假日營業時間」，找到<b>今天的日期</b>，點那一列最右側的「×」，<b>刪除今天的店休設定</b>，再按「儲存」。其他日期的店休設定保留即可。</p>
   <aside className="lesson-note"><Clock3 size={21}/><p><b>晚上能不能接單，還要看菜單。</b>回到前台，確認顯示「營業中」，再核對<a href="#hours">菜單供應時段</a>。如果店裡只有 10:00–14:00 的午餐菜單，晚上即使顯示營業中，客人也沒有餐點可選。</p></aside>
  </>},
 {id:'availability',short:'售完與恢復供應',heading:'餐點售完或補貨，怎麼改？',body:<>
   <p className="operation-path"><Utensils size={18}/>價目表<ChevronRight aria-label="接著選" size={15}/>找到餐點<ChevronRight aria-label="接著選" size={15}/><b>點右側供應狀態</b></p>
   <p>點平板左側的<b>刀叉圖示</b>。畫面可能寫「品項供應情況」或「餐點供應情況」。搜尋餐點名稱，點右邊的「供應中」或「有庫存」，選擇售完多久，再按「確認」。</p>
   <div className="lesson-split">
    <dl className="status-list stock-list">
     <div><dt className="unavailable">本日售完</dt><dd>今天的雞腿賣光，明天會補貨。選「本日售完」或「本日已售完」，隔天會自動恢復供應。</dd></div>
     <div><dt>已永久售完</dt><dd>缺貨好幾天，還不知道何時到貨。這個選項會持續停售，補貨後需手動恢復。</dd></div>
     <div><dt className="available">供應中</dt><dd>下午又補到雞腿了？從「已售完」清單找到雞腿，點右側狀態，改回「有庫存」或「供應中」並確認。</dd></div>
    </dl>
    <TutorialImage file={folder+'stock-options.jpg'} focus={[.5,.5]} caption="選擇售完期限或恢復供應" alt="狀態選單依序為有庫存、本日售完、已永久售完。圖中勾選的是持續停售，若只缺貨一天請選中間那項。"/>
   </div>
   <aside className="lesson-note"><ShoppingBag size={21}/><p><b>已經有人點了才發現賣完？</b>打開那筆訂單，點右上「管理訂單」→「商品已售完」，勾選缺貨餐點和停售時間，確認後留意顧客回覆。若無法操作，請從該筆訂單聯絡顧客。只改價目表不會處理已接的訂單。</p></aside>
   <a className="topic-arrow" href={url('menu','menu')}>要改售價、換照片？看後台菜單圖解<span aria-hidden="true">→</span></a>
  </>},
 {id:'history',short:'查當日訂單紀錄',heading:'快速查看當日訂單紀錄',body:<>
   <p className="operation-path"><History size={20}/>訂單紀錄<ChevronRight aria-label="接著選" size={15}/>今天的日期<ChevronRight aria-label="接著選" size={15}/><b>所有訂單</b></p>
   <p>在接單畫面點左側<b>購物袋下方的時鐘圖示</b>。找不到圖示時，點左上角「☰」展開選單，選「訂單紀錄」（部分版本寫作「訂單記錄」）。</p>
   <TutorialImage file={folder+'orders-summary.png'} caption="日期、訂單數和銷售額" alt="左上綠框可選日期與訂單類別，右上綠框是當日訂單數和銷售額。圖中示範當天共 7 筆，銷售額 1,478 元。"/>
   <ol className="how-to">
    <li><strong>看今天做了幾單</strong><p>點左上日期選今天，類別選「所有訂單」。右上角顯示訂單筆數與銷售額。想看實際撥款，請到<a href={url('backend','features')}>商家後台查付款明細</a>。</p></li>
    <li><strong>找剛送出的某一筆</strong><p>往下看「外送中」或「已完成」，用訂單編號和時間核對。若只看到部分訂單，先檢查日期和篩選條件。</p></li>
   </ol>
   <p className="lesson-hint">還在備餐或等外送夥伴取餐？回到左側「訂單」看「準備中」和「已備妥」。預約單則到「已排定的訂單」查看。</p>
  </>},
 {id:'busy',short:'忙碌或暫停接單',heading:'尖峰時段，忙碌還是暫停？',body:<>
   <p>點右上角的<b>「營業中」</b>，依廚房現在能不能再接單，選擇「忙碌」或「暫停」。兩者都要繼續處理手上已接的訂單。</p>
   <div className="mode-choices">
    <div>
     <h3>還能接單，選「忙碌」</h3>
     <p>選擇多留 10、20 或 30 分鐘，按「更新準備時間」。接下來一小時內的新訂單就會多出備餐時間。</p>
     <TutorialImage file={folder+'busy.jpg'} focus={[.5,.5]} caption="延長新訂單備餐時間" alt="忙碌模式可增加 10、20 或 30 分鐘。圖中選擇多 20 分鐘，按下方的「更新準備時間」。"/>
     <p><b>提早忙完了？</b>再點右上角的營業狀態，改選「開啟」，恢復平常的備餐時間。</p>
    </div>
    <div>
     <h3>接不下了，選「暫停」</h3>
     <p>選擇要暫停多久，按「暫停接受新訂單」。確認畫面上方出現暫停提示，平板保持開機和連線。</p>
     <TutorialImage file={folder+'pause.jpg'} focus={[.5,.5]} caption="選擇暫停接單時間" alt="在選擇暫停時間的畫面勾選時長，再按下方暫停按鈕。範例選擇 30 分鐘。"/>
     <p><b>準備好接單了？</b>點畫面上方桃紅色提示，再按「恢復接單」，確認已回到「營業中」。</p>
    </div>
   </div>
   <aside className="lesson-note"><Timer size={22}/><p><b>只有一筆來不及？</b>開啟該筆訂單，從「管理訂單」選「訂單延遲」，每按一次「＋」可增加 5 分鐘，選好再更新。每筆只能更新一次，已配對外送夥伴就無法使用。</p></aside>
  </>},
 {id:'help',short:'通知與出單機',heading:'接單提示音和出單機怎麼設？',body:<>
   <div className="tutorial-help">
    <details><summary>有新訂單，平板卻沒響？<Plus/></summary>
     <div className="lesson-split">
      <p>先調高平板音量、關閉靜音，確認喇叭有聲音。回到接單前台，點左側齒輪「設定」→「聲音」，調整新訂單提醒音量，再確認「通知」設定。營業時保持接單畫面開啟。</p>
      <TutorialImage file={folder+'settings.png'} caption="設定中的通知與聲音" alt="接單前台的設定畫面中，商店營業時間下方有「通知」和「聲音」。"/>
     </div>
    </details>
    <details><summary>怎麼讓出單機自動印出小白單？<Plus/></summary>
     <div className="lesson-split">
      <p>先確認出單機為支援型號，在平板的藍牙設定完成配對。再回到接單前台，點「設定」→「電子明細列印」，選出單機並按「繼續」。點「測試列印電子明細」，確認印得出來後，開啟「自動列印」。</p>
      <TutorialImage file={folder+'printer.jpg'} caption="測試列印與自動列印" alt="選好印表機後，測試列印電子明細，再勾選自動列印。可在下方調整每筆列印份數。"/>
     </div>
    </details>
    <details><summary>已經到營業時間了，怎麼還沒辦法接單？<Plus/></summary>
     <p>確認 Wi-Fi、右上角的<a href={url('frontdesk','status')}>營業狀態</a>和今天的<a href="#hours">菜單時段</a>。若今天誤設了全日店休，請到<a href="#holiday">假日營業時間取消店休</a>。若由總部或 POS 系統管理菜單，先確認要在哪裡修改。新店還沒開通，可依照<a href={url('frontdesk','activate')}>平板開通教學聯絡客服</a>。</p>
    </details>
   </div>
   <p className="lesson-hint">圖例取自 Uber Eats 台灣商家平板教學。按鈕名稱會隨版本和門市設定略有不同，點圖片可以放大查看。</p>
  </>}
];

export default function OrderManagement(){
 return <div className="order-guide">
  <section className="tutorial-hero">
   <div className="wrap crumb" aria-label="導覽路徑"><a href={url('home')}>申辦首頁</a><span aria-hidden="true">／</span><a href={url('frontdesk')}>前台教學</a><span aria-hidden="true">／</span><span>接單操作</span></div>
   <div className="wrap tutorial-top">
    <div className="tutorial-title">
     <span className="eyebrow"><Tablet size={22}/>Uber Eats Orders</span>
     <h1>接單前台<br/><span>常用功能圖解</span></h1>
     <div className="operation-jumps" role="navigation" aria-label="常用功能快速前往">
      {shortcuts.map(item=><a key={item.id} href={'#'+item.id}><item.icon size={21}/>{item.label}<ChevronDown size={17}/></a>)}
     </div>
     <p>第一次用平板？<a href={url('frontdesk','login')}>先看登入與開通教學</a></p>
    </div>
    <div className="device-stage">
     <TutorialImage file={pages.operations.cover} caption="平板上的品項供應情況" device="operations" focus={[.81,.38]} alt="品項供應情況頁面。可用上方搜尋欄找餐點，點品項右邊的「有庫存」或「已售完」變更供應狀態。"/>
     <svg className="device-lines" viewBox="0 0 74 78" fill="none" aria-hidden="true"><path d="M12 31 18 7M32 42 55 18M42 62 68 56" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/></svg>
    </div>
   </div>
  </section>
  <LessonGuide lessons={lessons} next="backend" action={lesson=><CopyLesson lesson={lesson}/>}/>
 </div>
}
