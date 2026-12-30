import { test, expect } from 'vitest'
// @ts-expect-error Editable Cantonese module
import * as model from './model.js'
const { trade, words, clean, initial, deck, decide, resume, choose, totals, pairAt, fix, six } = model

test('changing only the tone reverses both transfers for either speaker', () => {
  for (const speaker of [0, 1]) {
    expect(trade(speaker, 0)).toEqual([speaker, 1 - speaker])
    expect(trade(speaker, 1)).toEqual([1 - speaker, speaker])
  }
})
test('first answer is retained, then both destinations must be corrected', () => {
  const s = initial(345)
  expect(choose(s, 1)).toBe(false)
  s.heard = true
  const [buyer, seller] = trade(s.who, s.verb)
  expect(choose(s, seller)).toBe(true)
  expect(s.step).toBe(0)
  expect(totals(s).matches).toBe(0)
  choose(s, buyer)
  choose(s, buyer)
  expect(s.step).toBe(1)
  choose(s, seller)
  expect(s.step).toBe(2)
  expect(totals(s).matches).toBe(1)
  expect(totals(s).perfect).toBe(0)
  choose(s, seller)
  expect(totals(s).matches).toBe(1)
  const who = s.who,
    verb = s.verb
  resume(s, true)
  expect(s.who).toBe(who)
  expect(s.verb).toBe(1 - verb)
  expect(s.heard).toBe(false)
})
test('a deck covers each pair once before revisiting errors', () => {
  const s = initial(94)
  expect(words.length).toBe(9)
  expect(six.length).toBe(6)
  expect(new Set(words.flat().map((x: string[]) => x[1])).size).toBe(18)
  expect(deck(94)).toEqual(deck(94))
  expect(new Set(s.draw.map((v: number[]) => v[0])).size).toBe(9)
  expect(decide(s, 0)).toBe(false)
  const first = pairAt(s)
  for (let i = 0; i < 9; i++) {
    const q = pairAt(s)
    s.listened = true
    decide(s, i ? q[1] : 1 - q[1])
    expect(decide(s, 1)).toBe(false)
    fix(s)
  }
  expect(s.draw.length).toBe(10)
  expect(pairAt(s)[0]).toBe(first[0])
  expect(totals(s).wrong).toEqual([first[0]])
  s.listened = true
  decide(s, pairAt(s)[1])
  fix(s)
  expect(pairAt(s)).toBeUndefined()
  expect(totals(s).corrected).toBe(1)
  expect(totals(s).hits).toBe(8)
  expect(clean(s)).toEqual(s)
})
test('reject forged scores, unexpected syllables and oversized sessions', () => {
  const x = initial(35)
  expect(clean({ ...x, step: 2 })).toBeNull()
  expect(
    clean({
      ...x,
      draw: [
        [0, 1, 1],
        [0, 0, 0],
      ],
    }),
  ).toBeNull()
  expect(clean({ ...x, turns: Array(40).fill([0, 0, 0]) })).toBeNull()
  expect(clean({ ...x, focus: '<script>' })).toBeNull()
  expect(clean({ ...x, answers: [2] })).toBeNull()
  expect(clean(null)).toBeNull()
  expect(clean({ ...x, identity: 'bad' })).toEqual(x)
})

test('a role swap holds the syllable constant and resets both deliveries', () => {
  const s = initial(42)
  s.heard = true
  choose(s, 0)
  choose(s, 1)
  resume(s, false, 7)
  expect([s.who, s.verb, s.heard, s.step, s.misses]).toEqual([1, 0, false, 0, 0])
  expect(s.turns).toEqual([[0, 0, 0]])
  expect(trade(s.who, s.verb)).toEqual([1, 0])
  expect(choose(s, 1)).toBe(false)
})
test('trades, picture choices and a finished deck reject out-of-range actions', () => {
  const s = initial(8)
  s.heard = s.listened = true
  expect(choose(s, -1)).toBe(false)
  expect(s.misses).toBe(0)
  expect(decide(s, 2)).toBe(false)
  expect(s.answers).toHaveLength(0)
  for (let i = 0; i < 9; i++) {
    s.listened = true
    decide(s, pairAt(s)[1])
    fix(s)
  }
  expect(clean(s)).toEqual(s)
  expect(clean({ ...s, listened: true })).toBeNull()
  expect(clean({ ...s, focus: null })).toBeNull()
})
test('lab unlocks only for both completed clips of the chosen pair and keeps the evidence', () => {
  const s = initial(8)
  expect(model.seeTrace(s)).toBe(false)
  expect(model.recordClip(s, 'si3')).toBe(false)
  expect(model.recordClip(s, 'maai5')).toBe(true)
  expect(model.recordClip(s, 'maai5')).toBe(false)
  expect(model.seeTrace(s)).toBe(false)
  expect(model.recordClip(s, 'maai6')).toBe(true)
  expect(model.study(s).shown).toBe(false)
  expect(model.seeTrace(s)).toBe(true)
  model.study(s).part = 1
  model.study(s).note = '中段的音高上升。'
  s.focus = 2
  expect(model.study(s).heard).toBe(0)
  expect(model.seeTrace(s)).toBe(false)
  s.focus = -1
  expect(model.study(s).note).toBe('中段的音高上升。')
  expect(clean(JSON.parse(JSON.stringify(s)))).toEqual(s)
})
test('si evidence follows the chosen pair, including a reversal of A and B', () => {
  const s = initial(9)
  s.family = 'six'
  model.recordClip(s, 'si1')
  ;[s.spot, s.second] = [s.second, s.spot]
  expect(model.hasHeard(s, 'si1')).toBe(true)
  expect(model.hasHeard(s, 'si2')).toBe(false)
  model.recordClip(s, 'si2')
  model.seeTrace(s)
  model.study(s).note = 'A rises.'
  s.spot = 4
  expect(model.study(s).shown).toBe(false)
  expect(model.study(s).note).toBe('')
  expect(clean(s)).toEqual(s)
})
test('older projects load without inventing observations and invalid new fields are refused', () => {
  const s = initial(4)
  const { family, studies, marked, ...legacy } = s
  expect(clean(legacy)).toEqual(s)
  expect(clean({ ...s, family: null })).toBeNull()
  expect(clean({ ...s, family: 'other' })).toBeNull()
  expect(clean({ ...s, marked: 17 })).toBeNull()
  expect(clean({ ...s, studies: [] })).toBeNull()
  expect(clean({ ...s, studies: { constructor: {} } })).toBeNull()
  model.recordClip(s, 'maai5')
  const record = model.study(s)
  record.shown = true
  expect(clean(s)).toBeNull()
  record.heard = 3
  record.note = 'a'.repeat(model.noteLimit + 1)
  expect(clean(s)).toBeNull()
  record.note = 'a'.repeat(model.noteLimit)
  expect(clean(s)).toEqual(s)
  record.part = 3
  expect(clean(s)).toBeNull()
})
test('thirds use elapsed voiced time, median samples and preserve gaps', () => {
  const raw = [null, 110, 112, 111, 110, 180, 110, 115, null, 125, 132, 145, 152, 151, 152, 150, 151, null]
  const trace = model.points(raw)
  expect(trace[8]).toBeNull()
  const observation = model.section(trace, 1)
  expect(observation.end).toBeGreaterThan(observation.start)
  expect(observation.from).toBeGreaterThan(trace[3][0])
  expect(observation.to).toBeLessThan(trace[14][0])
  expect(model.section([], 0)).toBeNull()
  expect(model.section(trace, 3)).toBeNull()
})
test('an isolated boundary pitch jump never becomes a steep contour or a section endpoint', () => {
  const input = [...Array(16).fill(194), ...Array(5).fill(97)]
  const series = model.points(input)
  expect(series.filter(Boolean).every((p: number[]) => p[1] === 194)).toBe(true)
  expect(series.at(-3)).toBeNull()
})
test('when changing one si word, only the retained word carries its listening credit', () => {
  const s = initial(13)
  s.family = 'six'
  model.selectSix(s, 4)
  model.recordClip(s, 'si5')
  ;[s.spot, s.second] = [s.second, s.spot]
  model.selectSix(s, 5)
  expect(model.hasHeard(s, 'si5')).toBe(true)
  expect(model.hasHeard(s, 'si6')).toBe(false)
  expect(model.study(s).shown).toBe(false)
  model.recordClip(s, 'si6')
  expect(model.seeTrace(s)).toBe(true)
  model.selectSix(s, 4)
  expect([s.spot, s.second]).toEqual([4,5])
  expect(model.study(s).shown).toBe(true)
  expect(clean(s)).toEqual(s)
})

test('blind practice permits each speaker and tone without clearing the last trade', () => {
  const s = initial(8)
  expect(model.nextChallenge(s, 0)).toBe(false)
  for (const n of [0,1,2,3]) {
    s.heard = true
    const [buyer, seller] = trade(s.who, s.verb)
    choose(s, buyer)
    choose(s, seller)
    expect(model.nextChallenge(s, n)).toBe(true)
    expect([s.who, s.verb]).toEqual([n % 2, Math.floor(n / 2)])
    expect([s.step, s.heard, s.misses, s.turns.length]).toEqual([0, false, 0, n + 1])
  }
  expect(clean(s)).toEqual(s)
})
test('import rejects evidence for a pair whose two recordings were never heard', () => {
  const s = initial(6)
  model.recordClip(s, 'maai6')
  const value = model.study(s)
  value.part = 2
  expect(clean(s)).toBeNull()
  value.part = -1
  value.note = 'an unfinished recording'
  expect(clean(s)).toBeNull()
  value.heard = 3
  value.part = 1
  value.note = '\u202E'
  expect(clean(s)).toBeNull()
  value.note = '兩段都聽過。'
  expect(clean(s)).toEqual(s)
})
test('all 25 comparisons can keep distinct notes in one bounded activity', () => {
  const s = initial(1)
  function hearPair() {
    const pair = model.currentPair(s)
    for (const word of pair) model.recordClip(s, word[1])
    expect(model.seeTrace(s)).toBe(true)
    model.study(s).part = 2
    model.study(s).note = pair[0][0] + ' / ' + pair[1][0]
  }
  for (let i = -1; i < words.length; i++) {
    s.focus = i
    hearPair()
  }
  s.family = 'six'
  for (let first = 0; first < 5; first++) {
    for (let second = first + 1; second < 6; second++) {
      s.spot = first
      s.second = second
      hearPair()
    }
  }
  expect(Object.keys(s.studies)).toHaveLength(25)
  expect(clean(JSON.parse(JSON.stringify(s)))).toEqual(s)
})

