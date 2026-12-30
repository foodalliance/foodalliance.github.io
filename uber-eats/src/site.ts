import settings from './settings.json';

export const {brand,signup,support,origin:ORIGIN,base:BASE}=settings;
export const LINE_URL=signup.line;
export const SUPPORT_PHONE=support.phone;
export const CONTACT_PHONE=signup.phone;
export const OPERATOR=brand.operator;
export const dial=(number:string)=>'tel:'+number.replace(/[^0-9+]/g,'');
export const PHONE_TIMES = ['皆可','上午','下午','晚上'] as const;
export const normalizePhone = (v:string) => v.trim().normalize('NFKC').replace(/[\s()-]/g,'').replace(/^\+8860?/, '0');
export const PHONE_RE = /^09\d{8}$/;
export const image = (name:string) => BASE + (name.startsWith('merchant-home/')?'assets/':'assets/images/') + name;
export const dishes = ['braised-pork-rice','bubble-tea','egg-sandwich','strawberry-croissant'];
// Only categories with published articles are shown in the navigation.
export const columnTopics = {
  opening:'開店與申辦', menu:'菜單設計', stores:'店型與案例', strategy:'外送經營策略', service:'客服與帳務', market:'餐飲市場觀察', news:'平台動態'
} as const;
export const articles = {
  takeover:{
    slug:'blog/store-takeover',label:'店面頂讓',section:'blog',topic:'opening',category:columnTopics.opening,
    headline:'店面頂讓，Uber\u00a0Eats 要重新申請嗎？',title:'店面頂讓後，Uber Eats 要重新申請嗎？換品牌前先確認',
    description:'接手店面後換了品牌或經營者，原址還能以新店名申請嗎？整理原店名、新品牌及預計開店日，開幕前先請申辦專員確認適合的方式。',
    cover:'hero/burger-handover.webp',width:1536,height:1024,published:'2026-12-19'
  },
  referral:{
    slug:'blog/merchant-referral-bonus',label:'店家推薦獎金',section:'blog',topic:'opening',category:columnTopics.opening,
    headline:'Uber Eats 店家推薦獎金 1,000 元怎麼領？',title:'Uber Eats 店家推薦獎金 1,000 元怎麼領？推薦資格、LINE 登記與入帳時間',
    description:'推薦朋友加入 Uber Eats，誰能領 1,000 元？用早餐店推薦家人開麵店的例子，說明加盟店與雲端廚房限制、LINE 登記方式，以及首筆外送後多久審核與入帳。',
    cover:'merchants/support-email.webp',width:1050,height:700,published:'2026-12-19'
  },
  newBranch:{
    slug:'blog/new-branch',label:'新增分店',section:'blog',topic:'opening',category:columnTopics.opening,
    headline:'Uber Eats 新增分店，該怎麼申請？',title:'Uber Eats 新增分店怎麼申請？接單帳號、菜單複製與開幕前申辦時間',
    description:'每家分店需另辦接單帳號。了解要準備的分店資料、如何請專員複製菜單與沿用照片，以及文件審核、平板寄送需要預留的時間。',
    cover:'merchants/kitchen.webp',width:1220,height:915,published:'2026-12-19'
  },
  signupContact:{
    slug:'blog/merchant-signup-contact',label:'申辦專員',section:'blog',topic:'opening',category:columnTopics.opening,
    headline:'想加入 Uber Eats，怎麼找申辦專員？',title:'Uber Eats 商家申辦專員 LINE 與電話｜新店申請、新增分店與重新合作',
    description:'新店、分店或店面搬遷，透過 LINE 聯絡申辦專員確認簽約方式。查看 1,000 元推薦獎金的連鎖品牌限制、資格審核與入帳方式。',
    cover:'hero/owner.webp',width:1536,height:1024,published:'2026-12-18'
  },
  merchantHelp:{
    slug:'blog/merchant-support',label:'商家客服',section:'blog',topic:'service',category:columnTopics.service,
    headline:'Uber Eats 商家客服中心',title:'Uber Eats 台灣商家客服電話、線上客服、Email 與 PIN 碼說明',
    description:'正在出餐卻遇到問題？直接撥打商家專線、開啟線上客服，或按問題選擇菜單、帳務和營運信箱。附沒有 PIN 碼及手機打不通的處理方式。',
    cover:'frontdesk/orders.png',width:637,height:498,published:'2026-12-15'
  },
  generalEmail:{
    slug:'blog/general-email',label:'一般客服寄信',section:'blog',topic:'service',category:columnTopics.service,
    headline:'Uber Eats 商家客服，怎麼寫信詢問？',title:'Uber Eats 一般客服寄信教學｜範例信、案件編號與回信方式',
    description:'複製商家客服信箱和範例信，附上問題截圖。寄出後怎麼找案件編號？沒收到回信或案件已關閉時，教你接著處理。',
    cover:'merchants/support-email.webp',width:1050,height:700,published:'2026-12-15'
  },
  storeInfo:{
    slug:'blog/store-info',label:'電話與信箱更新',section:'blog',topic:'service',category:columnTopics.service,
    headline:'門市換電話或聯絡信箱，怎麼通知客服？',title:'Uber Eats 商家聯絡電話與信箱更新｜客服寄信範本',
    description:'門市換電話或聯絡信箱時，如何向營運客服說明要更新的聯絡方式？附分店電話及信箱更新範本。',
    cover:'merchants/interior.jpg',width:720,height:960,published:'2026-12-15'
  },
  paymentTrace:{
    slug:'blog/missing-payment',label:'款項未入帳',section:'blog',topic:'service',category:columnTopics.service,
    headline:'沒收到 Uber Eats 款項，怎麼查？',title:'Uber Eats 商家款項未入帳｜後台查帳與帳務客服信件範本',
    description:'查雙週撥款日，分辨沒收到款項、入帳金額少、付款異常或文件待補。附帳款差額算例與帳務客服查詢範本。',
    cover:'backend/dashboard.png',width:941,height:744,published:'2026-12-15'
  },
  menuBatch:{
    slug:'blog/menu-update',label:'菜單客服協助',section:'blog',topic:'menu',category:columnTopics.menu,
    headline:'怎麼請客服幫忙改菜單？',title:'Uber Eats 菜單客服信箱｜甜度、加購、加辣與整批調價範例',
    description:'試選蜂蜜檸檬甜度、豬排套餐加購和炸雞排加辣，對照信件寫法。附菜單客服信箱、整批調價與下架範本，以及改完後的檢查方法。',
    cover:'dishes/pork-set.webp',width:1050,height:700,published:'2026-12-15'
  },
  bankMerger:{
    slug:'blog/bank-merger-2027',label:'銀行合併與收款',section:'blog',topic:'service',category:columnTopics.service,
    headline:'銀行合併後，Uber Eats 要換收款帳號嗎？',title:'2027 京城、新光銀行合併｜Uber Eats 店家收款帳號變更指南',
    description:'2027 年 1 月 1 日京城併入永豐、新光併入台新。查看新帳號查詢方式、舊帳號轉入條件，逐項核對 Uber Eats 收款資料並取得改帳信件範本。',
    cover:'hero/bank-share.jpg',width:1200,height:630,published:'2026-12-24'
  },
  bankChange:{
    slug:'blog/bank-change',label:'更換收款帳戶',section:'blog',topic:'service',category:columnTopics.service,
    headline:'如何更換 Uber Eats 收款帳戶？',title:'Uber Eats 商家更換銀行帳戶｜帳務客服信箱與核對資料',
    description:'對照存摺填寫銀行與分行代碼、戶名及 SWIFT，複製改帳信件範本，了解電話核對、文件更新與撥款確認步驟。',
    cover:'aml/preparation.webp',width:1600,height:900,published:'2026-12-15'
  },
  breakfast:{
    slug:'blog/breakfast-menu',label:'早餐店外送',section:'blog',topic:'stores',category:columnTopics.stores,
    headline:'早餐店第一次做外送，先上哪些餐點？',title:'早餐店加入 Uber Eats｜單點、套餐與早尖峰接單範例',
    description:'以兩人早餐店為例，從蛋餅、吐司、紅茶設計第一份外送菜單，拆解一張單的備餐步驟，找出尖峰能穩定供應的組合。',
    cover:'dishes/egg-sandwich.webp',width:625,height:625,published:'2026-12-15'
  },
  applicationTime: {
    slug:'blog/application-time', label:'申請進度', section:'blog', topic:'opening', category:columnTopics.opening,
    title:'Uber Eats 商家申請要多久？查詢進度、補件與開通準備',
    headline:'Uber Eats 商家申請要多久？送件後怎麼查進度？',
    description:'從還沒送件、等待審核到收到接單平板，按店家的申請進度檢查下一步。附可直接傳給專員的 LINE 詢問範例，避免重複申請。',
    cover:'merchants/storefront.jpg',width:800,height:1200,published:'2026-12-15'
  },
  menuOrder: {
    keywords:'菜單排序 排列順序 自動最佳化 消費者 顧客端',
    slug:'articles/menu-order', label:'菜單排序', category:'菜單與餐點照片', section:'guides', topic:'menu',
    title:'Uber Eats 菜單排序跟後台不一樣？3 步驟關閉自動調整',
    headline:'Uber Eats 菜單排好了，顧客看到的順序卻不同？',
    description:'Uber Eats 後台已儲存餐點順序，顧客端卻沒有照排？對照兩邊的菜單畫面，跟著 3 步驟到「設定」的「一般」關閉「自動將菜單調整至最佳狀態」，再檢查同一類別的餐點排序。',
    cover:'articles/menu-order/share.jpg', published:'2026-12-14',width:1200,height:630
  },
  lunchRush: {
    slug:'blog/lunch-rush', label:'午餐尖峰的接單安排', section:'blog', topic:'strategy', category:columnTopics.strategy,
    title:'午餐尖峰外送接單怎麼安排？單筆延遲、忙碌模式與暫停接單｜Uber Eats 商家專欄',
    headline:'午餐尖峰，怎麼兼顧現場和外送？',
    description:'現場和 Uber Eats 外送單一起來，該延長單筆備餐時間、開啟忙碌模式，還是暫停接單？用便當店示範怎麼找出塞單原因，安排裝盒、取餐與午餐供應品項。',
    cover:'merchants/kitchen.webp',width:1220,height:915,published:'2026-12-14'
  },
  hotpot:{slug:'blog/hotpot-menu',label:'涮涮鍋套餐設定',section:'blog',topic:'menu',category:columnTopics.menu,title:'Uber Eats 火鍋套餐設定教學｜涮涮鍋肉品、菜盤、主食與湯底加價',headline:'涮涮鍋換牛肉，價格怎麼填？',description:'用 200 元個人鍋示範肉品、菜盤、主食與湯底必選設定。看懂換牛肉加 10 元與多一份牛肉加 90 元的差別，再用購物車核對小計。',cover:'dishes/hotpot.webp',width:1050,height:700,published:'2026-12-16'},
  luwei:{slug:'blog/luwei-menu',label:'滷味分碗設定',section:'blog',topic:'menu',category:columnTopics.menu,
    title:'Uber Eats 滷味菜單設定教學｜分碗選料、不同辣度與主食計價',headline:'滷味怎麼分碗點？每碗各選配料和辣度',
    description:'在 Uber Eats 建立第一碗和第二碗，讓客人分別選主食、配料及辣度。比較 0 元與 20 元起價，對照後台和購物車檢查有沒有重複收費。',cover:'dishes/luwei.webp',width:1050,height:700,published:'2026-12-16'}, 
  combo:{
    slug:'blog/combo-menu',label:'套餐與加購',section:'blog',topic:'menu',category:columnTopics.menu,
    title:'Uber Eats 套餐怎麼設定？固定套餐、必選飲料、加價升級與自由搭配教學',
    headline:'Uber Eats 套餐怎麼設定？從固定套餐到自由搭配',
    description:'用 95 元豬排堡套餐看懂固定配餐、飲料必選、換鮮奶茶加價和加蛋選購。附自由配餐設定圖、金額核對與共用品項售完提醒。',
    cover:'dishes/brunch-combo.webp',width:1050,height:700,published:'2026-12-16'
  },
  teaOptions: {
    slug:'blog/drink-options', label:'飲料店點餐選項', section:'blog', topic:'menu', category:columnTopics.menu,
    title:'Uber Eats 飲料店菜單設定教學｜冰量、甜度、冷熱多層選項與加料價格',
    headline:'冰量、甜度和加料，飲料店怎麼設？',
    description:'用 60 元珍珠鮮奶茶對照 Uber Eats 商家後台和顧客點餐畫面，設定冰量、甜度必選、加料價格與多層選項，避免熱飲還要選冰量。',
    cover:'merchant-home/drinks.webp',width:1280,height:1023,published:'2026-12-14'
  }
} as const;
export type Article = keyof typeof articles;
export const updatedDates:Partial<Record<Article,string>>={lunchRush:'2026-12-30',breakfast:'2026-12-30',takeover:'2026-12-21',storeInfo:'2026-12-19',signupContact:'2026-12-19',applicationTime:'2026-12-27',newBranch:'2026-12-27',merchantHelp:'2026-12-18',paymentTrace:'2026-12-24',bankChange:'2026-12-24',teaOptions:'2026-12-29',combo:'2026-12-29',luwei:'2026-12-29',hotpot:'2026-12-29'};
export const articleKeys = (Object.keys(articles) as Article[]).sort((a,b)=>articles[b].published.localeCompare(articles[a].published));
export const guidePosts=articleKeys.filter(key=>articles[key].section==='guides');
export const columns=articleKeys.filter(key=>articles[key].section==='blog');
export const liveTopics=(Object.keys(columnTopics) as (keyof typeof columnTopics)[]).filter(topic=>columns.some(key=>articles[key].topic===topic));
export const pages = {
  home: {
    slug:'', label:'申辦首頁',
    title:'Uber Eats 商家申請｜台灣新店與分店申辦流程、費用及專員聯絡方式',
    description:'台灣餐廳、小吃店與飲料店如何加入 Uber Eats？查看申請三步驟、合作費用與店家回饋。免上架費，可請專員協助送件、建立菜單、免費借用平板及安排 5 道餐點與 1 張封面拍攝。',
    cover:'hero/owner.webp'
  },
  join: {
    slug:'getting-started',label:'申辦流程',
    title:'加入 Uber Eats 商家｜專員協助申辦流程圖解與合作費用',
    description:'台灣餐廳、小吃攤、飲料店想加入 Uber Eats？沒有統編也能先詢問專員。四階段八步驟帶你了解合作費用、填寫申請資料、簽約、菜單與照片準備、銀行和發票設定及文件上傳。已送件可查看進度與平板開通教學。',
    cover:'merchants/kitchen.webp'
  },
  bankSetup:{
    slug:'bank-setup',label:'收款銀行設定',
    title:'Uber Eats 收款銀行設定教學｜戶名、英文地址、分行代碼與存摺範例',
    description:'新店第一次設定 Uber Eats 收款銀行帳戶，怎麼選個人戶或行號帳戶？對照商家後台畫面，逐欄核對中英文戶名、英文地址、7 碼銀行與分行代碼及存摺證明。',
    cover:'aml/preparation.webp'
  },
  invoiceSetup:{
    slug:'invoice-setup',label:'發票資訊設定',
    title:'Uber Eats 商家發票設定教學｜統一編號、免用統一發票與收件信箱',
    description:'Uber Eats 商家後台更新收據資訊，該勾哪一格？對照無統編、有統編免用及使用統一發票三種情況，核對發票抬頭、地址、統一編號與平台服務費發票收件信箱。',
    cover:'aml/preparation.webp'
  },
  aml: {
    slug:'aml-documents',label:'文件驗證',
    title:'Uber Eats 商家洗錢防制法文件教學｜發票、銀行設定、文件上傳與浮水印',
    description:'台灣 Uber Eats 新店家依無統編、獨資、合夥、公司或分公司查備件清單。用商家後台實際畫面核對發票、銀行帳戶，認識股東名冊與實質受益人，替照片加上用途浮水印後再上傳。',
    cover:'aml/preparation.webp'
  },
  photos: {
    slug:'food-photos',label:'餐點拍攝與 AI 修圖',
    title:'Uber Eats 餐點照片指南｜免費拍攝、AI 修圖與封面照規範',
    description:'新店上架可請專員預約拍攝 5 張餐點照與 1 張封面合照，或自備照片申請 AI 修圖。看拍攝準備、改期提醒、照片尺寸、單點與套餐範例及後台換圖步驟。',
    cover:'merchant-home/tonkatsu.webp'
  },
  menu: {
    slug:'menu',label:'菜單管理',
    title:'Uber Eats 商家菜單與售價｜專員協助上架、套餐加購與接單時間',
    description:'新店或分店申辦 Uber Eats，由承辦專員協助提交店內菜單。看早餐套餐、飲料加料與便當售完範例，已上線店家可查調價、換照片和供應時段教學。',
    cover:'merchant-home/tonkatsu.webp'
  },
  frontdesk: {
    slug:'frontdesk',label:'前台教學',
    title:'Uber Eats 接單前台教學｜平板連 Wi-Fi、登入與電話開通',
    description:'新店家收到接單平板後，從隨箱手冊找帳號、連上 Wi-Fi、登入 Uber Eats Orders。看懂營業狀態，依需要聯絡商家客服開通，準備接第一筆訂單。',
    cover:'frontdesk/orders.png'
  },
  operations: {
    slug:'order-management',label:'接單操作',
    title:'Uber Eats 前台接單常用功能圖解｜營業時間、店休、餐點售完與訂單紀錄',
    description:'台灣商家接單平板教學。從菜單時段調整固定營業時間，用假日營業時間設定全日未營業，切換餐點供應中與已售完，查看當日訂單及銷售額，學會忙碌模式和暫停接單。',
    cover:'frontdesk/operations/availability.jpg'
  },
  twoStep: {
    slug:'two-step-verification',label:'雙步驟驗證',
    title:'Uber Eats 商家後台雙步驟驗證教學｜建立通行金鑰、換手機與登入排解',
    description:'從商家後台設定信或 Uber Eats App 開始，圖解如何建立通行金鑰、使用簡訊或驗證器 App，並排除換手機、收不到驗證碼等登入問題。',
    cover:'backend/dashboard.png'
  },
  backend: {
    slug:'backend',label:'後台教學',
    title:'Uber Eats 商家後台教學｜首次登入、菜單管理與帳號設定',
    description:'從簽約信箱的歡迎信登入 Uber Eats Manager，確認分店、收款及發票設定，了解調整餐點價格、設定時段、查帳和重設平板密碼的方法。',
    cover:'backend/dashboard.png'
  },
  editing: {
    slug:'menu-editing',label:'菜單編輯',
    title:'Uber Eats 菜單設定全攻略｜新增餐點、修改價格、套餐與加購教學',
    description:'從菜單、類別、餐點到自訂群組與選項，圖解 Uber Eats 商家後台如何新增餐點、修改價格和供應時段。附早餐套餐升級、飲料冰量甜度、滷味分碗與火鍋換肉加價案例。',
    cover:'menu/brunch/overview.webp'
  },
  faq: {
    slug:'faq',label:'常見問題',
    title:'Uber Eats 商家常見問題｜申辦費用、申請進度與客服聯繫',
    description:'搜尋 Uber Eats 商家申請資格、合作費用、申辦進度與合約問題。已合作店家可查詢菜單、平板接單、帳款、發票及客服聯繫方式。',
    cover:'merchants/storefront.jpg'
  },
  guides:{
    slug:'guides',label:'操作教學',
    title:'Uber Eats 商家操作指南｜平板接單、店休、後台登入與菜單設定',
    description:'台灣店家從收到平板到第一次接單，快速找到登入開通、營業時間與店休、餐點售完、後台帳號、改價與餐點照片等操作圖解。',
    cover:'frontdesk/orders.png'
  },
  blog:{
    slug:'blog',label:'商家專欄',
    title:'餐飲商家專欄｜Uber Eats 申辦、外送經營與菜單設計',
    description:'台灣餐飲店家的實務專欄。依主題查找 Uber Eats 商家客服電話與信箱、開店申辦、收款帳戶、菜單調價與接單案例。',
    cover:'merchants/kitchen.webp'
  },
  ...articles,
  about:{slug:'about',label:'網站說明',title:'網站說明與聯絡方式｜'+OPERATOR,description:'了解'+OPERATOR+'的 Uber Eats 商家申辦協助服務，以及新店申辦、進度查詢和既有商家客服聯絡方式。',cover:'merchants/storefront.jpg'},
  watermark:{slug:'watermark-tool',label:'浮水印工具',title:'免費文件浮水印工具｜照片加註用途、下載 JPG 或合併 PDF',description:'為商家申請文件或證件照片加上用途浮水印。手機可拖曳文字，調整角度、顏色與不透明度，下載單張 JPG 或合併多頁 PDF。照片只在裝置上處理。',cover:'aml/preparation.webp'},
  converter:{slug:'file-converter',label:'常用檔案互轉器',title:'免費圖片與 PDF 轉檔工具｜合併 PDF、PDF 轉 JPG、PNG、WebP',description:'將多張照片合併成 PDF、把 PDF 逐頁轉成圖片，或批次轉換 JPG、PNG、WebP。檔案在瀏覽器本機處理，不用上傳。',cover:'merchants/support-email.webp'},
  tools:{slug:'tools',label:'商家實用工具',title:'Uber Eats 餐點照、封面照尺寸調整｜免費照片裁切與縮放',description:'調整餐點照 550 × 440 或封面照 2880 × 2304 像素，可自訂寬高、放大縮小、裁切或保留全圖，在瀏覽器預覽後下載。',cover:'merchant-home/set.webp'},
  privacy: {
    slug:'privacy-policy',label:'隱私權政策',
    title:'隱私權政策（Privacy Policy）｜'+OPERATOR+'・Uber Eats 商家申辦協助',
    description:'了解'+OPERATOR+'如何處理商家諮詢資料、網站瀏覽紀錄與 Cookie，以及使用文件工具、外部連結時的注意事項。',
    cover:'merchants/storefront.jpg'
  }
} as const;
export type Page = keyof typeof pages;
export const pageKeys = Object.keys(pages) as Page[];
export const url = (page:Page,hash='') => BASE + (pages[page].slug ? pages[page].slug+'/' : '') + (hash ? '#'+hash : '');

