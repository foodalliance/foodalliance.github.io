# Uber Eats 台灣商家指南

網站根目錄為 `/uber-eats/`。每頁會預先產生完整 HTML，網址可直接分享、重新整理。網址與網站地圖使用 `src/site.ts`。主選單和相關連結由 `src/shared/navigation.tsx` 管理。

## 同步首頁與分頁選單

修改 `src/shared/navigation.tsx` 後執行 `npm run sync:nav`、`npm run check:nav`。只換導覽、共用樣式及腳本，保留個別調整的正文及 SEO 設定。需要 Node.js 20.19 以上及 Python 3.10 以上。舊版全站建置會重產部分個別調整過的頁面，請在獨立工作目錄測試，勿以它直接覆蓋網站。

已安裝 Playwright 及 Chromium 時可用 `python3 check_shared_mobile.py` 測試手機及桌面。瀏覽器離線使用本機檔案，不傳送表單、不送出廣告事件。網站專用 Google 表單沿用 `src/shared/application-entry.tsx`。WordPress 的回電表單、正式網址、結構化資料及追蹤由正式環境整合，請勿在靜態測試站加入正式追蹤碼。

## 全站共用設定

| 調整項目 | 修改來源 |
|---|---|
| 網域、品牌名稱、文字標誌、頁尾、預設分享圖及聯絡資訊 | [src/settings.json](./src/settings.json) |
| 桌機與手機主選單、相關連結、頁尾選單 | [src/shared/navigation.tsx](./src/shared/navigation.tsx) |
| 品牌標誌結構、全站色彩 | [src/shared/art.tsx](./src/shared/art.tsx)、[assets/css/globals.css](./assets/css/globals.css) |
| 申辦、展店、操作、客服文章結尾 | [src/shared/article-actions.tsx](./src/shared/article-actions.tsx) 中的 actions 和 overrides |
| 個別頁面的標題、摘要、網址及分享圖 | [src/site.ts](./src/site.ts)，菜單單篇沿用 menuTopics |
| 隱私權政策正文 | [src/pages/privacy-policy/index.tsx](./src/pages/privacy-policy/index.tsx) |

安裝鎖定版本的依賴後執行 `npm run check`。建置時會根據 signup.line 自動產生加好友 QR Code。變更帳號時另核對好友截圖和數字。請一併發布產生的 HTML、JS、QR Code 及有更新的網站地圖，驗證網頁與掃碼結果。選單、頁尾與文章結尾共用設定，不需逐篇修改。獨立文章如需改寫結尾，可在 overrides 指定 mode、heading、lead 或 button。測試站沒有收件後台。完整資料入口會另開網站專用 Google 表單。

首頁改版時請保留 LINE、電話、完整資料三個獨立入口。手機直向時三項都要在首屏、四個捷徑上方可直接點按，頁首與頁尾連結不能替代。執行 `npm run check` 後，在有 Python Playwright 與 Chromium 的環境執行 `python3 check_home_mobile.py`，以離線模式檢查點按範圍與連結。可用 CHROMIUM_PATH 指定瀏覽器。

## 分頁和內容

| 內容 | 網址 | 可編輯的頁面 |
| --- | --- | --- |
| 首頁 | [/uber-eats/](https://foodalliance.github.io/uber-eats/) | [src/pages/home](./src/pages/home/index.tsx) |
| 申辦流程 | [/getting-started/](https://foodalliance.github.io/uber-eats/getting-started/) | [src/pages/getting-started](./src/pages/getting-started/index.tsx) |
| 浮水印工具 | [/watermark-tool/](https://foodalliance.github.io/uber-eats/watermark-tool/) | [src/pages/watermark.tsx](./src/pages/watermark.tsx) |
| 洗錢防制文件與浮水印 | [/aml-documents/](https://foodalliance.github.io/uber-eats/aml-documents/) | [src/pages/aml-documents](./src/pages/aml-documents/index.tsx) |
| 免費拍攝 | [/food-photos/](https://foodalliance.github.io/uber-eats/food-photos/) | [src/pages/food-photos](./src/pages/food-photos/index.tsx) |
| 菜單管理 | [/menu/](https://foodalliance.github.io/uber-eats/menu/) | [src/pages/menu](./src/pages/menu/index.tsx) |
| 前台教學 | [/frontdesk/](https://foodalliance.github.io/uber-eats/frontdesk/) | [src/pages/frontdesk](./src/pages/frontdesk/index.tsx) |
| 前台接單常用功能 | [/order-management/](https://foodalliance.github.io/uber-eats/order-management/) | [src/pages/order-management](./src/pages/order-management/index.tsx) |
| 後台教學 | [/backend/](https://foodalliance.github.io/uber-eats/backend/) | [src/pages/backend](./src/pages/backend/index.tsx) |
| 菜單編輯教學 | [/menu-editing/](https://foodalliance.github.io/uber-eats/menu-editing/) | [src/pages/menu-editing](./src/pages/menu-editing/index.tsx) |
| 常見問題 | [/faq/](https://foodalliance.github.io/uber-eats/faq/) | [src/pages/faq](./src/pages/faq/index.tsx) |
| 商家操作指南 | [/guides/](https://foodalliance.github.io/uber-eats/guides/) | [src/pages/guides](./src/pages/guides/index.tsx) |
| 餐飲商家專欄 | [/blog/](https://foodalliance.github.io/uber-eats/blog/) | [src/pages/blog](./src/pages/blog/index.tsx) |
| 申辦進度 | [申請要多久](https://foodalliance.github.io/uber-eats/blog/application-time/) | [申請進度](./src/pages/blog/application-time.tsx) |
| 午餐尖峰與飲料選項 | [尖峰接單](https://foodalliance.github.io/uber-eats/blog/lunch-rush/)、[選項設計](https://foodalliance.github.io/uber-eats/blog/drink-options/) | [專欄正文](./src/pages/blog/columns.tsx) |
| 操作問題排解・菜單排序 | [/articles/menu-order/](https://foodalliance.github.io/uber-eats/articles/menu-order/) | [src/pages/articles/menu-order](./src/pages/articles/menu-order/index.tsx) |
| 隱私權政策 | [/privacy-policy/](https://foodalliance.github.io/uber-eats/privacy-policy/) | [src/pages/privacy-policy](./src/pages/privacy-policy/index.tsx) |

首頁保留接單管理 `#orders`、準備清單 `#prepare`、店家回饋 `#feedback` 與聯絡區 `#line`。從其他頁連到首頁段落可使用 `url('home', 'orders')`。連到功能概覽用 `url('menu', 'menu')`，逐步操作教學用 `url('editing')`。

## 申辦與教學分流

「申辦指南」第一項連回申辦首頁。「提供申請資料」連到 /getting-started/#application 第 02 步，先提示所需資料，再由店家選擇網站專用 Google 表單或 LINE。全站只有首頁、申辦流程和新增分店頁放完整表單連結。申辦頁第 08 步後銜接申請進度、平板開通和接單教學。保留回電草稿、電話與客服入口。click_line 的 line_intent 只區分申辦、拍攝、文件、進度、回電與一般詢問，不傳遞使用者資料。外連點擊不能當成完成申請。

## 操作問題排解與餐飲商家專欄

1. 在 src/site.ts 的 articles 登記網址、標題、摘要、主分類、日期、封面圖及尺寸。操作題用 section 取值 guides 與 articles/<slug>/，專欄使用 blog 與 blog/<slug>/。專欄 topic 選 columnTopics 中的主題，首次發文才會顯示該分類。
2. 使用 src/shared/short-article.tsx 套版並加入 src/app.tsx 的 screens。共用照片沿用現有路徑，專用圖片集中到 assets/images/articles/<slug>/。不可加入可識別商家的原始畫面。
3. 從相關教學連入文章，內文連回詳細操作。操作題會列在指南及常見問題（最新四篇），經營專欄依主題列出。網站地圖與 Article、BreadcrumbList 自動更新。新操作教學可在 articles 裡設定 keywords，未指定時使用摘要。
4. 文章刊出日期使用 published，實質修訂才在 updatedDates 登記新日期。頁面署名、日期、分享摘要、結構化資料及網站地圖由建置程序產生。預約發布由正式站另行設定。
5. 在 src/shared/navigation.tsx 的 followUp 指定適合的延伸閱讀。執行 npm run check 後確認手機導覽、分類、內文連結與聯絡管道。

菜單排序的拖曳及儲存步驟參考 [Uber 商家說明](https://help.uber.com/zh-TW/merchants-and-restaurants/article/faq%C2%A0--modifier-votre-menu?nodeId=70064d3b-95a8-4c57-8b2f-45e8f5f3a768)。自動調整選項依台灣商家提供的電腦版畫面核對。三張圖均使用重新繪製的介面、虛構店名、範例品項與生成餐點照，沒有嵌入原始店家畫面。

## 素材歸檔

| 目錄 | 內容 |
| --- | --- |
| [assets/images/hero](./assets/images/hero/) | 首頁桌機與手機主圖 |
| [assets/images/dishes](./assets/images/dishes/) | 餐點照片，縮圖放在 thumbs |
| [assets/images/merchants](./assets/images/merchants/) | 店家、廚房、平板與環境照 |
| [assets/images/frontdesk](./assets/images/frontdesk/) | 平板前台、App 圖示、登入與第一筆訂單圖解 |
| [assets/images/frontdesk/operations](./assets/images/frontdesk/operations/) | 接單前台的營業時間、店休、庫存、訂單摘要、忙碌與列印設定 |
| [assets/images/aml](./assets/images/aml/) | 文件教學照片、manager 後台步驟與 examples 已遮蔽文件範例 |
| [assets/images/backend](./assets/images/backend/) | 商家後台首頁、歡迎信、登入、使用者與預設瀏覽器圖解 |
| [assets/images/menu](./assets/images/menu/) | 菜單功能概覽及共用教學截圖 |
| [assets/images/menu/editing](./assets/images/menu/editing/) | 菜單編輯專用後台原圖，文章重點區域和原圖尺寸由 `src/shared/tutorial.tsx` 管理 |
| [assets/images/articles](./assets/images/articles/) | 商家短篇教學的示意圖和分享圖，每篇獨立歸檔 |
| [assets/images/proof](./assets/images/proof/) | LINE 好友截圖、加好友 QR Code、商家回饋 |
| [assets/css](./assets/css/) | 共用版面、拍攝區、操作圖解和分頁樣式 |
| [src/shared](./src/shared/) | 諮詢視窗、問題與解答、後台截圖、店型切換等共用元件 |
| [src/app.tsx](./src/app.tsx) | 全站導覽、頁尾、相關主題和行動版諮詢列 |

## 可直接傳給店家的教學

- 前台接單用 [平板連 Wi-Fi](https://foodalliance.github.io/uber-eats/frontdesk/#wifi)、[登入前台](https://foodalliance.github.io/uber-eats/frontdesk/#login)、[電話開通](https://foodalliance.github.io/uber-eats/frontdesk/#activate)、[營業狀態](https://foodalliance.github.io/uber-eats/frontdesk/#status)、[第一筆訂單](https://foodalliance.github.io/uber-eats/frontdesk/#first-order)。
- 前台常用功能可點各段標題右側的連結圖示，複製網址傳給店家。[改營業時間](https://foodalliance.github.io/uber-eats/order-management/#hours)、[設定與取消店休](https://foodalliance.github.io/uber-eats/order-management/#holiday)、[售完與補貨](https://foodalliance.github.io/uber-eats/order-management/#availability)、[當日訂單紀錄](https://foodalliance.github.io/uber-eats/order-management/#history)、[忙碌與暫停接單](https://foodalliance.github.io/uber-eats/order-management/#busy)、[通知與出單機](https://foodalliance.github.io/uber-eats/order-management/#help)。
- 後台管理用 [首次登入](https://foodalliance.github.io/uber-eats/backend/#login)、[後續登入](https://foodalliance.github.io/uber-eats/backend/#sign-in)、[開通前檢查](https://foodalliance.github.io/uber-eats/backend/#setup)、[後台功能](https://foodalliance.github.io/uber-eats/backend/#features)、[重設前台密碼](https://foodalliance.github.io/uber-eats/backend/#users)、[登入疑難排解](https://foodalliance.github.io/uber-eats/backend/#help)。
- 菜單編輯各段皆可複製連結。常用段落有 [供應時段](https://foodalliance.github.io/uber-eats/menu-editing/#hours)、[餐點](https://foodalliance.github.io/uber-eats/menu-editing/#items)、[售價](https://foodalliance.github.io/uber-eats/menu-editing/#prices)、[照片](https://foodalliance.github.io/uber-eats/menu-editing/#photos)、[自訂項目](https://foodalliance.github.io/uber-eats/menu-editing/#modifiers)、[數量規則](https://foodalliance.github.io/uber-eats/menu-editing/#rules)、[顧客端檢查](https://foodalliance.github.io/uber-eats/menu-editing/#check)、[問題排查與信件範本](https://foodalliance.github.io/uber-eats/menu-editing/#help)。檢查表只保留在瀏覽器本頁，範本複製到剪貼簿，不會發送信件。
- 文件驗證常用段落有 [店家清單](https://foodalliance.github.io/uber-eats/aml-documents/#checklist)、[發票資訊](https://foodalliance.github.io/uber-eats/aml-documents/#invoice)、[收款證明](https://foodalliance.github.io/uber-eats/aml-documents/#bank)、[登記文件](https://foodalliance.github.io/uber-eats/aml-documents/#registration)、[實質受益人](https://foodalliance.github.io/uber-eats/aml-documents/#ownership)、[本機浮水印](https://foodalliance.github.io/uber-eats/aml-documents/#watermark)、[後台上傳](https://foodalliance.github.io/uber-eats/aml-documents/#upload)。提醒店家只在正式管道送件。
- 教學目錄會依各分頁的 `lessons` 自動產生。保留既有段落 id，避免從 LINE 傳過的網址失效。更新圖片時請同步檢查 `src/shared/tutorial.tsx` 的圖檔尺寸及說明。
- 商家客服電話取自 `support.phone`，設備維修使用 `support.device`，申辦使用 `signup.phone`。網站不收取登入資訊，不連到官方申請表。

### 教學內容維護

圖例取自原站的 [前台教學](https://tw-delivery.com/frontdesk/) 與 [後台教學](https://tw-delivery.com/backend/)。客服電話依 [Uber Eats 台灣商家客服管道](https://www.uber.com/tw/zh-tw/blog/restaurant-partners-contact-us/) 核對，開通前檢查參考 [商家上線流程](https://www.uber.com/tw/zh-tw/blog/merchant-onboarding-process/)。操作請對照 [平板前台](https://www.uber.com/tw/zh-tw/blog/merchant-ueo-tutorial/)、[接單帳號](https://www.uber.com/tw/zh/blog/merchant-ueoaccountandpassword/)、[後台登入](https://www.uber.com/tw/zh-tw/blog/merchant-uem-login/) 和 [後台功能](https://www.uber.com/tw/zh/blog/merchant-uem-overview/)。此處為維護者資料來源，公開教學頁不會轉到官網申請。

接單操作圖例參考 [Uber Eats 台灣新版平板教學手冊](https://t.uber.com/R58Vil) 第 10、11、13、15、18、19、20、22 頁。訂單紀錄僅取日期篩選與當日合計區域，不含顧客清單。「設定」畫面見 [商家營業時間調整](https://www.uber.com/tw/zh-tw/blog/restaurant-partners-hours/)，舊版餐點供應狀態和指定日期的開店、打烊時間用語見 [平板設定](https://www.uber.com/tw/zh/blog/tablet_ueo_setting/)。前台教學的假日營業時間只示範指定日期整天店休、刪除當日設定與核對菜單供應時段。此處的起訖時間表示當日開放營業的時段，請勿把休息區間填進去。圖例依原教材保留，換圖時可用 TutorialImage 的 focus 指定放大後畫面中心在圖中的相對座標。

### 菜單編輯參考資料

- [原站菜單編輯指南](https://tw-delivery.com/uber-eats-menu-editing-guide/) 提供設定情境、類別、價格、群組及規則原圖。介面對照 [Uber Eats 台灣價目表教學](https://www.uber.com/tw/zh-tw/blog/restaurant-partners-menu-faq/)、[編輯菜單](https://help.uber.com/zh-TW/merchants-and-restaurants/article/editing-your-uber-eats-menu?nodeId=156909ff-4025-44c7-a200-20b339f9fa93)、[編輯常見問答](https://help.uber.com/zh-TW/merchants-and-restaurants/article/node-title?nodeId=6f92f1ba-26c8-4d67-ada6-f24b295f3c81)。
- [修改餐點價格](https://help.uber.com/zh-TW/merchants-and-restaurants/article/how-to-change-the-price-of-a-menu-item?nodeId=a9c7b6f1-16c3-4610-ae8a-f705cf281ed7)、[不同訂購方式與分開定價](https://help.uber.com/merchants-and-restaurants/article/customizing-your-menus-for-different-order-types?nodeId=d5b2c9a1-6a88-44aa-a5b8-93bd9dd028e9)、[進階自訂選項](https://help.uber.com/am/merchants-and-restaurants/article/avancerad-menyfunktionalitet-anpassningsalternativ?nodeId=871f01b4-d976-4efe-8c07-5b1ca90b2407)、[變更紀錄](https://help.uber.com/merchants-and-restaurants/article/viewing-your-menu-changes?nodeId=05bc00ed-b297-4b9f-bad5-74331e87b568)。進階功能請比對商家帳號有無開放。甜度、加價和數量均為設定範例。
- [單品照片指引](https://help.uber.com/zh-TW/merchants-and-restaurants/article/node-title?nodeId=6985355b-0426-4523-94f2-89bb9b0566e9)、[台灣合作商家上線流程與菜單客服信箱](https://www.uber.com/tw/zh-tw/blog/merchant-onboarding-process/)。圖片審核依畫面通知，沒有承諾固定完成時間。

### 洗錢防制文件與本機工具

依 [商家洗錢防制驗證](https://www.uber.com/tw/zh-tw/blog/restaurant-partner-amlinfo/)、[實質受益人規範](https://www.uber.com/tw/zh-tw/blog/restaurant-partner-uboinfo/)、[上線流程](https://www.uber.com/tw/zh-tw/blog/merchant-onboarding-process/)、[收款銀行帳戶](https://www.uber.com/tw/zh/blog/restaurant-partners-bank-info/) 和 [發票設定](https://www.uber.com/tw/zh-tw/blog/restaurant-partner-gui-setup/) 核對介面與一般文件要求。文件上傳三步是官方教學動圖中的靜態畫面，方便逐步放大。證件、存摺樣本與銀行、發票畫面來自上述台灣商家教學，僅供欄位說明。避免以舊截圖中的狀態取代目前後台要求。

[原站商家文件說明](https://tw-delivery.com/uber-eats-merchant-aml-documents/) 提供封面、查詢畫面、四份已遮蔽的登記範例及實務情境。只查得到稅籍、分公司應備兩套等個案請向窗口確認。[財政部稅籍查詢](https://www.etax.nat.gov.tw/etwmain/online-service/publicity-inquiry/taxation-registration)、[經濟部商工登記查詢](https://findbiz.nat.gov.tw/)、[洗錢防制法第 8 條](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380131) 和 [第三方支付防制洗錢辦法第 7 條](https://law.moda.gov.tw/LawContent.aspx?id=FL098120) 供維護時核對。25% 和檔案限制採台灣商家公開教學，網站不判定商家納稅義務或最終審核結果。

獨立浮水印頁與文件教學頁共用同一元件。預設居中，紅色、字體大小 5%、不透明度 30%、角度 −20°，逐頁可微調。[正式站文件工具](https://tw-delivery.com/watermark-tool/) 與 [舊版 LOGO 工具](https://tw-delivery.com/watermark/) 各自保留。使用者照片僅供當前分頁的記憶體處理。無遠端轉檔、上傳、資料庫、追蹤像素或持久儲存。此頁透過 `build.mjs` 限制網路連線與送出表單。檔案由本機瀏覽器解碼，以 Canvas 重新編碼並將文字合成到輸出影像中。最多 10 張 JPG、PNG 或 WebP，輸出當頁 JPG 或將照片依序打包成一份 PDF。為符合大小限制，會按需縮小影像並調整品質，超過 5,000,000 bytes 不提供下載。既有 PDF、TIFF 和 HEIC 不支援匯入。處理後應自行放大核對，下載副本由使用者保管。

回歸測試時請用無個資的測試圖。載入頁面後離線選圖，檢查拖曳、角度、頁次切換與重排、清除及超量提示。查看產出的 JPG 與 PDF，逐頁核對文字、長寬和檔案大小。瀏覽器內部的 blob 資源不應產生對外網路流量。

## 日後新增分頁

1. 在 `src/pages/` 加入以小寫英文和連字號命名的資料夾，例如 `order-tablet`。參考 `src/pages/menu/index.tsx` 製作新頁。
2. 在 [src/site.ts](./src/site.ts) 的 `pages` 設定中加入對應的頁名、slug、標題、簡介與分享主圖。新圖片存入主題目錄，使用 `image('merchants/kitchen.webp')` 這種寫法。
3. 在 `src/app.tsx` 匯入分頁，加入 `screens`。更新分組或相關連結，確認可從首頁或分類頁抵達，不要逐篇增加主選單按鈕。
4. 使用 Node.js 22，在含本檔案的 `uber-eats` 目錄執行下列指令。建置會更新所有 HTML、`assets/js/site.js` 及 `sitemap.xml`，並檢查跨頁連結、錨點、圖片和聯絡方式。

```sh
npm ci
npm run check
```

5. 從上一層目錄啟動本機預覽。開啟 [本機首頁](http://127.0.0.1:8000/uber-eats/)，測試手機選單與所有新增連結。提交原始碼、靜態頁面與圖片更新，不要提交 node_modules 或任何顧客資料。

```sh
python3 -m http.server 8000 --directory .. --bind 127.0.0.1
```

既有輸出檔由 [build.mjs](./build.mjs) 產生，直接編輯會在下次建置時被覆蓋。更換網址時請同步更新 `origin` 和 `base`。若正式移除舊頁，需另外處理原本的輸出資料夾與既有外部連結。

## 聯絡與隱私

頁尾版權、通路身分、網站說明與隱私權政策連結由 `src/shared/navigation.tsx` 的 SiteFooter 輸出。隱私權政策頁保留精簡頁尾，沒有行銷區塊。變更營運名稱會連動政策正文，必須核對原文與內容檢查。

政策正文及條列直接沿用[原站隱私權政策](https://tw-delivery.com/privacy-policy/)，保留既有段落錨點。政策頁列入網站地圖，略過主選單、相關主題與大型申辦區塊。預約視窗的政策連結另開分頁，保留使用者尚未送出的輸入。

「LINE ID（或顯示名稱）」為原文的欄位名稱。建置檢查會比對正文略去標籤與空白後的 SHA-256。同步新版原文時請重新核對原站內容、條列及 check.mjs 的比對值。

公開頁提供商家資訊及諮詢，沒有線上簽約、收款或收件後台。預約工具只在訪客的裝置上產生回電草稿。店家確認、複製並親自在 LINE 傳送後，專員才會收到內容。聯絡人和手機號碼不寫入網址、GitHub 或分析事件。網站沒有載入外部追蹤碼。電話與 LINE 連結集中在 `src/site.ts`，更新時也請核對 `check.mjs` 的檢查名單和截圖 QR Code。

餐點、店面及主圖用於情境展示。服務條件、照片張數、截圖與聯繫方式若有異動，請一併核對首頁、分頁和常見問題。


GitHub 版以 LINE 和電話為諮詢入口，不依賴 WordPress。搬遷時僅於 WordPress 範本嵌入 Forminator 1174，確認成功送出後才記錄 home_form_submit。/file-converter/ 的轉檔與 /aml-documents/#watermark 均在本機執行。

## 更新與驗收

- GitHub Pages 的舊書籤 `/uber-eats/watermark/` 只在本站轉往 `/uber-eats/watermark-tool/`。不列入網站地圖，勿將轉址頁移植到其他網域。
- 以最近驗收版本為準，分開核對內文、標題與摘要、導覽、資源及環境專屬設定。兩邊都改過的區塊先核對再合併，避免整站覆蓋。
- 執行 `npm run check` 後檢視差異。共用 JS 版本會改變所有 HTML，實際發布範圍仍以有變動的區塊及相依資源為準。手機與桌機分別確認舊連結、選單與操作結果，再記錄提交版本。
