import {
  run, $, $$, listen, show, page, title, tx, en, esc, icon, btn, ib, chosen,
  toast, select, clamp, resize, cleanup, modal, dismiss,
} from '../shared/ui.js'
import { poster, fit, box, loadImage, picture, line, text, mono } from '../shared/art.js'
import {
  verbs, words, tones, six, initial, trade, choose, resume, decide, pairAt, fix, redeal, nextChallenge,
  totals, clean, currentPair, study, recordClip, hasHeard, seeTrace, noteLimit, selectSix,
} from './model.js'
import { clips } from './audio.js'
import { createPlayer, excerpt } from './playback.js'
import { graph, readings, colours } from './chart.js'
import { drawing } from './pictures.js'
import backdrop from '../../data/bakery.webp'

let s = initial()
let message = ''
const names = () => [tx('k68d21b50ec9c'), tx('k40da43c0f9fa')]
const things = () => [tx('k6e26e1de46b9'), tx('k8aab7c2bbdbc')]
const itemKeys = ['bun', 'token']
const titleWord = ([zh, jp, eng]) => zh + ' ' + jp + (en() ? ' · ' + eng : '')
const wordName = ([zh, _, eng]) => zh + (en() ? ' · ' + eng : '')
const groupName = (pair) => pair.map(wordName).join(' / ')
const level = ([, jp]) => tx(...tones[Number(jp.at(-1)) - 1])
const parts = () => [tx('beginning'), tx('middle'), tx('ending')]
const notify = () => window.dispatchEvent(new Event('dd365:work-change'))
const act = (code) => $('[data-act="' + code + '"]')
const send = () => btn('evidence', tx('useEvidence'), 'NotebookPen', 'tinted')
const caption = (key, ...values) => tx(key).replace(/\{(\d+)\}/g, (_, i) => values[i])
const changeText = (i) => {
  const data = readings(currentPair(s), study(s).part)[i]
  return data?.start != null && data.end != null ? data.start + ' → ' + data.end + ' Hz' : tx('gap')
}
let context
function recording(code, range) {
  if (!range) return new Audio('data:audio/mpeg;base64,' + clips[code])
  if (!context || context.state === 'closed') context = new AudioContext()
  return excerpt(context, clips[code], range)
}
const player = createPlayer(recording, {
  start(job) {
    const progress = $('#listenProgress')
    const mark = () => {
      if (player.current() !== job) return
      const { from, to } = job.range || { from: 0, to: job.sound.duration }
      const fraction = (job.sound.currentTime - from) / (to - from)
      if (progress) progress.style.setProperty('--elapsed', clamp(fraction * 100 || 0, 0, 100) + '%')
      if (page() === 'lab' && study(s).shown) drawGraph()
      requestAnimationFrame(mark)
    }
    mark()
  },
  finish() {
    $$('.tones .playing').forEach((el) => el.classList.remove('playing'))
    $('#listenProgress')?.style.removeProperty('--elapsed')
    drawGraph()
  },
  fail() {
    toast(tx('k2868eccbadf1'))
  },
})
// Commit hearing only at the end of a clip. A failed start or interrupted word
// never unlocks an answer. This event also covers changes without a DOM click.
function voice(code, button, onPlay, range) {
  player.play(code, () => {
    if (onPlay) {
      onPlay()
      notify()
    }
  }, range)
  if (!player.current()) return
  button?.classList.add('playing')
  if (page() === 'shop' && onPlay) $('.speak')?.classList.add('playing')
}
const progress = '<div id="listenProgress" aria-hidden="true"></div>'
function drawGraph() {
  const node = $('.pitch')
  if (node) graph(fit(node), node.clientWidth, node.clientHeight, currentPair(s), study(s).part, player.current())
}
function tradeLine([who, verb]) {
  const destinations = trade(who, verb)
  return caption('tradeLine', names()[who], wordName(verbs[verb]), ...destinations.map((i) => names()[i]))
}
function evidence() {
  if (page() === 'shop') return s.turns.slice(-2).map(tradeLine).join('\n')
  if (page() === 'cards') {
    if (s.marked < 0) return ''
    return tx('practicePair') + ' · ' + words[s.marked].map(titleWord).join(' / ')
  }
  const { shown, part, note } = study(s)
  if (!shown || part < 0) return ''
  const examples = currentPair(s).map(([word], i) => word + ' ' + changeText(i)).join(' · ')
  return [parts()[part] + ' · ' + examples, note.trim()].filter(Boolean).join('\n')
}
function steps() {
  const items = ['kf343b051b436', 'k9c20871290f9', 'k31ba96897ec1'].map((k) => tx(k))
  const at = !s.heard ? 0 : s.step + 1
  return `<div class="process">${items.map((item, i) =>
    `<div class="${at === i ? 'now' : at > i ? 'done' : ''}" ${at === i ? 'aria-current="step"' : ''}>
    <span>${at > i ? icon('Check', 15) : i + 1}</span>${item}</div>`).join('')}</div>`
}
function receipt() {
  const people = names(), who = people[s.who]
  const done = s.step === 2, dest = trade(s.who, s.verb)
  const heading = done ? tx('complete') : tx('k1100b588f3b2')
  const handout = done
    ? `<div class="voiceLine">${icon('CircleCheck', 22)} <b>${titleWord(verbs[s.verb])}</b> · ${level(verbs[s.verb])}</div>
       <div class="deliveries">${dest.map((person, i) =>
         `<div class="row">${drawing(itemKeys[i])}<span>${things()[i]}</span>${icon('ArrowRight', 18)}
         <b>${people[person]}</b><small>${tx(i ? 'seller' : 'buyer')}</small></div>`).join('')}</div>
       <div class="pair turnActions">${btn('switch', tx('k83d29f6e51f3'), 'ArrowLeftRight', s.turns.length === 1 ? 'solid' : '')}
       ${btn('another', tx('k2a5174d17943'), 'RefreshCw', s.turns.length === 1 ? '' : 'solid')}</div>`
    : `<h3 class="shopQuestion">${!s.heard ? caption('heardWhat', who) : tx(s.step ? 'k5e57af03a612' : 'kdfae4d5d7628')}</h3>
       <p class="note">${tx(s.heard ? 'k8a4e4872f317' : 'kfb63a6604d89')}</p>
       ${s.heard ? `<div class="pair choosePupil">${people.map((person, i) =>
          btn('pass:' + i, person, 'HandCoins', i ? 'mint' : 'peach',
            `aria-label="${esc(caption('deliver', things()[s.step], person))}"`)).join('')}</div>`
        : btn('hear', tx('k0b47f5ae6fe2'), 'Volume2', 'solid big stretch')}
       <div role="status" id="tip">${esc(message)}</div>`
  return `<section class="stack panel pad receipt" id="decision">
    <div class="between receiptHeader"><span class="over">${icon('Store', 18)}${heading}</span><b>${tx('kb6e82485ebbb')} · ${who}</b></div>
    ${handout}</section>`
}
function shop() {
  const people = names(), done = s.step === 2, dest = trade(s.who, s.verb)
  const speak = tx('ke4ace1389bac') + ' · ' + people[s.who]
  const scene = `<div class="stall" id="stall">
  <img src="${backdrop}" alt="${tx('k5720a8bb56cd')}" draggable="false">
  ${people.map((v, i) => `<button type="button" class="pupil at${i} ${s.who === i ? 'speaking' : ''}" data-act="pass:${i}"
   aria-label="${esc(done ? v : caption('deliver', things()[s.step], v))}" ${done || !s.heard ? 'disabled' : ''}>
   <span>${s.who === i ? icon('AudioLines', 17) : ''}${v}</span></button>`).join('')}
  <div class="balloon face${s.who}"><button type="button" data-act="hear" class="speak" aria-label="${speak}">
  ${icon('Volume2', 32)}<span>${done ? verbs[s.verb][0] : people[s.who]}</span></button></div>
  ${itemKeys.map((kind, i) => `<div id="${kind}" class="gift ${i === s.step ? 'moving' : i < s.step ? 'sent at' + dest[i] : 'pending'}"
    role="img" aria-label="${things()[i]}">${drawing(kind)}</div>`).join('')}
  </div>`
  const history = s.turns.length ? `<section class="receipts" id="trades">
    <div class="between"><h3>${tx('recent')}</h3>${send()}</div>
    ${s.turns.slice(-2).map((v) => `<p>${tradeLine(v)}</p>`).join('')}</section>` : ''
  const aside = done
    ? `<section class="stack panel pad twotones"><h3>${tx('contrast')}</h3>
       <div class="pair notesKey">${verbs.map((word, i) =>
       btn('sound:' + word[1], titleWord(word), 'Volume2', 'key k' + i)).join('')}</div>
       <p class="note">${tx('compareTip')}</p>
       <div class="pair moreTrades">${btn('compare:-1', tx('kb8389e5d137e'), 'AudioLines', 'tinted')}
       ${btn('challenge', tx('challenge'), 'Shuffle')}</div></section>`
    : `<section class="buddy"><h3>${icon('Ear', 21)}${tx('kc1de1d6809a8')}</h3><p>${tx('k19774e769946')}</p>
       <p class="note">${tx('oneVoice')}</p></section>`
  return `<div class="titleRow"><h2>${tx('k11059a53c90a')}</h2>
    <span class="total">${icon('Store', 17)}${tx('ka6bf902acbce')} ${s.turns.length}</span></div>
    <div class="split">
    <div class="shopLeft panel">${scene}${progress}<div class="stepBar" id="handover">${steps()}${ib('hear', tx('kd8afd68c879b'), 'Volume2', 'tinted')}</div></div>
    <div class="stack stallRight">${receipt()}${aside}</div>${history}</div>`
}
function hearShop() {
  if (s.heard) return
  s.heard = true
  message = ''
  const moveFocus = $('#decision').contains(document.activeElement)
  const fresh = document.createElement('template')
  fresh.innerHTML = receipt()
  $('#decision').replaceChildren(...fresh.content.firstElementChild.childNodes)
  $('.process').outerHTML = steps()
  $$('.pupil').forEach((el) => (el.disabled = false))
  if (moveFocus) $('.choosePupil button').focus({ preventScroll: true })
}
function give(i) {
  if (!s.heard || s.step === 2) return
  const prior = s.step
  if (!choose(s, i)) return
  if (s.step === prior) {
    message = tx(s.step ? 'k31493c1b1fb3' : 'kfa70bd8b4f61')
    $('#tip').textContent = message
    const stall = $('#stall')
    stall.classList.add('retry')
    setTimeout(() => stall.classList.remove('retry'), 450)
  } else {
    message = ''
    const usingButtons = $('.choosePupil').contains(document.activeElement) ||
      (s.step === 2 && document.activeElement.matches('.pupil'))
    show()
    if (usingButtons) {
      const next = s.step === 2 ? $('.turnActions .solid') : $('.choosePupil button')
      next.focus({ preventScroll: true })
    }
  }
  // Pointer capture can remove the drag target before the document's click.
  notify()
}
function hand() {
  const mover = $('.gift.moving'), arena = $('#stall')
  if (!mover) return
  let pointer
  const cancel = () => {
    pointer = null
    mover.style.removeProperty('transform')
    arena.removeAttribute('data-target')
  }
  listen(mover, 'pointerdown', (ev) => {
    if (!s.heard) return toast(tx('k5f20d361162c'))
    if (!ev.isPrimary || ev.button !== 0 || pointer) return
    pointer = [ev.clientX, ev.clientY, ev.pointerId]
    mover.setPointerCapture(ev.pointerId)
  })
  listen(mover, 'pointermove', (ev) => {
    if (!pointer || ev.pointerId !== pointer[2]) return
    const rect = arena.getBoundingClientRect()
    const x = clamp(ev.clientX, rect.left + 24, rect.right - 24)
    const y = clamp(ev.clientY, rect.top + 28, rect.bottom - 24)
    mover.style.transform = `translate(calc(-50% + ${x - pointer[0]}px),calc(-50% + ${y - pointer[1]}px)) rotate(-8deg)`
    arena.dataset.target = ev.clientX < rect.left || ev.clientX > rect.right || ev.clientY < rect.top || ev.clientY > rect.bottom
      ? '' : x < rect.left + rect.width * 0.4 ? '0' : x > rect.left + rect.width * 0.6 ? '1' : ''
  })
  listen(mover, 'pointercancel', cancel)
  listen(mover, 'lostpointercapture', cancel)
  listen(mover, 'pointerup', (ev) => {
    if (!pointer || ev.pointerId !== pointer[2]) return
    const target = arena.dataset.target, rect = arena.getBoundingClientRect()
    cancel()
    if (target && ev.clientY >= rect.top && ev.clientY <= rect.bottom && ev.clientX >= rect.left && ev.clientX <= rect.right) give(+target)
  })
}

function cardGame() {
  const q = pairAt(s), t = totals(s)
  if (!q) {
    return `<section class="summary panel pad stack">
    <div class="between" id="listenPrompt"><h2>${tx('k2e2430929c10')} ${t.hits} / ${words.length}</h2>
    <b class="total">${tx('kda068cf3f4ec')}</b></div>
    <p>${t.wrong.length ? tx('k1595ecd130ab') + ' ' + t.corrected + ' / ' + t.wrong.length : tx('ka707569fc0e7')}</p>
    <p class="note">${tx('kdd60f1a341c7')}</p>
    <div class="wordShelf" id="choices">${s.draw.slice(0, words.length).map(([k, answer]) => {
      const item = words[k][answer], missed = t.wrong.includes(k)
      return `<button data-act="compare:${k}" type="button">${drawing(item[1])}
        <span class="grow">${groupName(words[k])}<small>${tx(missed ? 'practiceAgain' : 'firstPass')}</small></span>${icon(missed ? 'Ear' : 'Check')}</button>`
    }).join('')}</div><div class="stack" id="explainChoice">
    <label class="field"><span>${tx('practicePair')}</span>
    <select id="practice"><option value="-1">${tx('choosePair')}</option>${words.map((pair, i) =>
      `<option value="${i}" ${i === s.marked ? 'selected' : ''}>${groupName(pair)}</option>`).join('')}</select></label>
    <div class="actions">${s.marked >= 0 ? btn('compare:' + s.marked, tx('kb8389e5d137e'), 'AudioLines', 'solid') : ''}
    ${s.marked >= 0 ? send() : ''}${btn('_export', tx('kceb79f5e419c'), 'Download')}${btn('deal', tx('k334e1030c754'), 'Shuffle')}</div></div></section>`
  }
  const [k, answer, swap] = q, pair = words[k], answered = s.at < s.answers.length
  const hit = answered && s.answers[s.at] === answer
  const heading = s.at >= words.length ? tx('kabe0290c70ba') : tx('ka2e91834e98c')
  return `<div class="deck">
    <div class="titleRow"><h2>${heading}</h2><b class="total">${s.at + 1} / ${s.draw.length}</b></div>
    <div class="deckBar" aria-hidden="true">${s.draw.map((item, i) =>
       `<i class="${i === s.at ? 'current' : i < s.at ? (s.answers[i] === item[1] ? 'right' : 'wrong') : ''}"></i>`).join('')}</div>
    <div class="deckTop" id="listenPrompt">${btn('hearCard', tx(s.listened ? 'kd8afd68c879b' : 'k6f5e58050f18'), 'Volume2', 'solid big')}</div>
    ${progress}
    <div class="pair pictures" id="choices">${[swap, 1 - swap].map((i) => {
      const item = pair[i], letter = i === swap ? 'A' : 'B'
      const state = answered ? (answer === i ? 'right' : 'other') : ''
      const role = answered ? (answer === i ? tx('recordedWord') : tx('otherWord')) : letter
      return `<button type="button" data-act="pick:${i}" class="panel pic ${state}"
      aria-label="${esc(role + ' · ' + (answered ? titleWord(item) : wordName(item)))}" ${s.listened ? '' : 'disabled'}>
      ${drawing(item[1])}<span>${answered ? icon('Volume2') + titleWord(item) : letter}</span>
      ${answered ? `<small>${role}</small>` : ''}</button>`
    }).join('')}</div>
    <div id="explainChoice"><div class="nextLine" role="status">${answered
      ? `<div class="grow"><h3>${tx(hit ? 'kd17d53e94057' : 'k1f647b0c32cc')} · ${titleWord(pair[answer])}</h3>
      <p class="note">${tx(!hit && s.at < words.length ? 'willRetry' : 'k8dab27d5097c')}</p></div>
      ${btn('compare:' + k, tx('k9f017de9edd8'), 'AudioLines', 'tinted')}
      ${btn('next', tx(s.at + 1 === s.draw.length ? 'k754481e1412a' : 'k3c3c3deda02f'), 'ArrowRight', 'solid')}`
      : `<p>${tx(s.listened ? 'k6a5fd981d4c2' : 'k46c7827a504a')}</p>`}</div>
    ${answered ? `<div class="reviewChoice">${btn('mark:' + k, tx(s.marked === k ? 'marked' : 'markPair'),
        s.marked === k ? 'Check' : 'Ear', '', chosen(s.marked === k))}
        ${s.marked >= 0 ? send() : ''}</div>` : ''}
    </div>
  </div>`
}
function hearCard() {
  if (s.listened) return
  s.listened = true
  $$('.pic').forEach((el) => (el.disabled = false))
  $('.nextLine p').textContent = tx('k6a5fd981d4c2')
  $('#listenPrompt button span').textContent = tx('kd8afd68c879b')
}
function listenLabel() {
  const heard = study(s).heard
  return tx(heard === 3 ? 'nowReveal' : heard ? 'otherClip' : 'bothClips')
}
function playLab(code, button, after) {
  voice(code, button, () => {
    if (recordClip(s, code)) {
      const control = act('sound:' + code)
      control.classList.add('hasListened')
      control.querySelector('.listenState').textContent = tx('heard')
      $('#listenLabel').textContent = listenLabel()
      act('reveal').disabled = study(s).heard !== 3
    }
    after?.()
  })
}
function chooseLab() {
  const isSix = s.family === 'six'
  return `<div class="bank" role="group" aria-label="${tx('bank')}">
    ${btn('bank:words', tx('wordPairs'), 'BookOpen', '', chosen(!isSix))}
    ${btn('bank:six', tx('k7c52642cc524'), 'AudioLines', '', chosen(isSix))}</div>
    ${isSix
      ? `<div class="toneRack">${six.map(([zh, jp], i) =>
          `<button type="button" class="${s.spot === i ? 'k0' : s.second === i ? 'k1' : ''}" data-act="six:${i}" ${chosen([s.spot, s.second].includes(i))}>
          <span>${zh}</span><small>${jp}</small></button>`).join('')}</div>
         <div class="row switchRow">${btn('switchLine', tx('k8d13bde2c015'), 'ArrowLeftRight')}<p class="note">${tx('k669cc30c182b')}</p></div>`
      : select('topic', tx('k980eb7305dbb'), [verbs, ...words].map((p, i) => [i - 1, groupName(p)]), s.focus)}`
}
function labKeys() {
  const pair = currentPair(s)
  return `<div id="pairSounds" class="stack">
    <div class="pair labKeys">${pair.map((word, i) => {
      const [zh, code, eng] = word
      const done = hasHeard(s, code)
      return `<button type="button" data-act="sound:${code}" class="labKey k${i} ${done ? 'hasListened' : ''}">
        <span class="earIcon">${icon('Volume2', 22)}</span><b>${zh}</b>${en() ? `<span>${eng}</span>` : ''}
        <span class="listenState">${tx(done ? 'heard' : 'play')}</span></button>`
    }).join('')}</div>
    ${progress}
    <div class="row automatic">${btn('sequence', tx('playBoth'), 'Headphones')}
    ${btn('reverseSequence', tx('reverseListen'), 'ArrowLeftRight')}</div>
    </div>`
}
function legend() {
  return `<div class="pair legend">${currentPair(s).map((word, i) =>
    `<span class="legend${i}"><i></i><b>${word[0]} ${word[1]}</b> ${level(word)}</span>`).join('')}</div>`
}
function pitchBoard() {
  const entry = study(s)
  if (!entry.shown) return `<section class="panel pad stack board closedBoard" id="pitchBoard">
    <div class="pair shadows" aria-hidden="true">${currentPair(s).map(([zh, code], i) =>
     `<div class="listenTile tile${i}">${s.family === 'six' ? `<span>${zh}</span>` : drawing(s.focus === -1 ? itemKeys[i] : code)}</div>`).join('')}</div>
    <div id="inspect" class="stack">
    <h3>${tx('listenFirst')}</h3><p role="status" id="listenLabel">${listenLabel()}</p>
    ${btn('reveal', tx('showPitch'), 'Eye', 'solid big', entry.heard === 3 ? '' : 'disabled')}
    </div></section>`
  const canReplay = typeof AudioContext === 'function'
  const extra = entry.part < 0 ? '' : `<div class="pair estimates">${currentPair(s).map(([word], i) => {
    const label = `<span><b>${word}</b> ${changeText(i)}</span>`
    if (!canReplay) return `<div class="legend${i}">${label}</div>`
    return `<button type="button" data-act="excerpt:${i}" class="legend${i}"
      aria-label="${esc(caption('playPart', word, parts()[entry.part]) + ' · ' + changeText(i))}">
      ${icon('Volume2', 19)}${label}</button>`
  }).join('')}</div>`
  const summary = currentPair(s).map((word, i) => titleWord(word) + ' · ' + level(word) +
    (entry.part >= 0 ? ' · ' + changeText(i) : '')).join(' / ')
  return `<section class="panel pad stack board" id="pitchBoard">
    <div class="between"><h3>${tx('estimatedPitch')}</h3>${btn('cover', tx('cover'), 'EyeOff')}</div>
    ${legend()}
    <canvas class="pitch" id="${s.family === 'six' ? 'sixGraph' : 'compareGraph'}" role="img" aria-label="${esc(summary)}"></canvas>
    <section class="stack" id="inspect"><h3>${tx('whichPart')}</h3>
      <div class="thirds" role="group" aria-label="${tx('whichPart')}">${parts().map((label, i) =>
        btn('part:' + i, label, '', '', chosen(entry.part === i))).join('')}</div>
      <div role="status">${extra || `<p class="note">${tx('pickThird')}</p>`}</div>
      ${entry.part < 0 ? '' : `<label class="field"><span class="between">${tx('yourNote')} <span id="noteCount">${entry.note.length}/${noteLimit}</span></span>
      <textarea rows="2" id="finding" autocomplete="off" maxlength="${noteLimit}" placeholder="${esc(tx('reasonStem'))}">${esc(entry.note)}</textarea></label>
      <div class="between resultTools"><p class="note">${tx(canReplay ? 'estimates' : 'wholeWord')}</p>${send()}</div>`}
    </section></section>`
}
function lab() {
  return `<div class="titleRow"><h2>${tx('labQuestion')}</h2></div>
  <div class="labs">
    <section class="panel pad stack labShelf">${chooseLab()}${labKeys()}
    <p class="note example">${tx('oneVoice')}</p></section>
    ${pitchBoard()}
    <section class="buddy labHint"><h3>${icon('Ear', 21)}${tx('compareVoices')}</h3>
    <p>${tx('pairTalk')}</p><p class="note">${tx('k0c98624d3bb9')}</p></section>
  </div>`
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
  const shopPage = page() === 'shop', cardsPage = page() === 'cards'
  const entry = study(s), pair = currentPair(s)
  if (!shopPage && !cardsPage && !entry.shown) return toast(tx('beforeExport'))
  const stats = totals(s), recent = s.turns.slice(-2)
  const review = s.marked >= 0 ? s.marked : undefined
  const rows = shopPage ? [
    [tx('kb2dfca269335'), stats.matches + '  ·  ' + tx('k3ad74b6ab3f7') + ' ' + stats.perfect],
    ...recent.map((turn, i) => [tx('trade') + ' ' + (stats.matches - recent.length + i + 1), tradeLine(turn)]),
    [tx('k8bb02832e2bd'), tx('ka53da7cee525')],
  ] : cardsPage ? [
    [tx('k2e2430929c10'), stats.hits + ' / ' + Math.min(words.length, s.answers.length)],
    [tx('k47557170cb65'), stats.corrected + ' / ' + Math.max(0, s.answers.length - words.length)],
    [tx('k499de10198b2'), stats.wrong.map((i) => groupName(words[i])).join(' · ') || '—'],
    [tx('practicePair'), review === undefined ? '—' : words[review].map(titleWord).join(' / ')],
    [tx('kbaac15983094'), tx('k942e413d158b')],
  ] : [
    ...pair.map((w, i) => [titleWord(w), level(w) + (entry.part < 0 ? '' : '  ·  ' + parts()[entry.part] + '  ·  ' + changeText(i))]),
    [tx('finding'), entry.note.trim() || tx('whichPart')],
  ]
  const heading = tx(shopPage ? 'kcaa10aaea28f' : cardsPage ? 'kd35dd02fcfc6' : 'kbc1e088c9cc6')
  const tag = shopPage ? groupName(verbs) : cardsPage ? tx('kda068cf3f4ec') : groupName(pair)
  const note = tx(shopPage ? 'k3b0d1e91c95d' : cardsPage ? 'printedDeck' : 'kde0c92982f72')
  const lang = en()
  const image = shopPage ? await loadImage(backdrop) : null
  if (lang !== en() || (shopPage && page() !== 'shop')) return
  return poster({
    heading, tag, color: colours[0], height: shopPage ? 580 : cardsPage ? 410 : 525,
    art: (c, w, h) => {
      if (shopPage) {
        picture(c, image, 0, 0, w, h, 20, true)
        const mostRecent = recent.at(-1)
        const dest = mostRecent && trade(mostRecent[0], mostRecent[1])
        names().forEach((person, i) => {
          const x = w * (i ? 0.8 : 0.2)
          const label = person + (dest ? '   ·   ' + things()[dest.indexOf(i)] : '')
          box(c, x - 172, h - 102, 344, 66, 28, '#fffbef')
          text(c, label, x, h - 70, 31, '#15433c', 740, 'center', 317)
        })
        return
      }
      if (cardsPage) {
        s.draw.slice(0, words.length).forEach(([k, answer], i) => {
          const x = 15 + (i % 3) * (w - 30) / 3, y = 15 + Math.floor(i / 3) * (h - 30) / 3
          const complete = i < s.answers.length
          const wrong = stats.wrong.includes(k)
          const colour = !complete ? '#705e55' : wrong ? colours[1] : colours[0]
          box(c, x, y, (w - 30) / 3 - 10, (h - 30) / 3 - 10, 17, !complete ? '#faf6ed' : wrong ? '#ffeddf' : '#e3f5ef')
          text(c, String(i + 1).padStart(2, '0'), x + 19, y + 32, 23, colour, 640, 'left', 48, mono)
          text(c, complete ? tx(wrong ? 'practiceAgain' : 'firstPass') : tx('waiting'), x + 80, y + 32, 23, colour, 620, 'left', 260)
          text(c, complete ? titleWord(words[k][answer]) : '—', x + 20, y + 76, 30, '#332f37', 720, 'left', 322)
        })
        return
      }
      pair.forEach((word, i) => {
        const x = 45 + i * w / 2
        line(c, [[x, 49], [x + 58, 49]], colours[i], 7, i ? [13, 9] : [])
        text(c, titleWord(word) + '   ' + level(word), x + 77, 49, 29, colours[i], 720, 'left', w / 2 - 143)
      })
      c.save()
      c.translate(0, 79)
      graph(c, w, h - 92, pair, entry.part, null, true)
      c.restore()
    },
    rows, notes: [note],
    credit: '© 粵音資料集叢 · CC BY 4.0 · github.com/jyutnet/jyutnet-cantonese-syllables · MP3 / F0 estimates',
  })
}
function pinpoint(id) {
  const element = $(id)
  if (!element) return
  const rect = element.getBoundingClientRect()
  if (rect.top < 0 || rect.bottom > innerHeight) element.scrollIntoView({ block: 'nearest' })
}
let restoredTab = ''
run({
  start: 'shop',
  icon: 'Store',
  tabs: () => [
    ['shop', tx('ka56234975871'), 'ShoppingBag'],
    ['cards', tx('k57561e167a63'), 'Headphones'],
    ['lab', tx('k57625f0debd3'), 'AudioLines'],
  ],
  render: (key) => '<h1 class="sr-only">' + esc(title()) + '</h1>' +
    (key === 'shop' ? shop() : key === 'cards' ? cardGame() : lab()),
  mount: (key) => {
    // Shared history initially keeps the current tab. On a transition between
    // tasks, show the restored tab too so that Undo has a visible effect.
    if (restoredTab && restoredTab !== key) {
      const target = restoredTab
      restoredTab = ''
      queueMicrotask(() => show(target, true))
      return
    }
    restoredTab = ''
    s.mode = key
    cleanup(player.stop)
    if (key === 'shop') hand()
    if (key === 'cards') listen($('#practice'), 'change', (e) => {
      s.marked = Number(e.target.value)
      show()
    })
    if (key === 'lab') {
      listen($('#topic'), 'change', (e) => {
        s.focus = Number(e.target.value)
        show()
      })
      const node = $('.pitch')
      if (node) resize(node, drawGraph)
      const finding = $('#finding')
      const exceedsLimit = (value) => value && finding.value.length + value.length -
          (finding.selectionEnd - finding.selectionStart) > noteLimit
      listen(finding, 'paste', (e) => {
        if (!exceedsLimit(e.clipboardData?.getData('text/plain'))) return
        e.preventDefault()
        toast(tx('longPaste'))
      })
      listen(finding, 'beforeinput', (e) => {
        if (e.isComposing || !e.cancelable || !exceedsLimit(e.data)) return
        e.preventDefault()
        toast(tx('longPaste'))
      })
      listen(finding, 'input', (e) => {
        const value = e.target.value.replace(/[\u0000-\u0008\u000B-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, '').slice(0, noteLimit)
        if (value !== e.target.value) e.target.value = value
        study(s).note = value
        $('#noteCount').textContent = value.length + '/' + noteLimit
      })
    }
  },
  action(a, arg, rest, b, event) {
    const focusNext = (button) => {
      if (event.detail === 0) button?.focus({ preventScroll: true })
    }
    switch (a) {
      case 'hear':
        return voice(verbs[s.verb][1], b, hearShop)
      case 'pass':
        return give(+arg)
      case 'switch':
      case 'another':
        if (s.step !== 2) return
        resume(s, a === 'switch')
        message = ''
        show('shop', true)
        focusNext($('.speak'))
        return
      case 'challenge':
        if (nextChallenge(s)) {
          message = ''
          show('shop', true)
          focusNext($('.speak'))
        }
        return
      case 'compare':
        s.family = 'words'
        s.focus = +arg
        show('lab', true)
        focusNext(act('sequence'))
        return
      case 'hearCard': {
        const [k, answer] = pairAt(s)
        return voice(words[k][answer][1], b, hearCard)
      }
      case 'pick':
        if (decide(s, +arg)) {
          show()
          pinpoint('#explainChoice')
        } else if (s.listened) voice(words[pairAt(s)[0]][+arg][1], b)
        return
      case 'mark':
        s.marked = s.marked === +arg ? -1 : +arg
        show()
        return
      case 'deal':
        return modal(tx('dealTitle'), `<p>${tx('discardDeck')}</p><div class="actions">
          ${btn('_close', tx('k1800e4dbf3b7'))}${btn('dealNow', tx('k334e1030c754'), 'Shuffle', 'solid')}</div>`)
      case 'dealNow':
        dismiss()
        redeal(s)
        show('cards', true)
        focusNext(act('hearCard'))
        return
      case 'next':
        fix(s)
        show('cards', true)
        act('hearCard')?.focus({ preventScroll: true })
        return
      case 'bank':
        s.family = arg
        show()
        return
      case 'six':
        selectSix(s, +arg)
        show()
        return playLab(six[s.spot][1], act('sound:' + six[s.spot][1]))
      case 'switchLine':
        ;[s.spot, s.second] = [s.second, s.spot]
        show()
        return
      case 'sound':
        return page() === 'lab' ? playLab(arg, b) : voice(arg, b)
      case 'excerpt': {
        const entry = study(s)
        if (page() !== 'lab' || !entry.shown || entry.part < 0) return
        const pair = currentPair(s)
        const range = readings(pair, entry.part)[+arg]
        if (range) voice(pair[+arg][1], b, null, range)
        return
      }
      case 'sequence':
      case 'reverseSequence': {
        const order = currentPair(s).map((word) => word[1])
        if (a === 'reverseSequence') order.reverse()
        playLab(order[0], act('sound:' + order[0]), () => playLab(order[1], act('sound:' + order[1])))
        return
      }
      case 'reveal':
        if (!seeTrace(s)) return
        show()
        focusNext($('.thirds [aria-pressed="true"]') || $('.thirds button'))
        pinpoint('.thirds')
        return
      case 'part':
        if (study(s).shown) {
          study(s).part = +arg
          show()
          pinpoint('#inspect')
        }
        return
      case 'cover':
        study(s).shown = false
        show()
        focusNext(act('sequence'))
        pinpoint('#pairSounds')
        return
      case 'evidence': {
        const text = evidence()
        if (text) window.dispatchEvent(new CustomEvent('dd365:add-evidence', { detail: { code: page(), text } }))
        return
      }
    }
  },
  reading: evidence,
  output: card,
  help,
  save: () => s,
  validate: clean,
  load: (r, history) => {
    s = r
    message = ''
    restoredTab = history ? s.mode : ''
    return s.mode
  },
  reset: () => {
    s = initial()
    message = ''
  },
})

// A keyboard event starting inside the common toolbar belongs to the toolbar.
// Once the student opens this lesson's tour, put focus in its first step.
// Remember the actual opener, including a focused control inside a shadow root.
const guide = $('.w3-guide')
let guideOpen = false
let opener = null
new MutationObserver(() => {
  if (guideOpen === !guide.hidden) return
  guideOpen = !guide.hidden
  const active = document.activeElement
  if (guideOpen) {
    opener = active?.shadowRoot?.activeElement || null
    $('[data-walk="next"]', guide)?.focus({ preventScroll: true })
  } else {
    const tab = $('.investigate [aria-current]')
    if (!document.querySelector('dialog[open]') && (active === document.body || active === tab || guide.contains(active))) {
      const back = opener?.isConnected ? opener : tab
      back?.focus({ preventScroll: true })
    }
    opener = null
  }
}).observe(guide, { attributes: true, attributeFilter: ['hidden'] })
