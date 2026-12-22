# Design

## Context

- `style.css` 已用 `:root` 變數定義淺色配色，並以 `@media (prefers-color-scheme: dark)` 覆寫深色配色。
- `.add-form button` 的文字色寫死為 `#fff`，在深色的 `--accent`（`#6b93ff`）上對比約 2.9:1。
- `app.js` 已用 `try/catch` 包住 localStorage 寫入，待辦資料存在 key `todos`。
- 實際樣式檔名是 `style.css`；`openspec/config.yaml` 寫的是 `styles.css`。本次沿用現有的 `style.css`，不改名。

## Goals / Non-Goals

**Goals:**
- 每個顏色只定義一處，不重複維護兩份深色配色。
- 重新整理時不閃現錯誤的外觀。

**Non-Goals:**
- 不提供「回到跟隨系統」的第三種選項。
- 不跨分頁即時同步外觀（其他分頁重新整理後生效）。
- 不調整淺色模式的配色。淺色「新增」按鈕白字對比約 4.44:1，略低於 4.5:1，留待另案處理。

## Decisions

### 用 `light-dark()` 搭配 `color-scheme`
`:root` 的顏色變數改寫為 `light-dark(淺色值, 深色值)`，移除 `@media` 區塊。`:root` 維持 `color-scheme: light dark`（跟隨系統）；`:root[data-theme="light"]` 與 `:root[data-theme="dark"]` 只覆寫 `color-scheme`。原生控制項（checkbox、游標、捲軸）也會一起切換。

替代方案：保留 `@media` 再加 `[data-theme="dark"]` 區塊——深色值要寫兩次。或一律由 JavaScript 決定 `data-theme`——需自行監聽系統變化才能跟隨。

### 在 `<head>` 以 inline script 套用已儲存的選擇
localStorage key 為 `theme`，值只接受 `light` 或 `dark`。inline script 在 CSS 套用前設定 `<html data-theme>`；沒有有效值就不設定。讀取包在 `try/catch`。

替代方案：放在 `app.js`（位於 `body` 末端）——可能先閃一下系統外觀。

### 切換邏輯放在 `app.js`
目前外觀 = `data-theme`，沒有時用 `matchMedia('(prefers-color-scheme: dark)')`。按下按鈕時設定 `data-theme`、寫入 localStorage（`try/catch`）、更新按鈕文字。監聽 `matchMedia` 的 `change` 事件以更新按鈕文字。

### 按鈕位置與樣式
按鈕放在 `<main>` 之外，以 `position: absolute` 固定於頁面右上角；`body` 既有的 48px 上方留白足以容納，不會蓋住卡片。文字為「切換為深色」／「切換為淺色」，使用 `--text`、`--card`、`--border`。

### 螢幕閱讀器資訊
使用原生 `<button>`，`aria-label` 設為「切換為深色主題，目前為淺色」，深色時為「切換為淺色主題，目前為深色」，與按鈕文字在同一處一起更新。開頭保留畫面上的文字（「切換為深色」／「切換為淺色」），語音控制使用者照畫面唸也能按到。

替代方案：`aria-pressed`——按鈕文字本身會變，再加「已按下」狀態容易讓人混淆。

### 對比修正
新增 `--on-accent`：`light-dark(#ffffff, #0f1115)`（深色約 6.52:1），取代寫死的 `#fff`。輸入框 placeholder 指定為 `--muted`（深色約 5.49:1），不依賴瀏覽器預設色。其餘深色配色已達 4.5:1。

## Risks / Trade-offs

- [`light-dark()` 需要 Chrome 123+、Firefox 120+、Safari 17.5+，更舊的瀏覽器顏色會失效] → 接受；若需支援舊瀏覽器，改用上述第一個替代方案。
- [按下後有些螢幕閱讀器不會自動重讀新名稱] → 重新讀取按鈕即可取得新狀態；用 VoiceOver 手動確認。
- [inline script 與 `app.js` 重複使用 key `theme`] → 僅兩處，改名時需一起改。
