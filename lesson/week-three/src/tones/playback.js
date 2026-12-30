// The clip, not its name, owns a listening attempt. Promise callbacks from an
// earlier replay can arrive after a new round, undo, import or tab change.
export function createPlayer(makeAudio, { start, finish, fail }) {
  let current = null
  function stop() {
    if (!current) return
    const { sound } = current
    current = null
    sound.onended = sound.onerror = null
    sound.pause()
    finish()
  }
  function play(code, done, range = null) {
    stop()
    let sound
    try {
      sound = makeAudio(code, range)
    } catch {
      fail()
      return
    }
    const job = current = { code, sound, range }
    const unavailable = () => {
      if (current !== job) return
      stop()
      fail()
    }
    sound.onerror = unavailable
    sound.onended = () => {
      if (current !== job) return
      stop()
      if (!range) done?.()
    }
    try {
      sound.play().then(() => {
        if (current === job) start(job)
        else sound.pause()
      }, unavailable)
    } catch {
      unavailable()
    }
  }
  return { play, stop, current: () => current }
}

// Play a measured section on the same clock as its pitch trace. Scheduling
// the end in the audio graph keeps it accurate even if the display is busy.
// The original recording stays at its original pitch and speed.
export function excerpt(context, clip, { from, to }) {
  let stopped = false, source, volume, startedAt, duration = 0
  function disconnect() {
    if (!source) return
    source.onended = null
    source.disconnect()
    volume?.disconnect()
    source = null
  }
  return {
    get duration() { return duration },
    get currentTime() {
      return startedAt == null ? from : Math.min(to, from + context.currentTime - startedAt)
    },
    async play() {
      const bytes = Uint8Array.from(atob(clip), (ch) => ch.charCodeAt(0))
      const [, buffer] = await Promise.all([context.resume(), context.decodeAudioData(bytes.buffer)])
      if (stopped) return
      duration = buffer.duration
      const length = Math.min(to, duration) - from
      if (!(from >= 0 && length > 0)) throw Error('No playable section')
      source = context.createBufferSource()
      source.buffer = buffer
      volume = context.createGain()
      source.connect(volume)
      volume.connect(context.destination)
      startedAt = context.currentTime
      const fade = Math.min(.008, length / 4)
      volume.gain.setValueAtTime(0, startedAt)
      volume.gain.linearRampToValueAtTime(1, startedAt + fade)
      volume.gain.setValueAtTime(1, startedAt + length - fade)
      volume.gain.linearRampToValueAtTime(0, startedAt + length)
      source.onended = () => {
        disconnect()
        if (!stopped) this.onended?.()
      }
      source.start(startedAt, from, length)
    },
    pause() {
      stopped = true
      if (!source) return
      source.onended = null
      try { source.stop() } catch {}
      disconnect()
    },
  }
}
