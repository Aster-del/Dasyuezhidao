# 明明德現炒美食 點餐網站 — 一次性設定（只需做一次）

網站：顧客點餐 https://dasyuezhidao.vercel.app ／ 店家後台 https://dasyuezhidao.vercel.app/admin

## 你只需要做這一步（約 2 分鐘）

1. 用瀏覽器打開 Supabase 後台，登入後選你的專案。
2. 左邊選單點 **SQL Editor**，再點 **New query**。
3. 打開本倉庫的 `supabase-setup.sql`，把裡面全部文字複製，貼到 SQL Editor。
4. 按 **Run**（執行）。看到成功訊息就完成了。

這一步會一次做好：修好送單失敗的權限設定、加入「可取餐」狀態、
開啟電話查詢訂單功能、把真實菜單（101 道）寫進資料庫。
重複執行也沒關係，不會重複建菜單。

## 之後怎麼用

- 顧客：打開網站選菜、客製化、填姓氏與手機送出；外帶客人可用「查詢訂單」
  輸入手機號碼看餐點好了沒。
- 店家：到 `/admin` 用 Email＋密碼登入，新訂單會跳出來並響提示音
  （先點一下頁面，瀏覽器才允許播放聲音）；餐點做好按「可取餐」，
  顧客手機就會顯示「餐點好了」。
- 改菜單價格、上下架：在後台「菜單管理」直接改。

## 安全提醒

- 之前截圖曾出現 Supabase 的 secret key（`sb_secret_...`），請到
  Supabase → Project Settings → API Keys 重新產生一組，舊的作廢。
- 不要把 secret／service_role 金鑰貼到任何網站程式碼或傳給別人；
  前端只需要 anon（publishable）金鑰。
