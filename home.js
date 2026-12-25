{
const root = document.documentElement, live = root.classList.contains('live')
const story = document.getElementById('story'), stage = story.querySelector('.stage')
const steps = [...stage.children], N = steps.length - 1
const txt = steps.map(s => s.querySelector('.txt')), phone = stage.querySelector('.phone'), scr = phone.querySelector('.scr')

const pin = () => root.classList.toggle('moved', scrollY > 8)
addEventListener('scroll', pin, { passive: true }); pin()

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const ease = v => v * v * (3 - 2 * v)                                  // soft at both ends
const out = v => 1 - Math.pow(1 - v, 3)
const span = (p, a, b) => clamp((p - a) / (b - a))
// Colour fields: r,g,b, strength, then centre in % of the screen
const GROUND = {
  deep: [['217,248,74', .42, 88, 88], ['62,150,104', .75, 8, 62], ['10,154,131', .5, 80, 12]],
  white: [['217,248,74', .85, 6, 92], ['150,222,186', .75, 96, 70], ['255,226,140', .5, 82, 6]],
  lime: [['255,255,255', .85, 90, 16], ['110,205,120', .7, 8, 84], ['255,238,120', .9, 70, 96]]
}

// Where the phone rests at each step: turned a little one way, then the other. It flies in once, then stays put to be read.
const rest = (i, tall) => tall ? [i % 2 ? .02 : -.01, 1, 2, i % 2 ? 6 : -6, 0] : [.42, 1.04, 4, i % 2 ? -9 : -15, i % 2 ? .5 : 1.5]

if (live) {
  // One phone. Its screen is a single canvas, so there is never an unpainted picture to flash white.
  const cv = document.createElement('canvas'), cx = cv.getContext('2d', { alpha: false })
  cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Hostora')
  scr.prepend(cv)
  const NAMES = ['month', 'timeline', 'tasks', 'perm', 'staff', 'chat', 'rep', 'bill', 'log'], pics = {}
  const load = l => pics[l] || (pics[l] = NAMES.map(n => {
    const o = { ok: false, i: new Image() }
    o.i.onload = () => { const done = () => { o.ok = true; shown = '' }; o.i.decode ? o.i.decode().then(done, done) : done() }
    o.i.src = `img/${n}-${l}.webp`; return o
  }))
  const face = document.createDocumentFragment()
  const add = (cls, tf) => { const e = document.createElement('i'); e.className = cls; if (tf) e.style.transform = tf; face.append(e) }
  for (let k = 4; k; k--) add('edge', `translateZ(${-k * 4}px)`)
  add('body3')
  const back = document.createElement('div'); back.className = 'back'
  back.innerHTML = '<div class="cam"><i></i><i></i><i></i></div><img src="img/icon.png" alt="">'
  face.append(back)
  phone.prepend(face)
  const pops = steps.flatMap((s, i) => {
    const box = s.querySelector('.pops'); phone.append(box)
    return [...box.children].map((e, n) => ({ e, i, n, at: e.dataset.at.split(',').map(Number), sw: e.querySelector('.yes') }))
  })
  const bg = {}
  for (const name in GROUND) {
    const e = document.createElement('div'); e.className = 'bg ' + name
    const blobs = GROUND[name].map(([c, a, x, y]) => {
      const b = document.createElement('i')
      b.style.cssText = `left:${x}%;top:${y}%;--b:rgba(${c},${a});--m:rgba(${c},${a * .42});--e:rgba(${c},0)`
      e.append(b); return b
    })
    stage.prepend(e); bg[name] = { e, blobs }
  }
  // headings arrive word by word
  const words = txt.map(t => {
    const list = [], h = t.querySelector('h1,h2'), w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), nodes = []
    while (w.nextNode()) nodes.push(w.currentNode)
    const count = new Map()
    for (const n of nodes) {
      const frag = document.createDocumentFragment()
      for (const part of n.data.split(/(\s+)/)) {
        if (!part.trim()) { frag.append(part); continue }
        const e = document.createElement('span'); e.className = 'w'; e.textContent = part; frag.append(e)
        const l = n.parentElement.closest('[lang]') || h, c = count.get(l) || 0; count.set(l, c + 1); list.push({ e, c, l, count })
      }
      n.replaceWith(frag)
    }
    return list
  })
  phone.prepend(face)
  let tall, W, H, pw, ph, base = [], p = -1, raw = 0, moved = -1e4, last = 0, on = false, raf = 0, shown = ''

  const measure = () => {
    tall = matchMedia('(max-width:760px)').matches; W = stage.offsetWidth; H = stage.offsetHeight
    pw = phone.offsetWidth; ph = phone.offsetHeight
    cv.width = 760; cv.height = Math.round(760 * scr.offsetHeight / scr.offsetWidth); shown = ''; load(root.dataset.l)
    base = txt.map(t => t.offsetTop + t.offsetHeight + 34)
    for (const o of pops) {
      const [x, y, , mx, my] = o.at
      const up = !tall || H >= 720 ? 0 : o.i === 5 ? 7 : o.i === 7 && o.n ? 10 : 0   // short phones: keep the note in view
      const near = W < 1000                                            // no room beside the phone
      o.e.style.left = (near ? mx : x) + '%'; o.e.style.top = (near ? my - up : y) + '%'
      o.dx = pw / 2 - (o.e.offsetLeft + o.e.offsetWidth / 2); o.dy = ph * .4 - (o.e.offsetTop + o.e.offsetHeight / 2)
    }
  }
  const read = () => { const r = story.getBoundingClientRect(); raw = clamp(-r.top / (story.offsetHeight - H) * N, 0, N) }
  // While the page moves the scene follows; as soon as it rests the scene finishes on the nearest step, never half-way.
  const target = now => { const k = Math.floor(raw); return now - moved < 120 ? k + ease(span(raw - k, .3, .7)) : Math.round(raw) }

  const screen = () => {
    const key = p.toFixed(4)
    if (key === shown) return
    const set = load(root.dataset.l), w = cv.width, h = cv.height, bar = 44 * w / scr.offsetWidth
    const roll = i => i === 3 ? .34 * ease(span(p, 2.7, 3)) : i === 6 ? .465 * ease(span(p, 5.7, 6)) : i === 5 && tall ? (H < 720 ? .31 : .14) * ease(span(p, 4.7, 5)) : 0
    let first = Math.max(0, Math.ceil(p + .34) - 1); while (first && !set[first].ok) first--
    if (!set[first].ok) return
    for (let i = Math.max(0, first - 1); i <= first; i++) {
      const v = i ? ease(span(p, i - .66, i - .34)) : 1, o = set[i]
      if (!v || !o.ok) continue
      const y = (1 - v) * h, ih = o.i.naturalHeight * w / o.i.naturalWidth
      cx.fillStyle = '#fff'; cx.fillRect(0, y, w, h)
      cx.drawImage(o.i, 0, y + bar - roll(i) * ih, w, ih)
      if (i === 5) { const c = 1 - ease(span(p, 4.8, 4.98)); if (c > 0) { cx.globalAlpha = c; cx.fillRect(0, y + bar + (.676 - roll(5)) * ih, w, .224 * ih); cx.globalAlpha = 1 } }
      cx.fillRect(0, y, w, bar)
    }
    shown = key
  }

  const draw = now => {
    const k = Math.min(Math.floor(p), N - 1), f = p - k, idle = Math.sin(now / 1500), idle2 = Math.cos(now / 1900)
    // camera
    const A = rest(k, tall), B = rest(k + 1, tall), g0 = ease(f), [x, s, rx, ry, rz] = A.map((v, n) => v + (B[n] - v) * g0)
    const enter = out(span(now - born, 0, 1900)), far = 1 - enter
    const top = tall ? base[k] + (base[k + 1] - base[k]) * g0 : 0
    phone.style.transform = `translate3d(${x * W / 2 + far * W * .3}px,${top + idle * 3 + far * H * .7}px,0) rotateX(${rx + idle2 * .6 + far * 40}deg) rotateY(${ry + idle - far * 200}deg) rotateZ(${rz + far * 24}deg) scale(${s * (1 + far * .7)})`
    if (enter === 1 && !back.hidden) back.hidden = true
    if (enter < 1 && back.hidden) back.hidden = false
    // ground
    const a = steps[k].dataset.ground, b = steps[k + 1].dataset.ground, g = a === b ? 0 : ease(span(f, .26, .74))
    for (const name in bg) {
      const { e, blobs } = bg[name], next = name === b && a !== b, show = name === a ? g < 1 : next && g > 0
      e.style.visibility = show ? 'visible' : 'hidden'
      if (!show) continue
      e.style.zIndex = next ? -1 : -2
      e.style.transform = `translate3d(0,${next ? (1 - g) * 148 : 0}%,0)`
      blobs.forEach((o, n) => {
        const w = now / (3600 + n * 900) + n * 2.2, m = p * 1.3 + n * 2
        o.style.transform = `translate3d(${Math.sin(w) * W * .09 + Math.sin(m) * W * .14}px,${Math.cos(w * .8) * H * .07 + Math.cos(m) * H * .08}px,0) scale(${8 + Math.sin(w * .7)})`
      })
    }
    // words
    txt.forEach((t, i) => {
      const d = p - i, o = 1 - ease(span(Math.abs(d), .2, .4)), show = o > .001
      t.style.visibility = show ? 'visible' : 'hidden'
      if (show) {
        const t0 = i ? span(p, i - .4, i - .04) : span(now - born, 100, 1000)
        if (words[i].v !== t0) { words[i].v = t0; for (const { e, c, l, count } of words[i]) { const v = out(clamp(t0 * 2 - c / count.get(l))); e.style.opacity = v; e.style.transform = `translate3d(0,${(1 - v) * .7}em,0)` } }
        t.style.opacity = o; t.style.transform = `translate3d(0,calc(${tall ? '0%' : '-50%'} + ${-d * 70}px),0)` }
    })
    screen()
    // popups: out of the glass, towards the reader, and back
    for (const o of pops) {
      const inn = o.i ? out(span(p, o.i - .34 + o.n * .06, o.i - .06 + o.n * .06)) : out(span(now - born, 700 + o.n * 130, 1500 + o.n * 130))
      const off = o.i < N ? ease(span(p, o.i + .24 + o.n * .02, o.i + .44)) : 0, v = inn * (1 - off)
      if (v < .004) { if (o.vis) { o.e.style.visibility = 'hidden'; o.vis = false } continue }
      if (!o.vis) { o.e.style.visibility = 'visible'; o.vis = true }
      const bob = Math.sin(now / 1300 + o.i + o.n * 2.1) * 5, z = o.at[2] * (tall ? .6 : 1)
      o.e.style.opacity = clamp(v * 1.7)
      o.e.style.transform = `translate3d(${o.dx * (1 - v)}px,${o.dy * (1 - v) + bob * v}px,${8 + z * v}px) scale(${.55 + .45 * v})`
      if (o.sw) o.sw.classList.toggle('on', v > .92)
    }
  }
  const tick = now => {
    const dt = Math.min((now - last) / 1000, .05); last = now
    const goal = target(now)
    p += (goal - p) * (1 - Math.exp(-dt * 7))                          // a breath behind the finger
    if (Math.abs(goal - p) < .0006) p = goal
    draw(now)
    raf = on ? requestAnimationFrame(tick) : 0
  }
  let born = performance.now()
  measure(); read(); p = Math.round(raw)
  const start = () => { if (stage.classList.contains('set')) return; born = performance.now() - (p ? 5000 : 0); last = born; draw(performance.now()); stage.classList.add('set') }
  const wait = setInterval(() => { if (load(root.dataset.l)[p] && load(root.dataset.l)[p].ok) { clearInterval(wait); start() } }, 30)
  setTimeout(start, 1500)
  const wake = () => { shown = '' }
  addEventListener('pageshow', wake); document.addEventListener('visibilitychange', wake)
  addEventListener('scroll', () => { moved = performance.now(); read() }, { passive: true })
  addEventListener('resize', () => { measure(); read() })
  document.fonts.ready.then(measure)
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick) } }).observe(story)
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target) } }), { threshold: .2 })
  document.querySelectorAll('.rise,.kit').forEach(e => io.observe(e))
  root.remeasure = measure
}
// Find free rooms: the phone acts out the three steps with the app's own screens, one after another while it is on show.
{
  const find = document.getElementById('free'), acts = [...find.querySelectorAll('.acts button')], tip = find.querySelector('.tip')
  const mo = find.querySelector('.mo'), ls = find.querySelector('.ls'), OUT = 'cubic-bezier(.23,1,.32,1)', MOVE = 'cubic-bezier(.77,0,.175,1)'
  const LONG = [4600, 4200, 4800]
  let run = 0, loop = true, anims = [], seen = false
  const wait = ms => new Promise(r => setTimeout(r, ms))
  const play = (e, k, o) => { const a = e.animate(k, { fill: 'both', ...o }); anims.push(a); return a }
  const frame = f => { find.dataset.f = f }
  // Places on the screen, in % of the picture under the 44px status bar.
  const at = (x, y) => { const s = tip.parentElement; return `translate(${x * s.offsetWidth / 100}px,${44 + y * (s.offsetHeight - 44) / 100}px)` }
  const press = (x, y, from) => play(tip, [
    { transform: at(...(from || [x, y + 9])) + ' scale(1)', opacity: from ? 1 : 0 }, { transform: at(x, y) + ' scale(1)', opacity: 1, offset: .62 },
    { transform: at(x, y) + ' scale(.72)', opacity: 1, offset: .8 }, { transform: at(x, y) + ' scale(1)', opacity: 1 }], { duration: 800, easing: 'ease-in-out' })
  const lift = () => play(tip, [{ opacity: 0 }], { duration: 200 })
  const swipe = () => {
    const o = { duration: 620, easing: MOVE }, [m1, m2] = mo.children
    play(tip, [{ transform: at(80, 28), opacity: 0 }, { transform: at(76, 28), opacity: 1, offset: .2 }, { transform: at(22, 28), opacity: 1, offset: .85 }, { transform: at(16, 28), opacity: 0 }], { duration: 900, easing: 'ease-in-out' })
    return wait(180).then(() => {
      play(mo, [{ visibility: 'visible', clipPath: 'inset(21% 3.9% 63.1% 3.9% round 0 0 24px 24px)' }, { visibility: 'visible', clipPath: 'inset(21% 3.9% 44.3% 3.9% round 0 0 24px 24px)' }], o)
      play(ls, [{ visibility: 'visible' }, { visibility: 'visible' }], o); play(ls.firstChild, [{ transform: 'none' }, { transform: 'translateY(18.8%)' }], o)
      play(m1, [{ transform: 'none' }, { transform: 'translateX(-100%)' }], o); play(m2, [{ transform: 'translateX(100%)' }, { transform: 'none' }], o)
      setTimeout(() => { if (find.dataset.k === '1') frame('c') }, 260)
      return wait(700)
    })
  }
  const clear = () => { anims.forEach(a => a.cancel()); anims = [] }
  const step = async k => {
    const me = ++run, off = () => me !== run
    clear(); find.dataset.k = k
    acts.forEach((b, i) => b.setAttribute('aria-pressed', i === k))
    if (!live) return frame('bcd'[k])
    play(acts[k].querySelector('i'), [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: LONG[k] })
    const end = wait(LONG[k])
    frame('abc'[k]); await wait(k ? 500 : 700); if (off()) return
    if (k === 0) {
      press(75.5, 26.6); await wait(560); if (off()) return; frame('s')
      await wait(620); if (off()) return; press(61.2, 11.5, [75.5, 26.6]); await wait(560); if (off()) return; frame('b'); await wait(260); if (off()) return; lift()
    } else if (k === 1) {
      await swipe(); if (off()) return; anims.filter(a => a.effect.target !== acts[k].querySelector('i')).forEach(a => a.cancel())
    } else {
      press(89.5, 80); await wait(560); if (off()) return; frame('d'); await wait(200); if (off()) return; lift()
    }
    await end; if (off()) return
    if (loop && seen) step((k + 1) % 3)
  }
  acts.forEach((b, i) => { b.onclick = () => { loop = false; step(i) } })
  if (live) {
    // Starts over from the first step when it comes into view, and rests when it leaves.
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting === seen) return
      seen = e.isIntersecting
      if (seen) { find.classList.add('seen'); if (loop) step(0) } else if (loop) { run++; clear() }
    }, { threshold: .25 }).observe(find)
  }
}
document.getElementById('lang').onclick = () => {
  const l = root.dataset.l === 'vi' ? 'en' : 'vi'
  root.dataset.l = root.lang = l
  if (root.remeasure) root.remeasure()
  try { localStorage.hl = l } catch (e) {}
}
}
