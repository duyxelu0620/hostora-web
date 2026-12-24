{
const root = document.documentElement, live = root.classList.contains('live')
const story = document.getElementById('story'), stage = story.querySelector('.stage')
const steps = [...stage.children], N = steps.length - 1
const txt = steps.map(s => s.querySelector('.txt')), phone = stage.querySelector('.phone'), scr = phone.querySelector('.scr')

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const ease = v => v * v * (3 - 2 * v)                                  // soft at both ends
const out = v => 1 - Math.pow(1 - v, 3)
const span = (p, a, b) => clamp((p - a) / (b - a))
const GROUND = { deep: '#1e3a2b', white: '#fff', lime: '#d9f84a' }
const paint = (e, c) => { if (e.c !== c) { e.c = c; e.style.backgroundColor = GROUND[c] } }

// The camera's path: time in steps, then x (share of half the width), y (share of the height), scale, turns in degrees.
// Every step has a pose going in and one going out, so the phone never stands still; between steps it flies.
const WIDE = [
  [-.30, .46, .02, 1.00, 8, -24, 4], [.25, .42, .00, 1.05, 5, -13, 2], [.52, .02, .04, .80, 30, 22, -13],
  [.78, -.40, .01, 1.02, 6, 20, -3], [1.22, -.40, .01, 1.08, 3, 11, -1], [1.50, .02, -.04, 1.62, 14, -30, 8],
  [1.78, .42, .01, 1.03, 7, -20, 3], [2.22, .42, -.01, 1.11, 3, -10, 1], [2.50, .02, .02, .78, -26, 34, 14],
  [2.78, -.40, .01, 1.04, 6, 21, -3], [3.22, -.40, -.01, 1.12, 3, 11, -1], [3.50, .02, .00, .86, 8, 180, -7],
  [3.78, .42, .01, 1.02, 7, 338, 3], [4.22, .42, .00, 1.10, 3, 349, 1], [4.50, -.02, -.02, 1.55, -12, 392, -8],
  [4.78, -.40, .00, 1.04, 6, 381, -3], [5.22, -.40, .00, 1.08, 3, 371, -1], [5.50, .02, .03, .80, 28, 334, 12],
  [5.78, .42, .01, 1.03, 7, 340, 3], [6.30, .42, -.01, 1.10, 3, 350, 1]
]
const TALL = WIDE.map(([t, x, y, s, rx, ry, rz], i) => {
  const fly = Math.abs(t % 1 - .5) < .1
  return fly ? [t, (i % 6 < 3 ? .10 : -.10), 0, s > 1 ? 1.5 : .94, rx, ry, rz] : [t, x > 0 ? .03 : -.03, 0, 1 + (s - 1) * .7, rx, x > 0 ? (ry > 180 ? 360 + (ry - 360) * .7 : ry * .7) : (ry > 180 ? 360 + (ry - 360) * .7 : ry * .7), rz * .7]
})
// Catmull-Rom through the poses: speed carries on through each one, nothing stops and starts.
const pose = (keys, p) => {
  let i = 0
  while (i < keys.length - 2 && p > keys[i + 1][0]) i++
  const a = keys[Math.max(i - 1, 0)], b = keys[i], c = keys[i + 1], d = keys[Math.min(i + 2, keys.length - 1)]
  const h = c[0] - b[0], u = clamp((p - b[0]) / h), u2 = u * u, u3 = u2 * u
  return b.map((v, k) => {
    const m1 = a === b ? 0 : (c[k] - a[k]) / (c[0] - a[0]) * h, m2 = c === d ? 0 : (d[k] - b[k]) / (d[0] - b[0]) * h
    return (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * m1 + (3 * u2 - 2 * u3) * c[k] + (u3 - u2) * m2
  })
}

if (live) {
  // One phone holds all seven screens and every popup.
  const isl = scr.querySelector('.isl'), panes = steps.map(s => s.querySelector('.pane'))
  panes.forEach(e => scr.insertBefore(e, isl))
  const rolls = panes.map(e => [...e.querySelectorAll('img')]), cover = panes[5].querySelector('.cover')
  const face = document.createDocumentFragment()
  const add = (cls, tf) => { const e = document.createElement('i'); e.className = cls; if (tf) e.style.transform = tf; face.append(e) }
  for (let k = 9; k; k--) add('edge', `translateZ(${-k * 1.8}px)`)
  add('body3'); add('shade')
  const back = document.createElement('div'); back.className = 'back'
  back.innerHTML = '<div class="cam"><i></i><i></i><i></i></div><img src="img/icon.png" alt="">'
  face.append(back)
  const hill = document.createElement('i'); hill.className = 'rise-ground'; stage.prepend(hill)
  phone.prepend(face)
  const pops = steps.flatMap((s, i) => {
    const box = s.querySelector('.pops'); phone.append(box)
    return [...box.children].map((e, n) => ({ e, i, n, at: e.dataset.at.split(',').map(Number), sw: e.querySelector('.yes') }))
  })
  let tall, W, H, pw, ph, base = [], p = -1, goal = 0, last = 0, on = false, raf = 0

  const measure = () => {
    tall = matchMedia('(max-width:760px)').matches; W = stage.offsetWidth; H = stage.offsetHeight
    pw = phone.offsetWidth; ph = phone.offsetHeight
    base = txt.map(t => t.offsetTop + t.offsetHeight + 34)
    for (const o of pops) {
      const [x, y, , mx, my] = o.at
      const near = W < 1000                                            // no room beside the phone
      o.e.style.left = (near ? mx : x) + '%'; o.e.style.top = (near ? my : y) + '%'
      o.dx = pw / 2 - (o.e.offsetLeft + o.e.offsetWidth / 2); o.dy = ph * .4 - (o.e.offsetTop + o.e.offsetHeight / 2)
    }
  }
  const read = () => { const r = story.getBoundingClientRect(); goal = clamp(-r.top / (story.offsetHeight - H) * N, 0, N) }

  const draw = now => {
    const k = Math.min(Math.floor(p), N - 1), f = p - k, idle = Math.sin(now / 1500), idle2 = Math.cos(now / 1900)
    // camera
    const [, x, y, s, rx, ry, rz] = pose(tall ? TALL : WIDE, p)
    const enter = out(span(now - born, 0, 1300))
    // narrow screens: under the words while they are read, mid-screen while flying
    const air = Math.sin(Math.PI * clamp((f - .2) / .6)), mid = (H - ph) / 2 + H * .02
    const under = base[k] + (base[k + 1] - base[k]) * ease(f)
    const top = tall ? under + (mid - under) * air * air + Math.max(0, s - 1) * ph / 2 * (1 - air) : 0
    const X = x * W / 2, Y = top + y * H + idle * 5 + (1 - enter) * H * .55
    phone.style.transform = `translate3d(${X}px,${Y}px,0) rotateX(${rx + idle2 * 1.2 + (1 - enter) * 38}deg) rotateY(${ry + idle * 1.8 - (1 - enter) * 40}deg) rotateZ(${rz}deg) scale(${s * (.72 + .28 * enter)})`
    // ground
    const a = steps[k].dataset.ground, b = steps[k + 1].dataset.ground, g = a === b ? 0 : ease(span(f, .3, .72))
    paint(story, g < 1 ? a : b); paint(hill, b)
    hill.style.visibility = g > 0 && g < 1 ? 'visible' : 'hidden'
    hill.style.transform = `translate3d(0,${(1 - g) * 82 - g * 16}%,0)`
    // words
    txt.forEach((t, i) => {
      const d = p - i, o = 1 - ease(span(Math.abs(d), .2, .4)), show = o > .001
      t.style.visibility = show ? 'visible' : 'hidden'
      if (show) { t.style.opacity = o; t.style.transform = `translate3d(0,calc(${tall ? '0%' : '-50%'} + ${-d * 130}px),0)` }
    })
    // screens: each one is drawn up over the last while the phone is in the air
    panes.forEach((e, i) => {
      const v = i ? ease(span(p, i - .66, i - .34)) : 1, gone = i < N && p > i + .7
      e.style.visibility = v > 0 && !gone ? 'visible' : 'hidden'
      e.style.transform = `translate3d(0,${(1 - v) * 101}%,0)`
    })
    const shift = (i, y) => rolls[i].forEach(e => { e.style.transform = `translate3d(0,${y}%,0)` })
    shift(3, -34 * ease(span(p, 2.62, 3.12))); shift(6, -46.5 * ease(span(p, 5.62, 6)))
    if (tall) panes[5].firstElementChild.style.setProperty('transform', `translate3d(0,${-(H < 720 ? 25 : 14) * ease(span(p, 4.6, 5))}%,0)`, 'important')
    cover.style.opacity = 1 - ease(span(p, 4.86, 5.06))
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
    p += (goal - p) * (1 - Math.exp(-dt * 8.5))                         // follows the finger, a breath behind
    if (Math.abs(goal - p) < .0004) p = goal
    draw(now)
    raf = on ? requestAnimationFrame(tick) : 0
  }
  let born = performance.now()
  measure(); read(); p = goal; if (goal > .2) born -= 5000
  last = performance.now(); draw(last); stage.classList.add('set')
  addEventListener('scroll', read, { passive: true })
  addEventListener('resize', () => { measure(); read() })
  document.fonts.ready.then(measure)
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick) } }).observe(story)
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .2 })
  document.querySelectorAll('.rise').forEach(e => io.observe(e))
  root.remeasure = measure
}
document.getElementById('lang').onclick = () => {
  const l = root.dataset.l === 'vi' ? 'en' : 'vi'
  root.dataset.l = root.lang = l
  if (root.remeasure) root.remeasure()
  try { localStorage.hl = l } catch (e) {}
}
}
