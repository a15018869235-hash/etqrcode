# ET煙燻鹽水雞-東海店 QR 點餐

用本機靜態伺服器開啟 index.html。雲端設定留空時可預覽菜單與購物車，送單與後台登入停用。初始菜單位於 supabase/functions/ordering/menu-data.js，依店內菜單照片收錄 57 項有標價的品項。D 餐和小半隻的雞胸／雞腿選擇會寫入訂單備註。照片上方的檸檬、金桔、油雞和辣度列未提供完整計價和適用規則。指定 Facebook 照片與餐點照片待補，暫用 ET 字樣。

新 Supabase 專案確認後，將 migrations 套用到全新的資料庫，並建立新員工帳號。店主使用 staff_accounts 的保留 id owner、角色 admin。員工帳號使用現有 bcrypt 或 legacy 密碼方案。為 Edge Function 設定 ET_SUPABASE_PROJECT_REF、SITE_URL 及 index.ts 列出的員工設定。前端 cloud.js 使用新專案網址與公開金鑰。GitHub Pages 僅在手動執行且儲存庫變數 ET_DEPLOY_ENABLED 為 true 時發布。啟用前請實測點餐、取號、結帳、廚房與列印。

Windows USB 列印使用 windows-print-bridge.ps1 -SiteUrl <東海店 HTTPS 網址>。新程式使用連接埠 17889，需重新配對。