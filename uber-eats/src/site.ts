export const ORIGIN = 'https://foodalliance.github.io';
export const BASE = '/uber-eats/';
export const PHONE_TIMES = ['皆可','上午','下午','晚上'] as const;
export const LINE_URL = 'https://lin.ee/BhAYZtu';
export const CONTACT_PHONE = '0921151220';
export const normalizePhone = (v:string) => v.trim().normalize('NFKC').replace(/[\s()-]/g,'').replace(/^\+8860?/, '0');
export const PHONE_RE = /^09\d{8}$/;
export const image = (name:string) => BASE + 'assets/images/' + name;
export const dishes = ['braised-pork-rice','bubble-tea','egg-sandwich','strawberry-croissant'];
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
  faq: {
    slug:'faq',label:'常見問題',
    title:'Uber Eats 商家常見問題｜上架費用、平板、照片與申請進度',
    description:'台灣餐廳申辦 Uber Eats 前常見的費用、菜單價格、免費借用接單平板、拍照與申請進度問題。',
    cover:'merchants/storefront.jpg'
  }
} as const;
export type Page = keyof typeof pages;
export const pageKeys = Object.keys(pages) as Page[];
export const url = (page:Page,hash='') => BASE + (pages[page].slug ? pages[page].slug+'/' : '') + (hash ? '#'+hash : '');

