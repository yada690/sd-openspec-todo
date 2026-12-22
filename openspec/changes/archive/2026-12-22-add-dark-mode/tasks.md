# Tasks

## 1. 配色

- [x] 1.1 在 `style.css` 將顏色變數改為 `light-dark()`、移除深色 `@media` 區塊、加上 `[data-theme]` 的 `color-scheme` 覆寫；驗證：切換系統深淺色外觀跟著變，手動在 `<html>` 加 `data-theme` 可覆蓋
- [x] 1.2 新增 `--on-accent` 取代 `#fff`，並將 placeholder 設為 `--muted`；驗證：深色下「新增」按鈕與 placeholder 對比皆 ≥ 4.5:1

## 2. 切換與記憶

- [x] 2.1 在 `index.html` 的 `<head>` 加入套用已儲存選擇的 inline script；驗證：localStorage `theme` 設為 `dark` 後重新整理直接呈現深色且不閃爍，設為無效值則跟隨系統
- [x] 2.2 在 `index.html` 加入按鈕、在 `style.css` 放到右上角；驗證：寬度 320px 與桌面寬度下皆位於右上角且不蓋住卡片
- [x] 2.3 在 `app.js` 實作切換、儲存與按鈕文字更新；驗證：滑鼠與鍵盤都能切換，重新整理後維持，按鈕文字正確
- [x] 2.4 在 `app.js` 監聽系統設定變化更新按鈕文字；驗證：未選過時按鈕文字隨系統改變，選過後外觀與文字都不變
- [x] 2.5 在 `app.js` 讓按鈕的 `aria-label` 隨目前外觀更新（按下按鈕與系統設定改變時都要）；驗證：用 VoiceOver 聚焦按鈕，淺色與深色下都讀出用途與目前外觀，且兩種更新情況都正確

## 3. 整合檢查

- [x] 3.1 逐一檢查 `specs/color-theme/spec.md` 的情境（含封鎖網站資料、深色下的編輯中與空清單狀態）；驗證：全部通過，且待辦的新增、編輯、刪除、篩選行為不受影響
