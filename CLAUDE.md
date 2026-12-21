# links.yeeway.dev

Alex 的個人 link-in-bio 頁。Astro 靜態輸出、純 CSS，部署到 Cloudflare Workers static assets（worker 名稱 `links-yeeway-dev`）。

- 所有內容都在 `src/profile.yaml`。改連結、頭銜、簡介只改這個檔，不要寫死在頁面裡。
- YAML 字串一律加引號、縮排 2 格。icon 用 Remix Icon 名稱（`@iconify-json/ri`），打錯 build 會失敗。
- 換頭像：圖片放 `src/assets/`，再改 YAML 的 `avatar`。
- 頁面不載入外部 JS，只有分享和 QR code 對話框的一小段 inline script；QR code 在 build 時產生成 SVG（`qrcode` 套件）。新增功能時維持這個原則。
- 改完跑 `pnpm build` 確認能過。
