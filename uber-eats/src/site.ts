export const ORIGIN = 'https://foodalliance.github.io';
export const BASE = '/uber-eats/';
export const PHONE_TIMES = ['皆可','上午','下午','晚上'] as const;
export const LINE_URL = 'https://lin.ee/BhAYZtu';
// Taiwan merchant support handles stores that have already applied.
export const SUPPORT_PHONE = '0080-185-7210';
export const CONTACT_PHONE = '0921151220';
export const OPERATOR = '餐聯設備顧問企業社';
export const normalizePhone = (v:string) => v.trim().normalize('NFKC').replace(/[\s()-]/g,'').replace(/^\+8860?/, '0');
export const PHONE_RE = /^09\d{8}$/;
export const image = (name:string) => BASE + 'assets/images/' + name;
export const dishes = ['braised-pork-rice','bubble-tea','egg-sandwich','strawberry-croissant'];
// Each short article has a permanent URL and an entry in the FAQ collection.
export const articles = {
  menuOrder: {
    slug:'articles/menu-order', label:'菜單排序', category:'菜單管理',
    title:'Uber Eats 菜單排序跟後台不一樣？3 步驟關閉自動調整',
    headline:'Uber Eats 菜單排好了，顧客看到的順序卻不同？',
    description:'Uber Eats 後台已儲存餐點順序，顧客端卻沒有照排？對照兩邊的菜單畫面，跟著 3 步驟到「設定」的「一般」關閉「自動將菜單調整至最佳狀態」，再檢查同一類別的餐點排序。',
    cover:'articles/menu-order/share.jpg', published:'2026-12-14'
  }
} as const;
export type Article = keyof typeof articles;
export const articleKeys = (Object.keys(articles) as Article[]).sort((a,b)=>articles[b].published.localeCompare(articles[a].published));
export const pages = {
  home: {
    slug:'', label:'申辦首頁',
    title:'加入 Uber Eats 商家｜專員協助上架、免費借用平板與餐點拍攝',
    description:'台灣餐飲商家申辦 Uber Eats，傳現有菜單給專員就能開始。了解免費借用平板、拍攝 5 張餐點照和 1 張封面照、菜單管理與上線流程。',
    cover:'hero/owner.webp'
  },
  join: {
    slug:'getting-started',label:'申辦流程',
    title:'加入 Uber Eats 要準備什麼？｜商家申辦流程與資料清單',
    description:'從現有菜單到開始接單，整理營業中、籌備中及品牌展店的準備清單，讓專員協助確認適用方案與上架進度。',
    cover:'merchants/kitchen.webp'
  },
  aml: {
    slug:'aml-documents',label:'文件驗證',
    title:'Uber Eats 商家洗錢防制法文件教學｜發票、銀行設定、文件上傳與浮水印',
    description:'台灣 Uber Eats 新店家依無統編、獨資、合夥、公司或分公司查備件清單。用商家後台實際畫面核對發票、銀行帳戶，認識股東名冊與實質受益人，替照片加上用途浮水印後再上傳。',
    cover:'aml/preparation.webp'
  },
  photos: {
    slug:'food-photos',label:'免費拍攝',
    title:'免費餐點與封面拍攝｜Uber Eats 商家照片準備指南',
    description:'了解如何安排 5 張餐點照和 1 張封面照，拍攝前挑選菜色、自備餐點照片及上線後換圖的方式。',
    cover:'dishes/braised-pork-rice.webp'
  },
  menu: {
    slug:'menu',label:'菜單管理',
    title:'如何調整菜單價格與供應時間？｜Uber Eats 商家後台圖解',
    description:'透過 Uber Eats Manager 實際後台畫面，了解餐點售價、照片、加料選項與供應時間的調整方式。',
    cover:'merchants/chef.jpg'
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
  backend: {
    slug:'backend',label:'後台教學',
    title:'Uber Eats 商家後台教學｜首次登入、菜單管理與帳號設定',
    description:'從簽約信箱的歡迎信登入 Uber Eats Manager，確認分店、收款及發票設定，了解調整餐點價格、設定時段、查帳和重設平板密碼的方法。',
    cover:'backend/dashboard.png'
  },
  editing: {
    slug:'menu-editing',label:'菜單編輯',
    title:'Uber Eats 菜單編輯教學｜新增餐點、修改價格、加料與供應時段圖解',
    description:'台灣店家如何使用 Uber Eats Manager 編輯菜單？用實際後台截圖教你設定菜單時段和類別、新增餐點、調整售價、換照片、設甜度冰量與加購規則，並排除客人無法點餐的問題。',
    cover:'menu/editing/manager.png'
  },
  faq: {
    slug:'faq',label:'常見問題',
    title:'Uber Eats 商家常見問題與短篇教學｜申辦、平板與菜單管理',
    description:'台灣餐廳申辦 Uber Eats 常見的費用、菜單價格、免費借用接單平板、拍照與申請進度問題。已上線的店家也能查閱後台設定與菜單排序圖解。',
    cover:'merchants/storefront.jpg'
  },
  ...articles,
  privacy: {
    slug:'privacy-policy',label:'隱私權政策',
    title:'隱私權政策（Privacy Policy）｜'+OPERATOR+'・Uber Eats 商家申辦協助',
    description:'隱私權政策（Privacy Policy） | 加入UberEats商家',
    cover:'merchants/storefront.jpg'
  }
} as const;
export type Page = keyof typeof pages;
export const pageKeys = Object.keys(pages) as Page[];
export const url = (page:Page,hash='') => BASE + (pages[page].slug ? pages[page].slug+'/' : '') + (hash ? '#'+hash : '');

