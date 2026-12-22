# Proposal

## Why

目前「跟隨系統」只是還沒按過切換按鈕時的預設狀態，一旦手動切換過，就無法回到跟隨作業系統。使用者需要能隨時明確選擇淺色、深色或跟隨系統。

## What Changes

- 右上角的切換按鈕改為下拉選單，選項為「淺色」「深色」「跟隨系統」。
- 「跟隨系統」成為可主動選擇、會被記住的選項；尚未選過時預設為此項。
- 選單顯示目前選的是哪一項；螢幕閱讀器另可得知目前實際呈現的是淺色或深色。
- 既有的淺色／深色偏好維持有效。

## Capabilities

### New Capabilities

（無）

### Modified Capabilities

- `color-theme`: 外觀的選擇方式由兩段切換改為三個選項；跟隨系統、記住選擇、螢幕閱讀器資訊的需求隨之調整。

## Impact

- `index.html`、`app.js`、`style.css`。
- localStorage 的 `theme` key 沿用，已儲存的 `light`／`dark` 不需轉換。
- 不新增任何套件或 CDN。
