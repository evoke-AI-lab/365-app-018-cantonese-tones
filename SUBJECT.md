# 018　粵講粵啱 / Buying or Selling?

輪流當義賣小店的店員和客人。聽香港粵語錄音，交付貨品與代幣，再比較六個聲調和詞義。

Take turns at a school stall. Listen to Cantonese recordings, exchange goods and tokens and hear how six tones change meaning.

## 使用方法

使用 Node.js 24 及 pnpm 10.33.0。獨立模式毋須登入，課堂操作在瀏覽器內完成。離開前請另存所需作品。請先以合成資料試用。

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
pnpm start
```

本機試用 <http://localhost:3651/>。開發時可使用 `pnpm dev`。修改 `lesson/` 後執行 `pnpm lesson` 並重新載入。`public/work` 是建置結果。

## 365 入口

建置和執行時設定同一個 `PORTAL_URL`。入口路徑是 `/cantonese-tones`，健康檢查是 `/cantonese-tones/api/health`。每次請求由入口簽發身分憑證。請勿把憑證、密鑰或學生資料放入前端。

```sh
PORTAL_URL=https://example.invalid pnpm build
PORTAL_URL=https://example.invalid pnpm start
```

本專案的 [GitHub 原始碼](https://github.com/evoke-AI-lab/365-app-018-cantonese-tones) 與 `365.json` 的 `repoUrl` 相同。私人儲存庫只供獲授權成員使用。正式上架前須另行核對公開存取、素材授權、試教結果及入口設定。登記後保留原有 slug。詳見 [本機說明](README.md)。

## Development

Use Node.js 24 and pnpm 10.33.0. The first command block builds a standalone app with no login. Open the localhost link above. The second builds a portal app. Replace the example host at both build and run time. The portal signs each request. Identity credentials never belong in the browser. Health checks are on the app path followed by `/api/health`.

The language of the portal navigation follows the signed-in user or browser. The classroom activities use written Traditional Chinese and retain their original language examples. Use synthetic data for testing. Save work explicitly before closing the tab.

The learning activities are source modules, mounted directly on this Next.js page. Edit the entries below, run `pnpm lesson` and reload during development. Do not edit `public/work`. Keep the registered slug fixed. Check public access to `repoUrl` before portal registration. Clear media separately before redistribution.

- `main` → `lesson/room/main-boot.mjs` → `lesson/week-three/src/tones/main.js`

## Source

本版沿用 [Hillman 課堂遊戲範本](https://github.com/evoke-AI-lab/365-app-template/tree/a87e56224376c06cb071f1519522f79638ee5ccd)。原有課程及本次整合的來源版本分列在 [kit-origin.json](kit-origin.json)。

The current Hillman classroom game starter is based on revision `a87e56224376c06cb071f1519522f79638ee5ccd`. The provenance file identifies the earlier lesson source separately.

MIT 適用於程式碼。第三方程式、標誌、示例錄音、圖像和教材各有授權範圍。 / Code is MIT. Separate rights apply to third-party code, logos, sample recordings, artwork and classroom materials.

## 在課堂試用

<img src="lesson/resources/app-icon.svg" width="48" height="48" alt="">  [課堂畫面 / Activity preview](catalogue/preview.webp)

1. 由義賣攤位進入聲調比較。開啟「教師備課」，選擇時間及提問，投影一條問題。結束投影後檢查剛才的操作是否保留。
2. 「派題」只分享預設的活動和步驟。在同一裝置試用時可以列印任務紙。連結沿用入口的登入要求。
3. 學生在「檔案」儲存 `.dd365` 作品，核對下載後才確認。「回答與交功課」另存功課 PDF。經學校原有渠道收回檔案後，在「看功課」開啟同一活動的回應，最多 50 份。

聲調比較可用「買、賣」的中段示範。請學生先聽兩字，再按兩個讀數重聽同一段。這一份錄音中，「買」在中段上升，「賣」較平穩。按讀數會以原速播放相應的錄音片段，音量在片段兩端短暫漸變，避免出現雜音。未支援 Web Audio 的瀏覽器仍可播放整個字。不要以這位示範者的赫茲數值評核學生。

教師桌和活動共用分頁，沒有獨立權限。只分享題目視窗。使用同頁投影時，先停止分享螢幕再返回回應。完成後清除回應、關閉分頁，並按校方指引處理已下載的檔案。

「說話聲調的高低」是本作圖示。`lesson/mark.svg` 用於分頁，`catalogue/icon.png` 供目錄裁切。合併並公開後才可測試 `365.json` 的圖片網址。已登記作品須在入口另行核對圖示設定。修改提問請編輯 `lib/i18n.ts`，學科按鈕對應見 `lesson/room/routes.mjs`。

## Classroom check

1. Listen to 買 and 賣. Move the bread and tokens, then swap customer and seller roles. Open For teachers, pick a duration and project a prompt. Return to the activity and check that the last change is still there.
2. Assign shares the preset and the step only. Print a task sheet for a local trial. Portal links keep the existing sign-in requirements.
3. In Files, save and check the editable `.dd365` project. Download the PDF from My response separately. Collect responses through the school's usual channel. Review opens up to 50 responses for the same activity and view.

For the middle of 買 and 賣, listen first and then replay each highlighted section by pressing its reading. In these recordings, 買 rises and 賣 stays relatively level. The excerpt uses the original speed with brief fades on the cut edges. Browsers without Web Audio retain full-word playback. A pupil's voice can have a different range from the examples.

The desk shares this tab with the learner and has no role gate. Share only the question window. Stop screen sharing before returning to responses. Clear responses, close the tab and handle downloaded files according to the school's policy.

The compact tab icon is `lesson/mark.svg`. The directory crops `catalogue/icon.png`. Check the image URLs in `365.json` after the reviewed branch is merged and public. For existing listings, verify the portal's own image fields too. Edit prompts in `lib/i18n.ts` and subject bindings in `lesson/room/routes.mjs`. The language control applies to the shared tools and supported lesson screens.
