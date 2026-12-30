export const verbs = [
  ['買', 'maai5', 'buy'],
  ['賣', 'maai6', 'sell'],
]
export const words = [
  [
    ['書', 'syu1', 'book'],
    ['樹', 'syu6', 'tree'],
  ],
  [
    ['糖', 'tong4', 'sweets'],
    ['湯', 'tong1', 'soup'],
  ],
  [
    ['魚', 'jyu4', 'fish'],
    ['雨', 'jyu5', 'rain'],
  ],
  [
    ['衣', 'ji1', 'shirt'],
    ['椅', 'ji2', 'chair'],
  ],
  [
    ['馬', 'maa5', 'horse'],
    ['媽', 'maa1', 'mother'],
  ],
  [
    ['鞋', 'haai4', 'shoe'],
    ['蟹', 'haai5', 'crab'],
  ],
  [
    ['燈', 'dang1', 'lamp'],
    ['凳', 'dang3', 'stool'],
  ],
  [
    ['紙', 'zi2', 'paper'],
    ['字', 'zi6', 'character'],
  ],
  [
    ['遮', 'ze1', 'umbrella'],
    ['蔗', 'ze3', 'sugar cane'],
  ],
]
export const six = [
  ['詩', 'si1', 'poem'],
  ['史', 'si2', 'history'],
  ['試', 'si3', 'try'],
  ['時', 'si4', 'time'],
  ['市', 'si5', 'market'],
  ['事', 'si6', 'event'],
]
export const tones = [
  ['陰平', 'high level'],
  ['陰上', 'high rising'],
  ['陰去', 'mid level'],
  ['陽平', 'low falling'],
  ['陽上', 'low rising'],
  ['陽去', 'low level'],
]

export function trade(speaker, verb) {
  const buyer = speaker ^ verb
  return [buyer, 1 - buyer]
}
const seed = () => Math.floor(Math.random() * 4294967296)
export function deck(start = seed()) {
  let n = start >>> 0
  const next = () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0
    return n / 4294967296
  }
  const cards = words.map((_, i) => [i, Math.floor(next() * 2), Math.floor(next() * 2)])
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1))
    ;[cards[i], cards[j]] = [cards[j], cards[i]]
  }
  return cards
}
export function initial(n = seed()) {
  return {
    who: 0,
    verb: n % 2,
    step: 0,
    heard: false,
    misses: 0,
    turns: [],
    practice: n,
    draw: deck(n),
    at: 0,
    answers: [],
    listened: false,
    focus: -1,
    spot: 0,
    second: 1,
    mode: 'shop',
    family: 'words',
    studies: {},
    marked: -1,
  }
}
export const pairAt = (s) => s.draw[s.at]
export function choose(s, person) {
  if (s.step === 2 || !s.heard || !num(person, 1)) return false
  if (trade(s.who, s.verb)[s.step] !== person) {
    s.misses = Math.min(20, s.misses + 1)
    return true
  }
  s.step++
  if (s.step === 2) s.turns = s.turns.slice(-29).concat([[s.who, s.verb, s.misses]])
  return true
}
export function resume(s, flip = false) {
  if (flip) s.verb ^= 1
  else s.who ^= 1
  s.heard = false
  s.step = 0
  s.misses = 0
}
// After the controlled comparisons, make both role and tone unpredictable.
export function nextChallenge(s, n = seed()) {
  if (s.step !== 2) return false
  resume(s)
  s.who = n & 1
  s.verb = (n >>> 1) & 1
  return true
}
export function decide(s, answer) {
  const q = pairAt(s)
  if (!s.listened || !q || !num(answer, 1) || s.at < s.answers.length) return false
  s.answers.push(answer)
  // One delayed retry per missed pair, with the picture order reversed.
  if (s.at < words.length && answer !== q[1]) s.draw.push([q[0], q[1], 1 - q[2]])
  return true
}
export function fix(s) {
  if (s.at >= s.answers.length) return
  s.at++
  s.listened = false
}
export function redeal(s, n = seed()) {
  s.marked = -1
  s.practice = n
  s.draw = deck(n)
  s.at = 0
  s.listened = false
  s.answers = []
}
export function totals(s) {
  const wrong = []
  let hits = 0,
    corrected = 0
  for (let i = 0; i < s.answers.length; i++) {
    if (i < words.length) {
      if (s.answers[i] === s.draw[i][1]) hits++
      else wrong.push(s.draw[i][0])
    } else if (s.answers[i] === s.draw[i][1]) corrected++
  }
  return {
    matches: s.turns.length,
    perfect: s.turns.filter((r) => r[2] === 0).length,
    wrong,
    hits,
    corrected,
  }
}
function num(x, max) {
  return Number.isInteger(x) && x >= 0 && x <= max
}
export function clean(x) {
  if (
    !x ||
    !num(x.practice, 4294967295) ||
    ![x.who, x.verb].every((v) => num(v, 1)) ||
    !num(x.step, 2) ||
    !num(x.misses, 20) ||
    !['shop', 'cards', 'lab'].includes(x.mode)
  )
    return null
  if (typeof x.heard !== 'boolean' || typeof x.listened !== 'boolean' || (!x.heard && (x.step || x.misses)))
    return null
  if (
    !Array.isArray(x.turns) ||
    x.turns.length > 30 ||
    !x.turns.every((t) => Array.isArray(t) && t.length === 3 && num(t[0], 1) && num(t[1], 1) && num(t[2], 20))
  )
    return null
  if (x.step === 2 && JSON.stringify(x.turns.at(-1)) !== JSON.stringify([x.who, x.verb, x.misses]))
    return null
  if (
    !num(x.at, 18) ||
    !Array.isArray(x.answers) ||
    x.answers.length > 18 ||
    x.answers.length < x.at ||
    x.answers.length > x.at + 1 ||
    !x.answers.every((a) => num(a, 1))
  )
    return null
  if (!Number.isInteger(x.focus) || !num(x.focus + 1, 9) || !num(x.spot, 5) || !num(x.second, 5) || x.spot === x.second) return null
  const s = initial(x.practice)
  for (const a of x.answers) {
    s.listened = true
    if (!decide(s, a)) return null
    if (s.at < x.at) fix(s)
  }
  if (
    JSON.stringify(x.draw) !== JSON.stringify(s.draw) ||
    (s.listened && !x.listened) ||
    (!pairAt(s) && x.listened)
  )
    return null
  for (const k of ['who', 'verb', 'step', 'heard', 'misses', 'listened', 'focus', 'spot', 'second', 'mode'])
    s[k] = x[k]
  s.turns = x.turns.map((t) => t.slice())
  // Version 1 projects from the first stall have no lab or practice bookmark.
  if (Object.hasOwn(x, 'family')) {
    if (!['words', 'six'].includes(x.family)) return null
    s.family = x.family
  }
  if (Object.hasOwn(x, 'marked')) {
    if (x.marked !== -1 && (!num(x.marked, words.length - 1) ||
        !x.answers.some((_, i) => x.draw[i][0] === x.marked))) return null
    s.marked = x.marked
  }
  if (Object.hasOwn(x, 'studies')) {
    if (!x.studies || typeof x.studies !== 'object' || Array.isArray(x.studies)) return null
    for (const [key, entry] of Object.entries(x.studies)) {
      if (!pairIds.has(key) || !entry || !num(entry.heard, 3) ||
          typeof entry.shown !== 'boolean' || (entry.shown && entry.heard !== 3) ||
          (entry.part !== -1 && !num(entry.part, 2)) ||
          (entry.heard !== 3 && (entry.part !== -1 || entry.note !== '')) ||
          typeof entry.note !== 'string' || entry.note.length > noteLimit ||
          /[\u0000-\u0008\u000B-\u001F\u007F\u202A-\u202E\u2066-\u2069]/.test(entry.note)) return null
      const { heard, shown, part, note } = entry
      s.studies[key] = { heard, shown, part, note }
    }
  }
  return s
}
// Estimate a legible trace by discarding transient boundary effects.
// Times are in seconds, frequency in Hz. No generated audio.
export function points(arr) {
  const voiced = arr.flatMap((v, i) => (v === null ? [] : [i]))
  const left = voiced[2],
    right = voiced.at(-3)
  const trace = arr.map((_, i) => {
    if (i < left || i > right || arr[i] === null) return null
    const vals = arr
      .slice(i - 2, i + 3)
      .filter((a) => a >= 80 && a <= 260)
      .sort((a, b) => a - b)
    return vals.length >= 3 ? [i * 0.01 + 0.023, vals[Math.floor(vals.length / 2)]] : null
  })
  // Ignore isolated fragments of at most three samples after a gap or a
  // large frame-to-frame jump. Never interpolate across an unreliable region.
  let begin = 0
  for (let i = 0; i <= trace.length; i++) {
    const current = trace[i]?.[1], last = trace[i - 1]?.[1]
    if (current && last && Math.max(current, last) / Math.min(current, last) <= 1.25) continue
    if (i - begin <= 3) trace.fill(null, begin, i)
    begin = current ? i : i + 1
  }
  return trace
}

export const noteLimit = 120
export const currentPair = (s) => s.family === 'six'
  ? [six[s.spot], six[s.second]]
  : s.focus < 0 ? verbs : words[s.focus]
const keyOf = (pair) => pair.map((w) => w[1]).sort().join('.')
const pairIds = new Set([
  ...[verbs, ...words].map(keyOf),
  ...six.flatMap((word, i) => six.slice(i + 1).map((other) => keyOf([word, other]))),
])
const blank = () => ({ heard: 0, shown: false, part: -1, note: '' })
// Merely visiting a page must not insert observations into the student's work.
export const study = (s) => s.studies[keyOf(currentPair(s))] ?? blank()
function bitFor(key, code) {
  const i = key.split('.').indexOf(code)
  return i < 0 ? 0 : 1 << i
}
export function hasHeard(s, code) {
  return (study(s).heard & bitFor(keyOf(currentPair(s)), code)) !== 0
}
export function recordClip(s, code) {
  const key = keyOf(currentPair(s))
  const bit = bitFor(key, code)
  if (!bit || hasHeard(s, code)) return false
  const value = s.studies[key] ??= blank()
  value.heard |= bit
  return true
}
export function seeTrace(s) {
  const value = study(s)
  if (value.heard !== 3 || value.shown) return false
  value.shown = true
  return true
}

// Divide the reliable span of each clip into thirds. Show the median of the
// first and last quarter of that third so one boundary frame cannot decide it.
export function section(trace, part) {
  if (!num(part, 2)) return null
  const valid = trace.filter(Boolean)
  if (valid.length < 3) return null
  const first = valid[0][0], span = (valid.at(-1)[0] - first) / 3
  const from = first + part * span, to = first + (part + 1) * span
  const middle = (values) => {
    if (!values.length) return null
    const sorted = values.map((p) => p[1]).sort((a,b) => a - b)
    return sorted[Math.floor(sorted.length / 2)]
  }
  return {
    from, to,
    start: middle(valid.filter(([t]) => t >= from && t <= from + span / 4)),
    end: middle(valid.filter(([t]) => t >= to - span / 4 && t <= to)),
  }
}

// Swapping the lines pins the former solid word. Keep its listening credit
// when the pupil selects a different partner, never the previous pair's notes.
export function selectSix(s, index) {
  if (!num(index, 5)) return false
  const retained = six[s.second][1]
  const heard = hasHeard(s, retained)
  if (index === s.second) s.second = s.spot
  s.spot = index
  if (heard) recordClip(s, retained)
  return true
}
