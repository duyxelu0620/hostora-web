{
const root = document.documentElement, live = root.classList.contains('live')
const story = document.getElementById('story'), stage = story.firstElementChild.nextElementSibling, steps = [...stage.children]
let at = -1

// Puts the phone under the current words on narrow screens; wide ones centre it in CSS.
const place = () => {
  if (!live) return
  const t = steps[Math.max(at, 0)].firstElementChild
  stage.style.setProperty('--y', t.offsetTop + t.offsetHeight + 26 + 'px')
}
const go = () => {
  const r = story.getBoundingClientRect(), run = story.offsetHeight - stage.offsetHeight
  const i = Math.max(0, Math.min(steps.length - 1, Math.round(-r.top / run * (steps.length - 1))))
  if (i === at) return
  at = i
  steps.forEach((s, n) => { s.classList.toggle('on', n === i); s.classList.toggle('past', n < i) })
  steps[0].firstElementChild.inert = i > 0
  story.dataset.ground = steps[i].dataset.ground
  place()
}
if (live) {
  addEventListener('scroll', go, { passive: true })
  addEventListener('resize', () => { go(); place() })
  document.fonts.ready.then(place)
  go()
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('ready')))
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .2 })
  document.querySelectorAll('.rise').forEach(e => io.observe(e))
}
document.getElementById('lang').onclick = () => {
  const l = root.dataset.l === 'vi' ? 'en' : 'vi'
  const swap = () => { root.dataset.l = root.lang = l; place() }
  live && document.startViewTransition ? document.startViewTransition(swap) : swap()
  try { localStorage.hl = l } catch (e) {}
}
}
