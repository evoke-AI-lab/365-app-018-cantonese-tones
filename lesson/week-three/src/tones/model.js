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
  }
}
export const pairAt = (s) => s.draw[s.at]
export function choose(s, person) {
  if (s.step === 2 || !s.heard) return false
  if (trade(s.who, s.verb)[s.step] !== person) {
    s.misses = Math.min(20, s.misses + 1)
    return true
  }
  s.step++
  if (s.step === 2) s.turns = s.turns.slice(-29).concat([[s.who, s.verb, s.misses]])
  return true
}
export function resume(s, flip = false, n = seed()) {
  if (flip) s.verb ^= 1
  else {
    s.who ^= 1
    s.verb = n % 2
  }
  s.heard = false
  s.step = 0
  s.misses = 0
}
export function decide(s, answer) {
  const q = pairAt(s)
  if (!s.listened || !q || s.at < s.answers.length) return false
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
  if (!num(x.focus + 1, 9) || !num(x.spot, 5) || !num(x.second, 5) || x.spot === x.second) return null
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
  return s
}
// Estimate a legible trace by discarding transient boundary effects.
// Times are in seconds, frequency in Hz. No generated audio.
export function points(arr) {
  const voiced = arr.flatMap((v, i) => (v === null ? [] : [i]))
  const left = voiced[2],
    right = voiced.at(-3)
  return arr.map((_, i) => {
    if (i < left || i > right || arr[i] === null) return null
    const vals = arr
      .slice(i - 2, i + 3)
      .filter((a) => a >= 80 && a <= 260)
      .sort((a, b) => a - b)
    return vals.length >= 3 ? [i * 0.01 + 0.023, vals[Math.floor(vals.length / 2)]] : null
  })
}
