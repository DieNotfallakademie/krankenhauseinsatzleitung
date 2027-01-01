const el = id => document.getElementById(id)
document.documentElement.classList.add('js')
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

/* Navigation */
const menu = el('menu'), links = el('links')
function toggle(open) {
  links.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
}
menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', e => { if (!menu.contains(e.target) && !links.contains(e.target)) toggle(false) })
links.addEventListener('click', () => toggle(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false) })

/* Hero: Produktansicht richtet sich beim Scrollen auf */
const frame = document.querySelector('.frame')
if (!reduce) {
  let ticking = false
  const update = () => {
    const r = el('stage').getBoundingClientRect()
    const p = Math.min(1, Math.max(0, (innerHeight * .95 - r.top) / (innerHeight * .65)))
    frame.style.setProperty('--p', p.toFixed(3))
    ticking = false
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }, { passive: true })
  update()
}

/* Einblenden */
const items = document.querySelectorAll('.reveal')
if (reduce || !('IntersectionObserver' in window)) items.forEach(i => i.classList.add('in'))
else {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
  }), { threshold: .15, rootMargin: '0px 0px -6% 0px' })
  items.forEach(i => io.observe(i))
}

/* Funktionen */
const tabs = document.querySelectorAll('.tour-list button')
const screen = el('screen'), shot = screen.querySelector('img')
tabs.forEach(tab => tab.onclick = () => {
  if (tab.getAttribute('aria-selected') === 'true') return
  tabs.forEach(t => t.setAttribute('aria-selected', String(t === tab)))
  const src = '/assets/img/' + tab.dataset.img
  shot.classList.add('swap')
  setTimeout(() => {
    shot.src = src
    shot.classList.toggle('fit', tab.dataset.img.includes('lagemonitor'))
    shot.alt = tab.dataset.alt
    screen.href = src
    shot.onload = () => shot.classList.remove('swap')
    setTimeout(() => shot.classList.remove('swap'), 400)
  }, reduce ? 0 : 160)
  el('caption').textContent = tab.querySelector('span').textContent
})

/* Kontaktformular */
document.querySelectorAll('a[href="#kontakt"]').forEach(link => {
  link.onclick = () => { el('topic').selectedIndex = link.id === 'partner' ? 1 : 0 }
})
const form = document.querySelector('form')
const statusText = document.querySelector('output')
const recipient = 'kontakt@notfallakademie.org'
function prepare(copy) {
  if (!form.reportValidity()) return
  const subject = 'KRISENSTAB – ' + el('topic').value
  const body = ['Guten Tag,', '', 'bitte kontaktieren Sie mich zum Thema „' + el('topic').value + '“.', '', el('person').value, el('clinic').value, el('email').value].join('\r\n')
  if (copy) {
    const text = recipient + '\n' + subject + '\n\n' + body
    statusText.textContent = text
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => {
      statusText.textContent = 'Kopiert. Bitte in eine E-Mail einfügen und an ' + recipient + ' senden.'
    }).catch(() => {})
  } else {
    statusText.textContent = 'Bitte senden Sie den Entwurf im E-Mail-Programm ab. Falls es sich nicht öffnet, wählen Sie „Anfrage kopieren“.'
    location.href = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  }
}
const send = form.querySelector('.btn')
let source = 'direct', key
document.querySelectorAll('a[href="#kontakt"]').forEach(link => link.addEventListener('click', () => {
  source = link.id === 'partner' ? 'pilot' : link.closest('header') ? 'header' : 'hero'
  key = undefined
  statusText.textContent = ''
}))
el('copy').onclick = () => prepare(true)
form.oninput = () => { key = undefined; statusText.textContent = '' }
if (location.protocol === 'file:') send.firstChild.textContent = 'E-Mail öffnen '
form.onsubmit = async event => {
  event.preventDefault()
  if (send.disabled) return
  if (location.protocol === 'file:') return prepare(false)
  const values = Object.fromEntries(['topic', 'person', 'clinic', 'email', 'website'].map(id => [id, el(id).value.trim()]))
  const controls = Array.from(form.elements).filter(c => c.tagName !== 'OUTPUT')
  controls.forEach(c => c.disabled = true)
  statusText.textContent = 'Anfrage wird gesendet …'
  try {
    key ||= crypto.randomUUID()
    const result = await fetch('/api/anfrage', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...values, source, key }), signal: AbortSignal.timeout(15000)
    })
    if (!result.ok || (await result.json()).ok !== true) throw Error()
    form.reset()
    key = undefined
    statusText.textContent = 'Vielen Dank! Ihre Anfrage wurde zum Versand angenommen. Wir melden uns per E-Mail.'
  } catch {
    statusText.textContent = 'Versand nicht bestätigt. Bitte versuchen Sie es erneut oder kopieren Sie die Anfrage für eine E-Mail an ' + recipient + '.'
  } finally { controls.forEach(c => c.disabled = false) }
}

/* Bild vergrößern */
const dialog = document.querySelector('dialog')
screen.onclick = event => {
  if (!dialog.showModal || event.ctrlKey || event.metaKey) return
  event.preventDefault()
  dialog.querySelector('img').src = screen.href
  dialog.querySelector('img').alt = shot.alt
  dialog.showModal()
  dialog.scrollTop = 0
}
dialog.onclick = event => { if (event.target.tagName !== 'IMG') dialog.close() }
