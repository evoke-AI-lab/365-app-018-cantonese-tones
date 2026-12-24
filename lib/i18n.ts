// Every string the app shows, in both languages. Add a key to both; TypeScript reports one that is missing.

export type Locale = 'zh-HK' | 'en'

const zhHK = {
  back: '返回 {brand}',
  loading: '正在準備課堂材料…',
  needsJs: '請啟用 JavaScript，再重新載入。',
  loadFailed: '課堂材料未能載入。請檢查連線或重新由入口網站開啟。',
  retry: '重新載入',
  starter: '這是開發範本。請先完成實際活動及測試，再加入課堂目錄。',
  credit: 'AI 額度 剩 {percent}%',
  source: '在 GitHub 查看原始碼',
  newTab: '（在新分頁開啟）',
  promptLabel: '想問 AI 甚麼？',
  send: '傳送',
  stop: '停止',
  answer: '回應',
  creditExhausted: '免費額度已用完',
  copyApp: '你可以在 GitHub 複製這個 App，用自己的 AI 服務（網址、金鑰和模型）執行。',
  aiPaused: 'AI 暫時停用',
  aiPausedWhy: '本網站這個月的免費 AI 預算已經用完，下個月會恢復。',
  rateLimited: '太頻密，請稍後再試',
  usageUnavailable: '用量服務暫時未能使用，請稍後再試。',
  accountInactive: '這個帳戶已停用。',
  reload: '登入已過期，請重新載入頁面。',
  invalidPrompt: '請輸入 1 至 4000 字。',
  error: '出現問題，請再試一次。',
  openFrom: '請由 {brand} 進入',
  openLink: '前往 {brand} 打開這個 App',
  notConfigured: '這個 App 尚未完成設定',
}

export type Key = keyof typeof zhHK

const en: Record<Key, string> = {
  back: 'Back to {brand}',
  loading: 'Preparing the activity…',
  needsJs: 'Enable JavaScript and reload the page.',
  loadFailed: 'Could not load the activity. Check the connection or reopen it from the portal.',
  retry: 'Reload',
  starter: 'Development starter. Complete and test the activity before adding it to a class catalogue.',
  credit: 'AI credit {percent}% left',
  source: 'View the source on GitHub',
  newTab: ' (opens in a new tab)',
  promptLabel: 'What would you like to ask the AI?',
  send: 'Send',
  stop: 'Stop',
  answer: 'Answer',
  creditExhausted: 'Your free AI credit is used up',
  copyApp: 'You can copy this app from GitHub and run it with your own AI service (its address, key and model).',
  aiPaused: 'AI is paused for now',
  aiPausedWhy: 'This site\'s free AI budget for this month is used up; it comes back next month.',
  rateLimited: 'Too many requests. Please try again shortly.',
  usageUnavailable: 'The usage service is not available at the moment. Please try again shortly.',
  accountInactive: 'This account is not active.',
  reload: 'Your session has expired. Please reload the page.',
  invalidPrompt: 'Please type between 1 and 4000 characters.',
  error: 'Something went wrong. Please try again.',
  openFrom: 'Please open this app from {brand}',
  openLink: 'Open this app from {brand}',
  notConfigured: 'This app is not set up yet',
}

const messages: Record<Locale, Record<Key, string>> = { 'zh-HK': zhHK, en }

/**
 * The first language in an Accept-Language header (browsers list them by preference) that the app knows, else Chinese.
 * Cantonese, which has a tag of its own (`yue`), is Chinese here.
 */
export function localeFrom(acceptLanguage: string | null): Locale {
  const known = (acceptLanguage ?? '').split(',').map((s) => /^\s*(zh|yue|en)\s*(?:[-;]|$)/i.exec(s)?.[1].toLowerCase())
  return known.find(Boolean) === 'en' ? 'en' : 'zh-HK'
}

/** The text for `key` in `locale`, with `{name}` placeholders filled from `values`. */
export function t(locale: Locale, key: Key, values: Record<string, string> = {}): string {
  return messages[locale][key].replace(/\{(\w+)\}/g, (m, name: string) => values[name] ?? m)
}

// Classroom interface. Question data is in the activity folder.
export const classroomTexts: Record<string,Record<Locale,string>> = {
  "k66e559ab12b0": {
    "zh-HK": "關閉",
    "en": "Close"
  },
  "kdbf2f1a0fb32": {
    "zh-HK": "已建立工作檔，可在本作品重新開啟。",
    "en": "Open the saved file here to resume."
  },
  "k5902114c52bf": {
    "zh-HK": "載入工作檔",
    "en": "Open project"
  },
  "k636f4f38bd61": {
    "zh-HK": "載入後會取代目前的進度。如要保留，請先下載原有工作檔。",
    "en": "Opening this file replaces this session. Save your current work first if you want to keep it."
  },
  "k97dd8d6de73f": {
    "zh-HK": "先儲存",
    "en": "Save first"
  },
  "k1800e4dbf3b7": {
    "zh-HK": "取消",
    "en": "Cancel"
  },
  "k454e67ce328c": {
    "zh-HK": "載入",
    "en": "Open"
  },
  "k4caa36f5d05c": {
    "zh-HK": "已載入工作檔。",
    "en": "Project opened."
  },
  "kdf10c5d6c7b4": {
    "zh-HK": "這份檔案不適用。請選擇本作品匯出的工作檔。",
    "en": "Choose a valid file previously saved from this activity."
  },
  "kc65c933569a5": {
    "zh-HK": "作品與顯示",
    "en": "Work and display"
  },
  "k559de1991d13": {
    "zh-HK": "匯出圖卡",
    "en": "Export a card"
  },
  "k89fa1b6c7de2": {
    "zh-HK": "下載工作檔",
    "en": "Save project"
  },
  "kade0b2af36a6": {
    "zh-HK": "開啟工作檔",
    "en": "Open project"
  },
  "k9901af49ec96": {
    "zh-HK": "教師手記與資料來源",
    "en": "Teaching notes and sources"
  },
  "k8ab674115cc3": {
    "zh-HK": "退出全螢幕",
    "en": "Exit full screen"
  },
  "kf46fc0c3957d": {
    "zh-HK": "全螢幕",
    "en": "Full screen"
  },
  "kf5acf9a9eed1": {
    "zh-HK": "重新開始",
    "en": "Start over"
  },
  "ka09f973fdea4": {
    "zh-HK": "活動內容只在這一頁處理。離開前請另存工作檔，在共用裝置上使用後請關閉分頁。",
    "en": "All activity data stays on this page. Save before leaving. Close the tab on a shared device."
  },
  "k8f3710caaef7": {
    "zh-HK": "教師手記",
    "en": "Teaching notes"
  },
  "k1017c63cd0b2": {
    "zh-HK": "資料來源",
    "en": "References"
  },
  "kfede16efe167": {
    "zh-HK": "作品圖卡",
    "en": "Your card"
  },
  "k46f9544fda95": {
    "zh-HK": "下載圖卡",
    "en": "Save PNG"
  },
  "k62ad7f590e2b": {
    "zh-HK": "列印",
    "en": "Print"
  },
  "k52e42641d4e4": {
    "zh-HK": "分享",
    "en": "Share"
  },
  "k1ab23415058a": {
    "zh-HK": "工作檔",
    "en": "Project"
  },
  "kf380772ecfb4": {
    "zh-HK": "分享前請核對畫面及文字，避免包含個人資料。",
    "en": "Check the picture and text for personal details before sharing."
  },
  "kab10523f10ed": {
    "zh-HK": "可先下載，再傳送圖卡。",
    "en": "Download the card to share it."
  },
  "kfd22e67bd4fb": {
    "zh-HK": "暫時未能匯出，請再試一次。",
    "en": "Could not export. Please try again."
  },
  "kef8921a9b938": {
    "zh-HK": "教師手記",
    "en": "Notes"
  },
  "kabe77e262114": {
    "zh-HK": "活動",
    "en": "Activities"
  },
  "k003afa5c8d12": {
    "zh-HK": "匯出",
    "en": "Export"
  },
  "kdc927c5c41c8": {
    "zh-HK": "更多選項",
    "en": "More"
  },
  "k8955ba2df942": {
    "zh-HK": "此裝置未能切換全螢幕。",
    "en": "Full screen is unavailable."
  },
  "ke9a6c94317f8": {
    "zh-HK": "重新開始？",
    "en": "Start over?"
  },
  "kfe2b2612ed6d": {
    "zh-HK": "這次活動的紀錄將會清除。",
    "en": "This clears the current activity."
  },
  "k68d21b50ec9c": {
    "zh-HK": "小彤",
    "en": "Tung"
  },
  "k40da43c0f9fa": {
    "zh-HK": "小朗",
    "en": "Long"
  },
  "k6e26e1de46b9": {
    "zh-HK": "菠蘿包",
    "en": "Bun"
  },
  "k8aab7c2bbdbc": {
    "zh-HK": "代幣",
    "en": "Token"
  },
  "k2868eccbadf1": {
    "zh-HK": "請檢查媒體音量，或在支援 MP3 的瀏覽器開啟。",
    "en": "Check media volume or open in a browser supporting MP3."
  },
  "kf343b051b436": {
    "zh-HK": "聽字音",
    "en": "Listen"
  },
  "k9c20871290f9": {
    "zh-HK": "送出麵包",
    "en": "Give the bun"
  },
  "k31ba96897ec1": {
    "zh-HK": "交付代幣",
    "en": "Hand over the token"
  },
  "kc9d0a359410d": {
    "zh-HK": "交易完成。換一個聲調，麵包會交給誰？",
    "en": "Swap the tone. Who gets the bun now?"
  },
  "k5e57af03a612": {
    "zh-HK": "麵包已送到買家。誰收取代幣？",
    "en": "The buyer has the bun. Who gets the token?"
  },
  "kdfae4d5d7628": {
    "zh-HK": "誰買了菠蘿包？",
    "en": "Who is buying the bun?"
  },
  "k1975662cb1f7": {
    "zh-HK": "誰在說話？",
    "en": "Who is speaking?"
  },
  "ke4ace1389bac": {
    "zh-HK": "聽",
    "en": "Listen"
  },
  "k5720a8bb56cd": {
    "zh-HK": "小彤在左，小朗在右。兩人站在學校義賣攤位前。",
    "en": "Tung is on the left and Long on the right at a school stall."
  },
  "k4a5efddc088f": {
    "zh-HK": "交給",
    "en": " to "
  },
  "k83d29f6e51f3": {
    "zh-HK": "只改聲調",
    "en": "Swap tone"
  },
  "k2a5174d17943": {
    "zh-HK": "換人說話",
    "en": "Swap speaker"
  },
  "k25d094fdc09c": {
    "zh-HK": "說的是「買」還是「賣」？",
    "en": " says “買” or “賣”?"
  },
  "k8a4e4872f317": {
    "zh-HK": "把物品拖到同學面前，或按下同學的名字。",
    "en": "Drag the item to a pupil or choose a name."
  },
  "kfb63a6604d89": {
    "zh-HK": "按喇叭，聽清楚這個字的聲調。",
    "en": "Tap the speaker and listen for the tone of the word."
  },
  "k0b47f5ae6fe2": {
    "zh-HK": "播放字音",
    "en": "Play the word"
  },
  "k11059a53c90a": {
    "zh-HK": "菠蘿包應該交給誰？",
    "en": "Who gets the pineapple bun?"
  },
  "ka6bf902acbce": {
    "zh-HK": "已完成",
    "en": "Trades"
  },
  "kd8afd68c879b": {
    "zh-HK": "重播",
    "en": "Replay"
  },
  "k1100b588f3b2": {
    "zh-HK": "學校義賣日",
    "en": "School fair"
  },
  "kb6e82485ebbb": {
    "zh-HK": "發言者",
    "en": "Speaker"
  },
  "k16a23d0c6623": {
    "zh-HK": "「買」的尾音上升，「賣」的音高較平穩。按字重聽。",
    "en": "Listen for the rise in 買 and the relatively steady pitch in 賣."
  },
  "kb8389e5d137e": {
    "zh-HK": "比較音高",
    "en": "See the pitch"
  },
  "kc1de1d6809a8": {
    "zh-HK": "兩人一起玩",
    "en": "For two players"
  },
  "k19774e769946": {
    "zh-HK": "一人照錄音讀出這個字，另一人分配麵包和代幣。完成後交換角色。",
    "en": "One pupil echoes the word. A partner gives out the bun and token. Then change roles."
  },
  "k8e02fcb39f66": {
    "zh-HK": "先聽錄音。",
    "en": "Listen first."
  },
  "k31493c1b1fb3": {
    "zh-HK": "買家要付出代幣。再想想誰收錢。",
    "en": "The buyer pays. Who collects the token?"
  },
  "kfa70bd8b4f61": {
    "zh-HK": "再聽一次。尾音上升表示這位同學想買麵包。",
    "en": "Listen again. A rising ending means this pupil wants to buy."
  },
  "k5f20d361162c": {
    "zh-HK": "按喇叭播放字音。",
    "en": "Tap the speaker first."
  },
  "kda068cf3f4ec": {
    "zh-HK": "聽音圖卡",
    "en": "Listening deck"
  },
  "k2e2430929c10": {
    "zh-HK": "首次答對",
    "en": "First try"
  },
  "k1595ecd130ab": {
    "zh-HK": "再次聆聽後答對",
    "en": "Correct on replay"
  },
  "ka707569fc0e7": {
    "zh-HK": "九組都答對了。請選兩個字，各說一句話。",
    "en": "All nine. Make a sentence with each of two words."
  },
  "kdd60f1a341c7": {
    "zh-HK": "耳朵表示第一次選錯的字。按圖比較兩個字音。",
    "en": "An ear marks a pair missed on the first try. Tap any picture to compare."
  },
  "k334e1030c754": {
    "zh-HK": "再玩一次",
    "en": "Play again"
  },
  "kceb79f5e419c": {
    "zh-HK": "我的紀錄",
    "en": "My record"
  },
  "kabe0290c70ba": {
    "zh-HK": "再聽一次",
    "en": "Listen again"
  },
  "ka2e91834e98c": {
    "zh-HK": "你聽到哪一幅圖？",
    "en": "Which picture did you hear?"
  },
  "k6f5e58050f18": {
    "zh-HK": "聽字音",
    "en": "Play the word"
  },
  "kd17d53e94057": {
    "zh-HK": "答對了",
    "en": "Correct"
  },
  "k1f647b0c32cc": {
    "zh-HK": "錄音是",
    "en": "You heard"
  },
  "k8dab27d5097c": {
    "zh-HK": "按圖重聽兩個字。",
    "en": "Tap each card to compare the recordings."
  },
  "k9f017de9edd8": {
    "zh-HK": "比較音高",
    "en": "Pitch detail"
  },
  "k754481e1412a": {
    "zh-HK": "看結果",
    "en": "Results"
  },
  "k3c3c3deda02f": {
    "zh-HK": "下一題",
    "en": "Next"
  },
  "k6a5fd981d4c2": {
    "zh-HK": "只選一幅。換一個聲調，意思會怎樣改變？",
    "en": "Choose a picture. How does the other tone change the meaning?"
  },
  "k46c7827a504a": {
    "zh-HK": "先按喇叭，再選圖。",
    "en": "Listen, then choose a picture."
  },
  "k3486382a1aba": {
    "zh-HK": "同一個音節，意思怎樣改變？",
    "en": "Same syllable. How does the meaning change?"
  },
  "k980eb7305dbb": {
    "zh-HK": "選擇一組字",
    "en": "Compare a pair"
  },
  "k80e8d06c5290": {
    "zh-HK": "兩個字的錄音音高估算",
    "en": "Estimated pitch for the two recordings"
  },
  "k235e5cfc1f7f": {
    "zh-HK": "留意聲音的後半段。「買」逐漸升高，「賣」較平。",
    "en": "Compare the second half of each sound. 買 rises while 賣 stays relatively level."
  },
  "k5475d7f38f97": {
    "zh-HK": "先不看線條重聽，再用手勢畫出音高。按圖卡中的字讀一句話。",
    "en": "Listen with your eyes closed, trace the sound with a hand gesture and use each word in a sentence."
  },
  "k7c52642cc524": {
    "zh-HK": "六聲對照",
    "en": "Six tones"
  },
  "k8d13bde2c015": {
    "zh-HK": "交換兩線",
    "en": "Swap lines"
  },
  "k669cc30c182b": {
    "zh-HK": "按字播放並更換實線。按「交換兩線」保留該字，然後選另一個比較。",
    "en": "Tap a word for the solid line. Swap lines to keep that word and compare another."
  },
  "k54020d67f44f": {
    "zh-HK": "兩個 si 音節的錄音音高估算",
    "en": "Estimated pitch for two si recordings"
  },
  "k0c98624d3bb9": {
    "zh-HK": "線條是這位發音人在錄音中的音高估算。橫軸為秒，縱軸為赫茲。空白表示沒有可靠讀數。每個人的音域不同。",
    "en": "The estimated pitch of this one speaker is plotted in Hz over seconds. Gaps have no reliable estimate. Individual voices vary."
  },
  "k04e516cc767d": {
    "zh-HK": "讓學生先聽一個字，再以實物的流向解釋意思。適合小學中文、非華語學生和粵語初學者。",
    "en": "Primary Chinese and Cantonese learners can use the direction of an exchange to explain a word they heard."
  },
  "k17bbcd655927": {
    "zh-HK": "義賣遊戲 · 3 分鐘",
    "en": "School fair · 3 min"
  },
  "kcd1f041ab3ec": {
    "zh-HK": "留意喇叭指向的發言者。若小彤說「買」，麵包給小彤，代幣給小朗。按「只改聲調」後，請學生解釋為何收款人換了。",
    "en": "Follow the speech bubble. If Tung says 買, she gets the bun and Long collects the token. Swap tones and ask why the payee changes."
  },
  "k1863965c1deb": {
    "zh-HK": "先聽後看 · 4 分鐘",
    "en": "Listen first · 4 min"
  },
  "k6ae1ca4c4905": {
    "zh-HK": "每題只有一段單字錄音。選圖後可以按兩幅圖重聽。九組完成後會重試答錯的字，圖卡對調位置。",
    "en": "Each prompt is an isolated word. Listen to both cards after choosing. Missed words return after nine pairs, with the images reversed."
  },
  "kad4fec052762": {
    "zh-HK": "用手勢表示音高 · 3 分鐘",
    "en": "Trace the pitch · 3 min"
  },
  "k6cde9d1b1013": {
    "zh-HK": "比較「買、賣」，再試「詩、史、試、時、市、事」。先聽，後看圖，最後各用一字作句。",
    "en": "Compare 買 and 賣, then try the six si recordings. Listen, look and use two words in sentences."
  },
  "kf3b33d8e3513": {
    "zh-HK": "這些是同一位香港成年男性的示範錄音，兩位小朋友只代表遊戲中的角色。每字示範一種讀法。口語變調、多音字和其他讀法可由教師補充。系統不錄音或評分學生的發音。",
    "en": "A single adult speaker recorded all syllables. The pupils illustrate the roles. Different readings and connected-speech tone changes are possible. The activity does not record or grade a learner’s voice."
  },
  "k4acea4a8d521": {
    "zh-HK": "錄音 © 粵音資料集叢，CC BY 4.0。26 段原有錄音轉為 MP3，音高以短時差分估算。攤位為人工智能輔助繪製的虛構場景。",
    "en": "Recordings © 粵音資料集叢, CC BY 4.0. 26 recordings transcoded to MP3. Pitch estimated by short-window differences. The stall is a fictional AI-assisted illustration."
  },
  "kcaa10aaea28f": {
    "zh-HK": "義賣日的交易紀錄",
    "en": "Charity stall receipt"
  },
  "kd35dd02fcfc6": {
    "zh-HK": "聽音選圖紀錄",
    "en": "Picture listening record"
  },
  "kbc1e088c9cc6": {
    "zh-HK": "我的聲調對照",
    "en": "My pitch comparison"
  },
  "kb2dfca269335": {
    "zh-HK": "完成交易",
    "en": "Trades"
  },
  "k3ad74b6ab3f7": {
    "zh-HK": "一次完成",
    "en": "Without a retry"
  },
  "k3ef3bee7add6": {
    "zh-HK": "上一位發言者",
    "en": "Last speaker"
  },
  "k8bb02832e2bd": {
    "zh-HK": "討論",
    "en": "Talk about it"
  },
  "ka53da7cee525": {
    "zh-HK": "如果發言者改說另一個字，誰會收到代幣？",
    "en": "If the speaker changes the tone, who gets the token?"
  },
  "k47557170cb65": {
    "zh-HK": "重試後答對",
    "en": "On retry"
  },
  "k499de10198b2": {
    "zh-HK": "要重溫的字",
    "en": "Review"
  },
  "kbaac15983094": {
    "zh-HK": "口頭練習",
    "en": "Speak"
  },
  "k942e413d158b": {
    "zh-HK": "選同一組的兩個字，各說一句話。",
    "en": "Use both words of one pair in different sentences."
  },
  "k3b0d1e91c95d": {
    "zh-HK": "紀錄最近三十次交易。圖中的小彤在左，小朗在右。",
    "en": "Last 30 trades. Tung stands on the left, Long on the right."
  },
  "kde0c92982f72": {
    "zh-HK": "錄音的音高估算，單位為赫茲和秒。語境可能改變讀法。",
    "en": "Pitch estimates in Hz over seconds. Readings can change with context."
  },
  "ka56234975871": {
    "zh-HK": "義賣攤位",
    "en": "Stall"
  },
  "k57561e167a63": {
    "zh-HK": "聽音選圖",
    "en": "Picture game"
  },
  "k57625f0debd3": {
    "zh-HK": "聲調比較",
    "en": "Tones"
  },
  "k388999009e7f": {
    "zh-HK": "請選擇一幅圖。",
    "en": "Choose a picture."
  }
}
