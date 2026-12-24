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
