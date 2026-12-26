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

// The two languages of the shared desk and the authored task prompts.
export const dd365Texts = {
  'zh-HK': {
    graphics: '繪圖方式',
    flat: '另開輕量版',
    depth: '另開立體版',
    alternate: '從示例開始，本頁保留。立體效果視裝置的圖像處理能力而定。',
    flatOn: '正在使用輕量繪圖。學習任務及計算方式維持不變。',
    chapters: '章節',
    back: '返回作品目錄',
    about: '作品資料',
    native: '顯示原有工具列',
    nativeOff: '收起原有工具列',
    home: '活動',
    common: '課堂工具',
    actions: '學科操作',
    undo: '復原',
    redo: '重做',
    restart: '另開一次活動',
    retry: '重新開始',
    retryBody: '另開一頁由示例開始，本頁的進度會保留至關閉為止。',
    fresh: '開啟新分頁',
    cancel: '取消',
    disabled: '目前沒有可以復原的步驟。',
    original: '原有工具',
    files: '檔案',
    desk: '教學',
    close: '關閉',
    return: '返回活動',
    done: '完成',
    lang: '切換課堂工具語言至英文',
    language: 'EN',
    frameOnly: '課堂工具已切換為繁體中文，原有教材保留原文。',
    fullLang: '已切換至繁體中文。',
    room: '教師桌',
    plan: '備課',
    send: '派題',
    review: '看回應',
    team1: '個人',
    team2: '二人一組',
    team3: '小組',
    length: '課堂時間',
    minutes: '分鐘',
    timed: '建議時間',
    step0: '想一想',
    step1: '動手做',
    step2: '說明發現',
    step: '步驟',
    next: '下一步',
    prev: '上一步',
    board: '投影題目',
    boardNow: '在本頁投影',
    second: '另開投影視窗',
    otherWindow: '投影視窗已開啟。請只分享題目視窗。',
    focus: '顯示投影視窗',
    end: '結束投影',
    hide: '遮蓋題目',
    reveal: '顯示題目',
    covered: '已暫停投影',
    free: '請看老師示範',
    start: '開始計時',
    pause: '暫停計時',
    clearTime: '重新計時',
    timeEnd: '時間到',
    pen: '畫筆',
    rubber: '清除筆畫',
    hideToolbar: '隱藏工具列',
    view: '檢視',
    question: '本節問題',
    penHint: '在題目上畫線，或點選起點和終點。切換步驟後可返回查看。',
    presentHint: '投影只顯示預設題目和課堂筆畫。請在返回教學頁前停止分享螢幕。',
    blocked: '視窗未能開啟。請選「在本頁投影」。',
    onPage: '結束後返回本頁活動。',
    showWork: '示範目前作品',
    showWorkHint: '這會顯示作品現有內容。請先檢查姓名、相片和答案。',
    nativeGuide: '原有教學指引',
    more: '教學提示與資料',
    expected: '學習成果',
    check: '課前留意',
    choose: '選擇開場步驟',
    handout: '下載任務紙',
    print: '列印或另存 PDF',
    assignBody: '學生開啟後會看見所選步驟，然後進入相同的活動示例。',
    link: '複製題目連結',
    qr: '學生題目二維碼',
    noLink: '這個版本只在本機使用。請投影題目或下載任務紙交給學生。',
    noState: '連結只包含預設步驟，不會傳送目前作品、姓名或答案。學生仍須有權使用學校入口。',
    copied: '已複製題目連結。',
    selectLink: '請複製已選取的網址。',
    openTask: '開始活動',
    safety: '不含作答資料',
    taskHint: '活動後，在「檔案」開啟「學習卡」，寫下自己的發現。',
    filesTitle: '作品與學習卡',
    work: '目前作品',
    continue: '繼續編輯',
    save: '下載工作檔',
    open: '開啟工作檔',
    solo: '課堂紀錄',
    card: '學習卡',
    cardHint: '寫下觀察，下載後交給老師。',
    fileHint: '工作檔和學習卡用途不同。離開前請另存所需檔案。',
    noFile: '目前畫面可另存學習卡。',
    tip: '只保留在這個分頁，不會自動交給老師。',
    safe: '毋須填寫姓名。請避免寫入個人資料。',
    a0: '我的想法',
    a1: '我做了甚麼',
    a2: '我的證據',
    ph0: '我原先認為……',
    ph1: '我改動了……',
    ph2: '我觀察到……因此……',
    openCard: '開啟學習卡',
    downloadCard: '下載學習卡',
    printCard: '列印學習卡',
    workCard: '交給老師的檔案為 .dd365card。原有作品請另存工作檔。',
    nothing: '請先寫下一項觀察。',
    wrong: '這份學習卡不適用。請核對作品編號、活動和檔案內容。',
    replace: '用檔案取代現有學習卡？',
    replaceHint: '目前這張學習卡的內容將會被取代，課堂作品維持不變。',
    confirm: '確認取代',
    ready: '已建立下載，請檢查下載資料夾。',
    opened: '已開啟本作品的學習卡。',
    reviewTitle: '比較同一題的回應',
    collect: '開啟學生學習卡',
    moreCards: '加入學習卡',
    how: '請學生從「檔案」下載學習卡，經學校原有渠道交回。可一次選取多份檔案，在本機並排閱讀。',
    accepts: '只讀取本活動的 .dd365card，每次課堂最多 50 份。關閉分頁後清除。',
    loaded: '已讀取',
    omit: '未能加入',
    badGroup: '只接受本活動的有效學習卡。請核對檔案、大小和數量。',
    clearGroup: '清除這批回應',
    areYouSure: '從本頁清除全部回應？',
    stillThere: '原來下載的檔案不會刪除。',
    clear: '清除',
    blank: '未填寫',
    side: '選兩份並排閱讀',
    response: '學習卡',
    prevCard: '上一份',
    nextCard: '下一份',
    error: '這個操作暫時未能使用，請查看原有工具。',
    challenge: '課堂任務紙',
    demo: '放大示範',
    stop: '停止',
    status: '投影中',
    notice: '資料只在本機處理',
    guide: '操作說明',
    shortcuts: '投影時可用左右鍵轉頁、空白鍵計時、P 鍵畫線、Esc 鍵離開。',
    fileClass: '下載及分享',
    report: '學習卡摘要',
    take: '用此步驟開始',
    join: '學生預覽',
    manual: '返回教師桌',
    nativeTip: '學科工具可在原有工作區使用。',
    mode: '顯示選項',
    tag: '課堂',
  },
  en: {
    graphics: 'Rendering',
    flat: 'Open a lighter view',
    depth: 'Open the 3D view',
    alternate: 'The example opens in a new tab. The current tab stays open. 3D depends on device support.',
    flatOn: 'The lighter view keeps the same task and calculations.',
    chapters: 'Chapters',
    back: 'Back to the collection',
    about: 'About this activity',
    native: 'Show original toolbar',
    nativeOff: 'Hide original toolbar',
    home: 'Activity',
    common: 'Class tools',
    actions: 'Activity controls',
    undo: 'Undo',
    redo: 'Redo',
    restart: 'Open a fresh activity',
    retry: 'Start over',
    retryBody: 'A fresh example will open in a new tab. Work in this tab stays here until you close it.',
    fresh: 'Open in a new tab',
    cancel: 'Cancel',
    disabled: 'There is nothing to undo yet.',
    original: 'Original tools',
    files: 'Files',
    desk: 'Teach',
    close: 'Close',
    return: 'Back to activity',
    done: 'Done',
    lang: 'Switch class tools to Traditional Chinese',
    language: '繁',
    frameOnly: 'Class tools are now in English. The lesson retains its original language.',
    fullLang: 'Switched to English.',
    room: 'Teacher desk',
    plan: 'Plan',
    send: 'Assign',
    review: 'Review',
    team1: 'Individual',
    team2: 'Pairs',
    team3: 'Groups',
    length: 'Lesson time',
    minutes: 'min',
    timed: 'Suggested time',
    step0: 'Think',
    step1: 'Try',
    step2: 'Explain',
    step: 'Step',
    next: 'Next',
    prev: 'Back',
    board: 'Present',
    boardNow: 'Present here',
    second: 'Open board window',
    otherWindow: 'Board open. Share only the question window.',
    focus: 'Show board window',
    end: 'End presentation',
    hide: 'Cover',
    reveal: 'Reveal',
    covered: 'Screen covered',
    free: 'Watch the demonstration',
    start: 'Start timer',
    pause: 'Pause timer',
    clearTime: 'Restart timer',
    timeEnd: 'Time is up',
    pen: 'Pen',
    rubber: 'Clear marks',
    hideToolbar: 'Hide tools',
    view: 'View',
    question: 'Lesson question',
    penHint: 'Draw, or tap two endpoints. Your marks stay with this step.',
    presentHint: 'The board shows preset prompts and marks only. Stop sharing before you return to the desk.',
    blocked: 'Window unavailable. Choose Present here.',
    onPage: 'Return to this activity after presenting.',
    showWork: 'Show current work',
    showWorkHint: 'The current work will be visible. Check names, photos and answers first.',
    nativeGuide: 'Activity guide',
    more: 'Notes and sources',
    expected: 'Outcome',
    check: 'Before class',
    choose: 'Start at',
    handout: 'Save task sheet',
    print: 'Print or save PDF',
    assignBody: 'Students see the chosen prompt, then enter the same example.',
    link: 'Copy task link',
    qr: 'Student task QR code',
    noLink: 'This version is local. Present the prompt or give students the task sheet.',
    noState:
      'Links contain a preset step only. No session, names or answers are sent. Students need access to the site.',
    copied: 'Link copied.',
    selectLink: 'Copy the selected address.',
    openTask: 'Start activity',
    safety: 'No responses included',
    taskHint: 'After the activity, open Response card in Files to record a finding.',
    filesTitle: 'Work and responses',
    work: 'Current work',
    continue: 'Keep editing',
    save: 'Save project',
    open: 'Open project',
    solo: 'Class record',
    card: 'Response card',
    cardHint: 'Record a finding and give the file to your teacher.',
    fileHint: 'Projects and response cards are separate. Save what you need before leaving.',
    noFile: 'Save a response card for this activity.',
    tip: 'Kept in this tab only. Nothing is sent automatically.',
    safe: 'No name needed. Leave out personal details.',
    a0: 'My prediction',
    a1: 'What I tried',
    a2: 'My evidence',
    ph0: 'At first I thought…',
    ph1: 'I changed…',
    ph2: 'I noticed… so…',
    openCard: 'Open response',
    downloadCard: 'Save response',
    printCard: 'Print response',
    workCard: 'Give the .dd365card file to your teacher. Save the project separately.',
    nothing: 'Add one observation first.',
    wrong: 'This card cannot be used here. Check the activity and the file.',
    replace: 'Replace this response with the selected file?',
    replaceHint: 'Only the response card will be replaced. Your activity stays intact.',
    confirm: 'Replace',
    ready: 'Download started. Check your Downloads.',
    opened: 'Response card opened.',
    reviewTitle: 'Compare responses',
    collect: 'Open student cards',
    moreCards: 'Add cards',
    how: 'Students save a card in Files and hand it in through your existing channel. Select several files to compare them here.',
    accepts: 'Only .dd365card files for this activity. Up to 50 in this tab. Closing the tab clears the list.',
    loaded: 'Loaded',
    omit: 'Skipped',
    badGroup: 'Check the activity, file size and the 50-card limit.',
    clearGroup: 'Clear these cards',
    areYouSure: 'Remove all responses from this tab?',
    stillThere: 'Your downloaded files will be untouched.',
    clear: 'Clear',
    blank: 'No response',
    side: 'Choose two to compare',
    response: 'Response',
    prevCard: 'Previous card',
    nextCard: 'Next card',
    error: 'This action is unavailable. Check the original toolbar.',
    challenge: 'Task sheet',
    demo: 'Enlarge activity',
    stop: 'Stop',
    status: 'Presenting',
    notice: 'Processed on this device',
    guide: 'Controls',
    shortcuts: 'On the board, use arrows to step, Space for the timer, P to mark and Esc to exit.',
    fileClass: 'Download and share',
    report: 'Response summary',
    take: 'Use this step',
    join: 'Preview as a student',
    manual: 'Return to desk',
    nativeTip: 'Use subject tools on the original stage.',
    mode: 'Display options',
    tag: 'Class',
  },
}
export const dd365Lessons = {
  main: {
    id: '018',
    view: 'main',
    slug: 'cantonese-tones',
    area: 'express',
    subject: {
      'zh-HK': '中國語文',
      en: 'Cantonese',
    },
    team: 2,
    doIt: {
      'zh-HK': '聽「買」和「賣」，移動麵包和代幣，再交換顧客和店員的角色。',
      en: 'Listen to 買 and 賣. Move the bread and tokens, then swap customer and seller roles.',
    },
    explain: {
      'zh-HK': '只改一個聲調，物件移動的方向有何不同？用一輪交易說明。',
      en: 'How did the direction of exchange change with one tone? Demonstrate a transaction.',
    },
    expect: {
      'zh-HK': '一次交易重演與聲調比較',
      en: 'A replay of the exchange and a tone comparison',
    },
    limit: {
      'zh-HK': '音高曲線只供觀察，不能用作診斷或評級。接受自然語速及口音差異。',
      en: 'Pitch curves support observation, not a diagnosis or grade. Allow for natural variation.',
    },
    title: {
      'zh-HK': '粵講粵啱',
      en: 'Buying or Selling?',
    },
    ask: {
      'zh-HK': '只改一個聲調，誰要付錢？',
      en: 'Can one tone change who pays for the bun?',
    },
    start: '',
    dark: false,
    accent: '#9b3753',
    feature: false,
  },
}

export const dd365Files = {
  main_primary_1: {
    'zh-HK': '匯出圖卡與列印',
    en: 'Export or print a card',
  },
}
