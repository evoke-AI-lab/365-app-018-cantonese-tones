import { line, dot, text, mono } from '../shared/art.js'
import { points, section } from './model.js'
import { pitch } from './audio.js'

export const colours = ['#00695e', '#aa3b1b']
const traces = Object.fromEntries(Object.entries(pitch).map(([code, source]) => [code, points(source)]))
export function readings(pair, part) {
  return pair.map(([, code]) => section(traces[code], part))
}

// A common time and frequency scale for the two original clips. Each word
// keeps its actual onset and gaps. Its highlighted third uses its own span.
export function graph(c, w, h, pair, part, job = null, large = false) {
  if (!w || !h) return
  const size = large ? 24 : 14
  const left = large ? 86 : 44, right = w - (large ? 50 : 21)
  const top = large ? 59 : 34, bottom = h - (large ? 52 : 34)
  const samples = pair.map(([, code]) => traces[code])
  const valid = samples.flat().filter(Boolean)
  if (!valid.length) return
  const time = valid.map(([t]) => t), hz = valid.map(([, f]) => f)
  const low = Math.floor((Math.min(...hz) - 5) / 20) * 20
  const high = Math.ceil((Math.max(...hz) + 5) / 20) * 20
  const minTime = Math.max(0, Math.floor((Math.min(...time) - 0.05) * 5) / 5)
  const maxTime = Math.ceil((Math.max(...time) + 0.05) * 5) / 5
  const x = (t) => left + ((t - minTime) / (maxTime - minTime)) * (right - left)
  const y = (f) => bottom - ((f - low) / (high - low)) * (bottom - top)
  const label = (v, a, b, align) => text(c, v, a, b, size, '#5e5952', 550, align, 150, mono)
  label('Hz', left - 6, top - size * 1.48, 'right')
  const step = high - low > 100 ? 40 : 20
  for (let f = low; f <= high; f += step) {
    line(c, [[left, y(f)], [right, y(f)]], '#684f302e', large ? 2 : 1, [5, 4])
    label(f, left - 7, y(f), 'right')
  }
  const gap = (maxTime - minTime) * (large ? 95 : 53) / (right - left) > 0.2 ? 0.4 : 0.2
  for (let t = minTime; t < maxTime + 0.001; t += gap) {
    label(t.toFixed(1) + 's', x(t), bottom + size * 1.35, 'center')
  }
  const sections = readings(pair, part)
  samples.forEach((data, i) => {
    const colour = colours[i]
    const dash = i ? (large ? [21, 14] : [8, 6]) : []
    const interval = sections[i]
    function render(zoom) {
      let path = []
      const flush = () => {
        line(c, path, colour, (large ? 6 : 3) * (zoom ? 1.55 : 1), dash)
        path = []
      }
      for (const p of data) {
        if (!p || (zoom && (p[0] < interval.from || p[0] > interval.to))) {
          flush()
        } else {
          path.push([x(p[0]), y(p[1])])
        }
      }
      flush()
    }
    c.save()
    if (interval) c.globalAlpha = 0.42
    render(false)
    c.restore()
    if (interval) {
      render(true)
      const sectionData = data.filter((p) => p && p[0] >= interval.from && p[0] <= interval.to)
      if (sectionData.length) {
        for (const [t, f] of [sectionData[0], sectionData.at(-1)]) {
          dot(c, x(t), y(f), large ? 9 : 5, '#fff', colour, large ? 4 : 2)
        }
      }
    }
    if (job?.code === pair[i][1]) {
      const now = job.sound.currentTime
      if (now < minTime || now > maxTime) return
      line(c, [[x(now), top], [x(now), bottom]], colour + '99', 2)
      const frame = data[Math.round((now - 0.023) * 100)]
      if (frame) dot(c, x(now), y(frame[1]), 7, colour, '#fff', 2)
    }
  })
}
