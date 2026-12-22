# Design

## Context

- `color-scheme` 由 `<html data-theme>` 控制：`light`、`dark`，沒有此屬性時跟隨系統。配色全部用 `light-dark()`。
- `index.html` 的 inline script 只接受 localStorage `theme` 的 `light`／`dark`，其他情況不設定 `data-theme`。
- `app.js` 目前以 `renderThemeToggle()` 更新按鈕文字與 `aria-label`，並監聽系統設定變化。
- 前一次變更（`archive/2026-12-22-add-dark-mode`）把「不提供跟隨系統的第三種選項」列為 Non-Goal，本次推翻。

## Goals / Non-Goals

**Goals:**
- 沿用現有的 `data-theme` 與 `theme` key，已儲存的偏好不需轉換。
- 用原生控制項取得鍵盤操作與螢幕閱讀器支援。

**Non-Goals:**
- 不跨分頁即時同步主題。
- 不自訂下拉選單展開後的清單樣式。
- 不調整配色。

## Decisions

### 原生 `<select>` 加可見的 `<label>`
可見文字「主題」作為 `<label>`，選項值為 `light`、`dark`、`system`，順序為淺色、深色、跟隨系統。

替代方案：分段控制（radio）一次到位但較寬；循環按鈕有一次切換畫面沒有變化；自製選單需要自行處理鍵盤與無障礙。已與使用者確認採用下拉選單。

### 選「跟隨系統」時移除 `theme` key
同時移除 `data-theme`。如此「從沒選過」與「選了跟隨系統」是同一個狀態，inline script 不需修改。`localStorage` 的寫入與移除都包在 `try/catch`。

替代方案：儲存 `system` 字串——行為相同，但多一種要處理的值。

### 以 `aria-describedby` 提供目前外觀
選單本身只會讀出所選項目，選「跟隨系統」時聽不出實際是淺色或深色。加一段視覺隱藏的文字「目前為淺色／深色」，用 `aria-describedby` 連到選單，於選擇改變與系統設定改變時更新。

替代方案：把目前外觀寫進選項文字（如「跟隨系統（深色）」）——畫面變寬，且選項名稱會變動。

### 樣式
沿用 `.theme-toggle` 的位置（右上角）與 `--text`、`--card`、`--border`。展開的清單由瀏覽器依 `color-scheme` 繪製。

## Risks / Trade-offs

- [部分螢幕閱讀器的描述會延遲讀出或可由使用者關閉] → 用 VoiceOver 手動確認。
- [原生下拉選單各瀏覽器外觀不同] → 接受。
- [清除網站資料與選「跟隨系統」結果相同] → 符合預期行為。
