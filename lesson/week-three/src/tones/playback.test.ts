import { test, expect, vi } from 'vitest'
// @ts-expect-error Local media controller
import { createPlayer, excerpt } from './playback.js'

function fixture() {
  const sounds: Array<{
    onended?: () => void, onerror?: () => void, ready: () => void, reject: () => void,
    pause: () => void, play: () => Promise<void>, currentTime: number
  }> = []
  const callbacks = { start: vi.fn(), finish: vi.fn(), fail: vi.fn() }
  const player = createPlayer(() => {
    let ready!: () => void, reject!: () => void
    const pending = new Promise<void>((yes, no) => { ready = yes; reject = no })
    const clip = { ready, reject, play: () => pending, pause: vi.fn(), currentTime: 0 }
    sounds.push(clip)
    return clip
  }, callbacks)
  return { player, sounds, callbacks }
}
test('a late play promise, error or ending after a change of page cannot advance work', async () => {
  const { player, sounds, callbacks } = fixture()
  const done = vi.fn()
  player.play('maai5', done)
  const { onended, onerror } = sounds[0]
  player.stop()
  sounds[0].ready()
  await Promise.resolve()
  onended?.()
  onerror?.()
  expect(sounds[0].pause).toHaveBeenCalled()
  expect(done).not.toHaveBeenCalled()
  expect(callbacks.start).not.toHaveBeenCalled()
  expect(callbacks.fail).not.toHaveBeenCalled()
  expect(player.current()).toBeNull()
})
test('on rapid replay only the latest fully played clip counts, once', async () => {
  const { player, sounds, callbacks } = fixture()
  const done = vi.fn()
  player.play('syu1', done)
  const staleEnd = sounds[0].onended
  player.play('syu1', done)
  sounds[1].ready()
  sounds[0].ready()
  await Promise.resolve()
  staleEnd?.()
  expect(callbacks.start).toHaveBeenCalledTimes(1)
  expect(done).not.toHaveBeenCalled()
  const lastEnd = sounds[1].onended
  lastEnd?.()
  lastEnd?.()
  expect(done).toHaveBeenCalledTimes(1)
  expect(player.current()).toBeNull()
})
test('a blocked or unplayable clip reports failure once and permits a retry', async () => {
  const { player, sounds, callbacks } = fixture()
  const done = vi.fn()
  player.play('si1', done)
  sounds[0].reject()
  await Promise.resolve()
  sounds[0].onerror?.()
  expect(callbacks.fail).toHaveBeenCalledTimes(1)
  expect(done).not.toHaveBeenCalled()
  player.play('si2', done)
  sounds[1].ready()
  await Promise.resolve()
  sounds[1].onended?.()
  expect(done).toHaveBeenCalledTimes(1)
})

function excerptFixture() {
  const source = { start: vi.fn(), stop: vi.fn(), connect: vi.fn(), disconnect: vi.fn(), onended: null }
  const gain = { gain: { setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn() }, connect: vi.fn(), disconnect: vi.fn() }
  let resolve!: (value: {duration: number}) => void
  const decode = new Promise<{duration: number}>(done => { resolve = done })
  const context = {
    resume: vi.fn(async () => {}), currentTime: 5, decodeAudioData: () => decode,
    createBufferSource: vi.fn(() => source), createGain: () => gain, destination: {},
  }
  return { source, gain, context, decoded: () => resolve({ duration: 1.6 }) }
}

test('an excerpt uses the highlighted third in the original recording and short edge fades', async () => {
  const { source, gain, context, decoded } = excerptFixture()
  const cut = excerpt(context, 'AA==', { from: 0.55, to: 0.95 })
  cut.onended = vi.fn()
  const started = cut.play()
  decoded()
  await started
  expect(source.start).toHaveBeenCalledTimes(1)
  const [when, from, length] = source.start.mock.calls[0]
  expect(when).toBe(5)
  expect(from).toBeCloseTo(.55)
  expect(length).toBeCloseTo(.4)
  expect(gain.gain.linearRampToValueAtTime).toHaveBeenCalledTimes(2)
  context.currentTime = 5.2
  expect(cut.currentTime).toBeCloseTo(.75)
  expect(cut.duration).toBeCloseTo(1.6)
  cut.pause()
  expect(source.stop).toHaveBeenCalledTimes(1)
  expect(cut.onended).not.toHaveBeenCalled()
  expect(source.disconnect).toHaveBeenCalled()
  expect(gain.disconnect).toHaveBeenCalled()
})

test('if an excerpt is stopped while MP3 is decoding the old source never starts', async () => {
  const { source, context, decoded } = excerptFixture()
  const cut = excerpt(context, 'AA==', { from: .5, to: .9 })
  const start = cut.play()
  cut.pause()
  decoded()
  await start
  expect(source.start).not.toHaveBeenCalled()
})

test('the player never credits a short excerpt as a complete listening attempt', async () => {
  const { player, sounds } = fixture()
  const done = vi.fn()
  player.play('maai6', done, { from: 0.5, to: 0.8 })
  sounds[0].ready()
  await Promise.resolve()
  sounds[0].onended?.()
  expect(done).not.toHaveBeenCalled()
  expect(player.current()).toBeNull()
})
