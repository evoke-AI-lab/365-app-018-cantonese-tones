# DD365 018　粵講粵啱 · Buying or Selling?

2027 年 1 月 18 日 · 粵語聆聽 · 本機候選版

只改一個聲調，誰應該收到菠蘿包？課堂可由一人跟讀錄音，另一人分配麵包和代幣，然後交換工作。操作教學只標示要試的地方，學生自行作答。

| 活動 | 怎樣試 | 說明結果 |
| --- | --- | --- |
| [義賣攤位](http://localhost:3651/?tour=1#shop) | 先看喇叭指向誰，聽完才拖動物品，或按同學的名字。 | 「只改聲調」保留發言者。「換人說話」保留同一個字。比較最近兩筆交易，說出誰收款。按「隨機再試」測試聽辨能力。 |
| [聽音選圖](http://localhost:3651/?tour=1#cards) | 聽完再選圖，按兩幅圖重聽。首次選錯的組別會在九題後調換位置再出現一次。 | 標記一組想再練習的字，各造一句。 |
| [聲調比較](http://localhost:3651/?tour=1#lab) | 依次或倒序播放，聽完兩個字才顯示音高線。選開頭、中段或結尾，按讀數重聽所選片段，寫下觀察。 | 試「六聲對照」，先按字更換實線。按「交換兩線」保留該字，再選另一個。 |

「檔案」內的「儲存進度」下載一份可重開的 `.dd365`，保留三頁的進度和筆記，支援舊版作品。瀏覽器不會自動儲存。請在裝置上找到檔案，才按「已找到作品檔」。取消下載後請保留分頁，再次儲存。「匯出」只產生目前活動的 PNG 圖卡。「加入回應」會把選定的證據帶到「回答與交功課」，功課 PDF 另存。

兩個角色使用同一位香港成人的 26 段示範錄音。請同學互相讀給對方聽，留意音域不同時仍能分辨的升降。音高估算只供比較，系統不會錄音或評分。資料來源及授權見 [語音及插畫權利](notices/week-three/DATA.md)。音訊及音高資料按 CC BY 4.0 授權，程式碼使用 MIT。

## Classroom activity

Who gets the pineapple bun when one tone changes? One partner echoes a word and the other hands out the bun and token. Swap jobs. The walkthrough points to controls and leaves the decisions to the pupils.

1. **Stall.** Follow the speech bubble and listen to the whole clip. Drag an item or choose a name. Swap tone keeps the speaker. Swap speaker keeps the word. Explain who gets paid in the last two trades. Use Random round to practise without a fixed pattern.
2. **Picture game.** Choose a picture after listening. Replay either word. First misses return once after nine pairs with the pictures reversed. Bookmark a pair to practise.
3. **Tones.** Play both clips in either order before revealing the lines. Choose a section, tap each reading to hear that part of the original word and describe the difference. In Six tones, tap a character to replace the solid line. Swap lines to hold that word and choose another.

Use Files → Save progress for one editable `.dd365` covering all three tabs. Older work files remain readable. There is no autosave. Only confirm after locating the download. If you cancel, leave the page open and request another copy. Export makes a PNG of the current activity. Add to response copies selected evidence to My response. Save its PDF separately.

All 26 recordings use one adult Hong Kong speaker. The two pupils are roles. Compare voices by reading aloud to each other. The app never records or grades anyone's voice. The [recordings and pitch data](notices/week-three/DATA.md) carry CC BY 4.0. The code uses MIT.

## Development · 開發

使用 Node.js 24 和 pnpm 10.33.0。活動可離線運作，登記網址為 `cantonese-tones`。以下指令依次安裝套件、執行測試、啟動開發模式及建立本機預覽。獨立及入口建置的說明見 [SUBJECT.md](SUBJECT.md)。

Use Node.js 24 and pnpm 10.33.0. The activity runs locally without an external API. Keep the registered slug `cantonese-tones`. Run the development server and local preview separately. See [SUBJECT.md](SUBJECT.md) for standalone and portal builds.

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm dev
node scripts/preview.mjs /absolute/path/to/a/new/folder
```

編輯 `lesson/week-three/src/tones/` 的活動、`lib/subject.ts` 的雙語內容、`lib/i18n.ts` 的課程及 `lesson/walkthrough.json` 的導賞目標。課堂範本會在建置時產生 `public/work`。

Edit the activity under `lesson/week-three/src/tones/`, bilingual text in `lib/subject.ts`, lesson plans in `lib/i18n.ts` and tour targets in `lesson/walkthrough.json`. The template generates `public/work` during preparation.

## 保留作品 · Keep work

在「檔案」可選擇保留作品，預設關閉。保留攤位遊戲和聲調練習進度。課堂回應請另存。裝置副本只適用於同一瀏覽器。若管理員已為本程式開啟 365 帳戶儲存，使用者可另行確認保留帳戶副本，供同一帳戶跨裝置取回。請勿輸入私人資料。在共用電腦只用作品檔，並保留最新的下載檔案作備份。刪除副本後，已開啟的作品仍在本頁。

In Files, keeping work is off by default. Keeps the stall game and tone practice. Save classroom responses separately. A device copy stays in this browser. Where a portal administrator has enabled storage for this app, the user can confirm an account copy for use on another device. Use project files on shared computers. Keep personal details out of the work and download a backup. Removing a copy leaves the current page open.
