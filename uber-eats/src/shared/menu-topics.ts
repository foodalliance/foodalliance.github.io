import {url} from '../site';

export const topicPath=(id:string)=>url('editing')+id+'/';
export const topicGroups=[
 {title:'日常改菜單',ids:['prices','quick-add','stock','photos','switch-menu']},
 {title:'菜單結構與時段',ids:['start','hours','categories','items','check']},
 {title:'加購、套餐與排查',ids:['modifiers','options','extras','examples','help']}
];
// [directory label, search phrases, related topics]
export const topicInfo:Record<string,[string,string,string[]]>={
 'switch-menu':['切換分店、找價目表','找不到價目表 找品項 換菜單 編輯區 後台菜單在哪',['prices','quick-add']],
 prices:['改單點價格','改價 改餐點價格 改菜單價格 調價 漲價 改售價 修改價格 改價格 餐點價格 改金額 更改售價 價錢 外送價 自取價 加購價格',['options','help']],
 'quick-add':['在現有類別新增一道菜','新增餐點 加一道菜 上新品 新增品項 新增商品 新品上架 加菜',['items','photos']],
 photos:['改品名、說明與照片','換圖 換照片 換餐點照片 改照片 上傳圖片 上傳照片 照片退件 改名 改名稱 改菜名 餐點說明',['quick-add','help']],
 stock:['售完、恢復供應與下架','賣完 賣光 沒貨 缺貨 補貨 恢復販售 重新上架 暫停供應 取消售完 刪除餐點 刪品項',['quick-add','help']],
 start:['看懂菜單五層結構','菜單架構 五層圖解 新手 建立菜單 菜單教學 設定菜單',['categories','items']],
 hours:['固定午休與限時供餐','菜單時間 供應時間 午休 中午休息 早午餐 晚餐 分時段 營業時間',['categories','help']],
 categories:['新增類別與調整類別順序','類別排序 分類排序 改順序 排列順序 移動類別 新增分類 調整順序',['items','switch-menu']],
 items:['區分單點與只供加購的餐點','品項分類 商品分類 單點 加購品 新增餐點 餐點類別 設定品項',['categories','modifiers']],
 modifiers:['建立加料群組','自訂項目 加購群組 飲料群組 加料選項 新增群組 配料',['options','extras']],
 options:['設定加購價格與數量','加蛋 加錢 加價 加購金額 加購價 加料價格 預設數量 選項價格',['prices','modifiers']],
 extras:['冰量、甜度與套餐升級','冰塊 甜度冰量 少冰 半糖 甜度選項 必選 選填 加價換購 套餐設定 冷熱',['modifiers','examples']],
 examples:['套餐、飲料、滷味與火鍋案例','組合餐 套餐範例 飲料店 早餐店 涮涮鍋 店型',['extras','options']],
 check:['上線前檢查顧客畫面','預覽 顧客端 客人畫面 試點 試下單 上架檢查',['help','prices']],
 help:['顧客看不到餐點或無法選購','沒更新 沒有更新 找不到餐點 客人看不到 看不到餐點 餐點消失 無法加購 價格錯誤 不能點餐 點不到 沒有餐點 無法訂購 不能下單',['hours','stock']]
};
