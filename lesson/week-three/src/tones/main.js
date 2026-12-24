// icons: Store Volume2 AudioLines HandCoins ShoppingBag Headphones Spline BadgeCheck Sparkles Ear ArrowLeftRight
import {
  run,
  $,
  $$,
  listen,
  show,
  page,
  tx,
  en,
  esc,
  icon,
  btn,
  ib,
  chosen,
  toast,
  segments,
  select,
  clamp,
  resize,
  cleanup,
} from '../shared/ui.js'
import { poster, fit, box, loadImage, picture, line, text, dot, mono } from '../shared/art.js'
import {
  verbs,
  words,
  tones,
  six,
  initial,
  trade,
  choose,
  resume,
  decide,
  pairAt,
  fix,
  redeal,
  totals,
  clean,
  points,
} from './model.js'
import { clips, pitch } from './audio.js'
import { drawing } from './pictures.js'
import backdrop from '../../data/bakery.webp'

let s = initial(),
  message = '',
  playing = null,
  active = '',
  progress = 0
const names = () => [tx("k68d21b50ec9c"), tx("k40da43c0f9fa")]
const things = () => [tx("k6e26e1de46b9"), tx("k8aab7c2bbdbc")]
const titleWord = ([zh, jp, eng]) => zh + '  ' + jp + (en() ? ' · ' + eng : '')
const groupName = (pair) => pair.map((w) => w[0]).join(' / ') + ' · ' + pair.map((w) => w[1]).join('  ')
const level = (word) => tx(...tones[Number(word[1].at(-1)) - 1])
const wordName = ([zh, jp, eng]) => (en() ? zh + ' · ' + eng : zh)
const dyad = () => (s.focus < 0 ? verbs : words[s.focus])
const colours = ['#087568', '#b94025']
function stop() {
  if (playing) {
    playing.pause()
    playing = null
  }
  active = ''
  progress = 0
  $$('.playing').forEach((el) => el.classList.remove('playing'))
}
function voice(jp, button, onPlay) {
  stop()
  const sound = new Audio('data:audio/mpeg;base64,' + clips[jp])
  playing = sound
  active = jp
  const unavailable = () => {
    if (playing !== sound) return
    stop()
    toast(
      tx("k2868eccbadf1"),
    )
  }
  sound.onerror = unavailable
  sound.onended = () => {
    if (playing === sound) {
      stop()
      drawGraphs()
    }
  }
  sound
    .play()
    .then(() => {
      if (playing !== sound) return
      button?.classList.add('playing')
      onPlay?.()
      const pulse = () => {
        if (playing !== sound) return
        progress = sound.currentTime
        drawGraphs()
        requestAnimationFrame(pulse)
      }
      pulse()
    })
    .catch(unavailable)
}
function graph(c, w, h, pair, large = false) {
  const l = large ? 70 : 34,
    r = w - (large ? 40 : 18),
    t = large ? 35 : 17,
    b = h - (large ? 54 : 31)
  const size = large ? 20 : 11
  const x = (time) => l + ((r - l) * time) / 1.8,
    y = (f) => b - ((b - t) * (f - 75)) / 180
  for (const step of [100, 150, 200, 250]) {
    line(
      c,
      [
        [l, y(step)],
        [r, y(step)],
      ],
      '#29444124',
      1,
      [4, 3],
    )
    text(c, step + '', l - 7, y(step), size, '#5d6965', 560, 'right', 50, mono)
  }
  text(c, 'Hz', l - 7, t - size * 0.4, size, '#5d6965', 600, 'right', 50, mono)
  for (const time of [0, 0.5, 1, 1.5]) {
    text(c, time.toFixed(1) + 's', x(time), b + size * 1.35, size, '#5d6965', 580, 'center', 85, mono)
  }
  pair.forEach(([_, jp], i) => {
    let seq = []
    const draw = () => {
      line(c, seq, colours[i], large ? 6 : 3, i ? [large ? 16 : 8, large ? 7 : 3] : [])
      seq = []
    }
    for (const p of points(pitch[jp])) {
      if (!p) {
        draw()
        continue
      }
      seq.push([x(p[0]), y(p[1])])
    }
    draw()
    if (active === jp && !large) {
      line(
        c,
        [
          [x(progress), t],
          [x(progress), b],
        ],
        colours[i] + '88',
        1.6,
      )
      const frame = points(pitch[jp])[Math.round((progress - 0.023) * 100)]
      if (frame) dot(c, x(progress), y(frame[1]), 6, colours[i], '#fff', 2)
    }
  })
}
const largePair = () => [six[s.spot], six[s.second]]
function drawGraphs() {
  for (const node of $$('.pitch')) {
    graph(fit(node), node.clientWidth, node.clientHeight, node.id === 'sixGraph' ? largePair() : dyad())
  }
}
function key(pair) {
  return `<div class="pair notesKey">${pair.map((w, i) => `<button type="button" data-act="sound:${w[1]}" class="key k${i}">${icon('Volume2', 20)}<span><b>${titleWord(w)}</b><small>${level(w)}</small></span></button>`).join('')}</div>`
}
function steps() {
  const items = [
    tx("kf343b051b436"),
    tx("k9c20871290f9"),
    tx("k31ba96897ec1"),
  ]
  const at = !s.heard ? 0 : s.step + 1
  return `<div class="process">${items.map((item, i) => `<div class="${at === i ? 'now' : at > i ? 'done' : ''}"><span>${at > i ? icon('Check', 15) : i + 1}</span>${item}</div>`).join('')}</div>`
}
const feedback = () =>
  s.step === 2
    ? tx("kc9d0a359410d")
    : s.step
      ? tx("k5e57af03a612")
      : s.heard
        ? tx("kdfae4d5d7628")
        : tx("k1975662cb1f7")
function shop() {
  const people = names(),
    who = people[s.who],
    dest = trade(s.who, s.verb),
    done = s.step === 2,
    t = totals(s)
  const speak = tx("ke4ace1389bac") + ' · ' + who
  const scene = `<div class="stall" id="stall">
  <img src="${backdrop}" alt="${tx("k5720a8bb56cd")}" draggable="false">
  ${people.map((v, i) => `<button type="button" class="pupil at${i} ${s.who === i ? 'speaking' : ''}" data-act="pass:${i}" aria-label="${esc(done ? v : things()[s.step] + tx("k4a5efddc088f") + v)}" ${done || !s.heard ? 'disabled' : ''}><span>${s.who === i ? icon('AudioLines', 17) : ''} ${v}</span></button>`).join('')}
  <div class="balloon face${s.who}"><button type="button" data-act="hear" class="speak" aria-label="${speak}">${icon('Volume2', 32)}<span>${done ? verbs[s.verb][0] : who}</span></button></div>
  ${['bun', 'token'].map((kind, i) => `<div id="${kind}" class="gift ${i === s.step ? 'moving' : i < s.step ? 'sent at' + dest[i] : 'pending'}" role="img" aria-label="${things()[i]}">${drawing(kind)}</div>`).join('')}
 </div>`
  const guide = done
    ? `<div class="answers stack">
  <p class="voiceLine">${who} <b>${titleWord(verbs[s.verb])}</b></p>
  <div class="deliveries">${dest.map((person, i) => `<div class="row">${drawing(['bun', 'token'][i])} ${things()[i]} ${icon('ArrowRight', 19)}<b>${people[person]}</b></div>`).join('')}</div>
  <div class="pair">${btn('switch', tx("k83d29f6e51f3"), 'ArrowLeftRight', 'solid')}${btn('another', tx("k2a5174d17943"), 'RefreshCw')}</div>
 </div>`
    : `<div class="stack">
 <h3 class="shopQuestion">${s.heard ? feedback() : who + tx("k25d094fdc09c")}</h3>
 <p class="note">${s.heard ? tx("k8a4e4872f317") : tx("kfb63a6604d89")}</p>
 ${s.heard ? `<div class="pair choosePupil">${people.map((p, i) => btn('pass:' + i, p, 'HandCoins', i ? 'mint' : 'peach')).join('')}</div>` : btn('hear', tx("k0b47f5ae6fe2"), 'Volume2', 'solid big stretch')}
 <div aria-live="polite" id="tip">${esc(message)}</div>
 </div>`
  return `<div class="titleRow"><div><h2>${tx("k11059a53c90a")}</h2></div>
 <span class="total">${icon('Store', 17)}${tx("ka6bf902acbce")} ${t.matches}</span></div>
 <div class="split"><div class="shopLeft panel">${scene}<div class="bar">${steps()}${ib('hear', tx("kd8afd68c879b"), 'Volume2', 'tinted')}</div></div>
 <div class="stack"><section class="stack panel pad receipt"><div class="between"><span class="over">${tx("k1100b588f3b2")}</span><b>${tx("kb6e82485ebbb")} · ${who}</b></div>${guide}</section>
 ${
   done
     ? `<section class="stack panel pad twotones"><h3>${feedback()}</h3>${key(verbs)}<p class="note">${tx("k16a23d0c6623")}</p>${btn('compare:-1', tx("kb8389e5d137e"), 'AudioLines', 'tinted')}</section>`
     : `<section class="buddy"><b>${tx("kc1de1d6809a8")}</b><p>${tx("k19774e769946")}</p></section>`
 }
 </div></div>`
}
function give(i) {
  if (s.step === 2) return
  if (!s.heard) {
    toast(tx("k8e02fcb39f66"))
    return
  }
  const prior = s.step
  if (!choose(s, i)) return
  if (s.step === prior) {
    const msg = s.step
      ? tx("k31493c1b1fb3")
      : tx("kfa70bd8b4f61")
    message = msg
    $('#tip').textContent = msg
    $('#stall').classList.add('retry')
    setTimeout(() => $('#stall')?.classList.remove('retry'), 450)
    return
  }
  message = ''
  show()
}
function hand() {
  const mover = $('.gift.moving'),
    arena = $('#stall')
  if (!mover) return
  let pointer
  const undo = () => {
    pointer = null
    mover.style.removeProperty('transform')
    arena.removeAttribute('data-target')
  }
  listen(mover, 'pointerdown', (e) => {
    if (!s.heard) {
      toast(tx("k5f20d361162c"))
      return
    }
    if (e.button !== 0) return
    pointer = [e.clientX, e.clientY, e.pointerId]
    mover.setPointerCapture(e.pointerId)
  })
  listen(mover, 'pointermove', (e) => {
    if (!pointer || e.pointerId !== pointer[2]) return
    const rect = arena.getBoundingClientRect()
    const x = clamp(e.clientX, rect.left + 24, rect.right - 24)
    const y = clamp(e.clientY, rect.top + 28, rect.bottom - 24)
    mover.style.transform = `translate(calc(-50% + ${x - pointer[0]}px),calc(-50% + ${y - pointer[1]}px)) rotate(-8deg)`
    arena.dataset.target =
      x < rect.left + rect.width * 0.4 ? '0' : x > rect.left + rect.width * 0.6 ? '1' : ''
  })
  listen(mover, 'pointercancel', undo)
  listen(mover, 'pointerup', (e) => {
    if (!pointer || e.pointerId !== pointer[2]) return
    const target = arena.dataset.target,
      rect = arena.getBoundingClientRect()
    undo()
    if (target && e.clientY >= rect.top - 5 && e.clientY <= rect.bottom + 5) give(+target)
  })
}

function cards() {
  const q = pairAt(s),
    t = totals(s)
  if (!q) {
    return `<section class="summary panel pad stack">
  <div class="over">${tx("kda068cf3f4ec")}</div><h2>${tx("k2e2430929c10")} ${t.hits} / ${words.length}</h2>
  <div>${t.wrong.length ? tx("k1595ecd130ab") + ' ' + t.corrected + ' / ' + t.wrong.length : tx("ka707569fc0e7")}</div>
  <div class="wordShelf">${s.draw
    .slice(0, words.length)
    .map(([k, answer], i) => {
      const item = words[k][answer]
      return `<button data-act="compare:${k}" type="button">${drawing(item[1])}<span class="grow">${wordName(item)}<small>${item[1]}</small></span>${t.wrong.includes(k) ? icon('Ear') : icon('Check')}</button>`
    })
    .join('')}</div>
  <p class="note">${tx("kdd60f1a341c7")}</p>
  <div class="actions">${btn('deal', tx("k334e1030c754"), 'Shuffle', 'solid')}${btn('_export', tx("kceb79f5e419c"), 'Download')}</div></section>`
  }
  const [k, answer, swap] = q,
    pair = words[k],
    answered = s.at < s.answers.length
  const hit = answered && s.answers[s.at] === answer
  const heading =
    s.at >= words.length
      ? tx("kabe0290c70ba")
      : tx("ka2e91834e98c")
  return `<div class="deck"><div class="titleRow"><h2>${heading}</h2><b class="total">${s.at + 1} / ${s.draw.length}</b></div>
 <div class="deckBar">${s.draw.map((q, i) => `<i class="${i === s.at ? 'current' : i < s.at ? (s.answers[i] === q[1] ? 'right' : 'wrong') : ''}"></i>`).join('')}</div>
 <div class="deckTop">${btn('hearCard', s.listened ? tx("kd8afd68c879b") : tx("k6f5e58050f18"), 'Volume2', 'solid big')}</div>
 <div class="pair pictures">${[swap, 1 - swap]
   .map((i) => {
     const item = pair[i]
     return `<button type="button" data-act="pick:${i}" class="panel pic ${answered ? (i === answer ? 'right' : 'other') : ''}" aria-label="${wordName(item)}" ${s.listened ? '' : 'disabled'}>${drawing(item[1])}<span>${answered ? icon('Volume2') : ''}${answered ? titleWord(item) : String.fromCharCode(65 + (i ^ swap))}</span></button>`
   })
   .join('')}</div>
 <div class="nextLine" aria-live="polite">${answered ? `<div class="grow"><h3>${hit ? tx("kd17d53e94057") : tx("k1f647b0c32cc")} · ${titleWord(pair[answer])}</h3><p class="note">${tx("k8dab27d5097c")}</p></div>${ib('compare:' + k, tx("k9f017de9edd8"), 'AudioLines', 'tinted')}${btn('next', s.at + 1 === s.draw.length ? tx("k754481e1412a") : tx("k3c3c3deda02f"), 'ArrowRight', 'solid')}` : `<p>${s.listened ? tx("k6a5fd981d4c2") : tx("k46c7827a504a")}</p>`}</div></div>`
}
function lab() {
  const pair = dyad(),
    second = largePair()
  return `<div class="titleRow"><h2>${tx("k3486382a1aba")}</h2></div>
 <div class="pair labs">
 <div class="stack pad panel">
  ${select(
    'topic',
    tx("k980eb7305dbb"),
    [verbs, ...words].map((p, i) => [i - 1, groupName(p)]),
    s.focus,
  )}
  ${key(pair)}
  <canvas class="pitch" id="compareGraph" role="img" aria-label="${tx("k80e8d06c5290")}"></canvas>
  <p>${s.focus < 0 ? tx("k235e5cfc1f7f") : tx("k5475d7f38f97")}</p>
 </div>
 <div class="stack pad panel">
 <div class="between"><h3>${tx("k7c52642cc524")}</h3>${btn('switchLine', tx("k8d13bde2c015"), 'ArrowLeftRight', 'small')}</div>
 <div class="toneRack">${six.map(([zh, jp], i) => `<button type="button" class="${s.spot === i ? 'k0' : s.second === i ? 'k1' : ''}" data-act="six:${i}" ${chosen([s.spot, s.second].includes(i))}><span>${zh}</span><small>${jp}</small></button>`).join('')}</div>
 <p class="note">${tx("k669cc30c182b")}</p>
 <canvas class="pitch" id="sixGraph" role="img" aria-label="${tx("k54020d67f44f")}"></canvas>
 ${key(second)}
 </div></div><p class="note tail">${tx("k0c98624d3bb9")}</p>`
}
function help() {
  return {
    intro: tx("k04e516cc767d"),
    steps: [
      [
        tx("k17bbcd655927"),
        tx("kcd1f041ab3ec"),
      ],
      [
        tx("k1863965c1deb"),
        tx("k6ae1ca4c4905"),
      ],
      [
        tx("kad4fec052762"),
        tx("k6cde9d1b1013"),
      ],
    ],
    limit: tx("kf3b33d8e3513"),
    sources: [
      [
        '粵音資料集叢 · sound/kt',
        'https://github.com/jyutnet/jyutnet-cantonese-syllables/tree/63cfcef984350adf691b4bef0a0c067f755d3993/sound/kt',
      ],
      ['Creative Commons Attribution 4.0', 'https://creativecommons.org/licenses/by/4.0/'],
      ['香港語言學學會 · 電腦用漢字粵語拼音表', 'https://github.com/lshk-org/jyutping-table'],
      ['香港語言學學會 · 粵拼', 'https://lshk.org/jyutping-scheme/'],
    ],
    credit: tx("k4acea4a8d521"),
  }
}
async function card() {
  const t = totals(s)
  const last = s.turns.at(-1),
    shop = s.mode === 'shop',
    cards = s.mode === 'cards'
  const first = shop ? verbs : cards && t.wrong.length ? words[t.wrong[0]] : dyad()
  const second = largePair(),
    image = shop ? await loadImage(backdrop) : null
  const heading = shop
    ? tx("kcaa10aaea28f")
    : cards
      ? tx("kd35dd02fcfc6")
      : tx("kbc1e088c9cc6")
  return poster({
    heading,
    tag: groupName(first),
    color: colours[0],
    height: shop ? 540 : 474,
    art: (c, w, h) => {
      if (shop) {
        picture(c, image, 0, 0, w, h, 20, true)
        return
      }
      ;[first, second].forEach((set, i) => {
        c.save()
        c.translate(i * (w / 2), 0)
        set.forEach((word, j) => {
          text(
            c,
            titleWord(word) + '  ' + level(word),
            42,
            46 + j * 40,
            25,
            colours[j],
            680,
            'left',
            w / 2 - 70,
          )
        })
        c.translate(0, 126)
        graph(c, w / 2, h - 138, set, true)
        c.restore()
      })
    },
    rows: shop
      ? [
          [
            tx("kb2dfca269335"),
            t.matches + '  ·  ' + tx("k3ad74b6ab3f7") + ' ' + t.perfect,
          ],
          last && [
            tx("k3ef3bee7add6"),
            names()[last[0]] + '  ·  ' + titleWord(verbs[last[1]]),
          ],
          ...trade(last?.[0] ?? 0, last?.[1] ?? 0).map((to, i) => last && [things()[i], names()[to]]),
          [
            tx("k8bb02832e2bd"),
            tx("ka53da7cee525"),
          ],
        ]
      : cards
        ? [
            [tx("k2e2430929c10"), t.hits + ' / ' + Math.min(words.length, s.answers.length)],
            [
              tx("k47557170cb65"),
              t.corrected + ' / ' + Math.max(0, s.answers.length - words.length),
            ],
            [tx("k499de10198b2"), t.wrong.map((i) => groupName(words[i])).join(' · ') || '—'],
            [
              tx("kbaac15983094"),
              tx("k942e413d158b"),
            ],
          ]
        : [...first, ...second].map((w) => [w[0] + ' · ' + w[1], level(w) + '  /  ' + w[2]]),
    notes: [
      shop
        ? tx("k3b0d1e91c95d")
        : tx("kde0c92982f72"),
    ],
    credit:
      '© 粵音資料集叢 · CC BY 4.0 · github.com/jyutnet/jyutnet-cantonese-syllables · MP3 / F0 estimates',
  })
}
run({
  start: 'shop',
  icon: 'Store',
  tabs: () => [
    ['shop', tx("ka56234975871"), 'ShoppingBag'],
    ['cards', tx("k57561e167a63"), 'Headphones'],
    ['lab', tx("k57625f0debd3"), 'AudioLines'],
  ],
  render: (key) => (key === 'shop' ? shop() : key === 'cards' ? cards() : lab()),
  mount: (key) => {
    s.mode = key
    cleanup(stop)
    if (key === 'shop') hand()
    if (key === 'lab') {
      listen($('#topic'), 'change', (e) => {
        s.focus = Number(e.target.value)
        show()
      })
      for (const node of $$('.pitch')) resize(node, drawGraphs)
    }
  },
  action(a, arg, rest, b) {
    switch (a) {
      case 'hear':
        voice(verbs[s.verb][1], b, () => {
          if (!s.heard) {
            s.heard = true
            message = ''
            refreshScene()
          }
        })
        return
      case 'pass':
        give(+arg)
        return
      case 'switch':
      case 'another':
        resume(s, a === 'switch')
        message = ''
        show('shop', true)
        return
      case 'compare':
        s.focus = +arg
        show('lab', true)
        return
      case 'hearCard': {
        const [k, answer] = pairAt(s)
        voice(words[k][answer][1], b, () => {
          if (!s.listened) {
            s.listened = true
            $$('.pic').forEach((el) => (el.disabled = false))
            $('.nextLine p').textContent = tx("k388999009e7f")
          }
        })
        return
      }
      case 'pick':
        if (decide(s, +arg)) show()
        else if (s.listened) voice(words[pairAt(s)[0]][+arg][1], b)
        return
      case 'deal':
        redeal(s)
        show('cards', true)
        return
      case 'next':
        fix(s)
        show('cards', true)
        return
      case 'six':
        if (+arg === s.second) s.second = s.spot
        s.spot = +arg
        show()
        voice(six[s.spot][1], $('[data-act="six:' + arg + '"]'))
        return
      case 'switchLine':
        ;[s.spot, s.second] = [s.second, s.spot]
        show()
        return
      case 'sound':
        voice(arg, b)
        return
    }
  },
  output: card,
  help,
  save: () => s,
  validate: clean,
  load: (r) => {
    s = r
    message = ''
    return s.mode
  },
  reset: () => {
    s = initial()
    message = ''
  },
})
// Reveal the task without remounting the audio element that the user just started.
function refreshScene() {
  const template = document.createElement('template')
  template.innerHTML = shop()
  for (const selector of ['.receipt', '.process']) $(selector).replaceWith($(selector, template.content))
  $$('.pupil').forEach((el) => (el.disabled = false))
}
