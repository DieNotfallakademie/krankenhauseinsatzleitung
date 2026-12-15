const m = document.getElementById('hmenu'), n = document.getElementById('hlinks')
if (m && n) {
  const t = o => { n.classList.toggle('open', o); m.setAttribute('aria-expanded', String(o)) }
  m.addEventListener('click', () => t(m.getAttribute('aria-expanded') !== 'true'))
  document.addEventListener('click', e => { if (!m.contains(e.target) && !n.contains(e.target)) t(false) })
  document.addEventListener('keydown', e => { if (e.key === 'Escape') t(false) })
}
