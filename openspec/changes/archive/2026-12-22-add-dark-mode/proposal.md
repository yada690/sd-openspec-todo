# Proposal

## Why

目前頁面只能跟著作業系統的深淺色設定走，使用者無法自己指定。另外，現有深色配色中「新增」按鈕的白字在淺藍底上對比只有約 2.9:1，看不清楚。

## What Changes

- 頁面右上角新增切換按鈕，在淺色與深色之間切換。
- 記住使用者的選擇，重新整理或下次開啟時維持。
- 尚未選過時，跟隨作業系統的深淺色設定（沿用現有行為）。
- 螢幕閱讀器可得知切換按鈕的用途與目前外觀。
- 修正深色模式下對比不足的文字，讓所有文字清楚可讀。

## Capabilities

### New Capabilities

- `color-theme`: 頁面的淺色／深色外觀：預設值、手動切換、記住選擇、文字可讀性、無障礙。

### Modified Capabilities

（無；`openspec/specs/` 目前沒有任何 spec）

## Impact

- `index.html`、`style.css`、`app.js`。
- localStorage 新增一個儲存主題選擇的 key；不影響現有的待辦資料。
- 不新增任何套件或 CDN。
