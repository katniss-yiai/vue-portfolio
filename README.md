# 個人作品集

用 Vue 3、Vue Router 和 Vite 製作的繁體中文網站，收錄熊貓翻翻樂、色弱遊戲和 Vue 職缺卡片。

## 本機預覽

```sh
npm ci
npm run dev
```

- 編輯 `src/data.js` 可更新自我介紹、技能和作品資料。
- `ProjectCard.vue` 透過 `emits` 傳出作品 ID，由頁面處理跳轉與收藏。
- `ProjectDetailView.vue` 使用路由的 `id` 選擇作品。
- 收藏保存在目前瀏覽器的本機儲存空間。
- 網站採用 hash 路由，例如 `/#/projects/panda-memory`，方便在 GitHub Pages 直接開啟或重新整理作品詳情。

## 發布

在 GitHub 儲存庫的 **Settings → Pages** 將 Source 設為 **GitHub Actions**。推送到 `main` 或手動啟動 **Deploy portfolio to GitHub Pages** 後，工作流程會建置並發布網站。
