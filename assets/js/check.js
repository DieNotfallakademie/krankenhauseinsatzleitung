const el = id => document.getElementById(id)

const groups = ['Führung und Besetzung', 'Ablauf und Alarmierung', 'Stabsarbeit und Digitalisierung', 'Ausfallsicherheit und Übung']
const questions = [
  { g: 0, topic: 'Führungsfähigkeit', short: 'Stabsmäßiges Führen',
    title: 'Beherrschen die Mitglieder Ihrer Krankenhauseinsatzleitung das stabsmäßige Führen?',
    text: 'Ihre Führungskräfte sind in den Grundsätzen der FwDV 100 ausgebildet und können Führungsvorgang, Sachgebietsarbeit, Lagebesprechungen und strukturierte Entscheidungsfindung praktisch anwenden.',
    field: 'Stabsmäßiges Führen praktisch trainieren: Führungsvorgang, Sachgebietsarbeit und Lagebesprechungen nach FwDV 100.' },
  { g: 0, topic: 'Sofortige Handlungsfähigkeit', short: 'OpKEL rund um die Uhr', critical: true,
    title: 'Ist Ihre operative Krankenhauseinsatzleitung (OpKEL) rund um die Uhr einsatzbereit?',
    text: 'Die Funktionen ZONK, LaRS (Leitender Arzt Sichtung) und MEL beziehungsweise deren hausinterne Entsprechungen sind definiert, qualifiziert besetzt und einschließlich ihrer Vertretungen und Ablösungen jederzeit verfügbar.',
    field: 'Operative Führungsfähigkeit rund um die Uhr sicherstellen: Funktionen definieren, qualifiziert besetzen, Vertretungen und Ablösungen regeln.' },
  { g: 0, topic: 'Entscheidungsbefugnis', short: 'Entscheidungsbefugnis ohne Geschäftsführung', critical: true,
    title: 'Darf Ihre diensthabende Führung auch ohne erreichbare Geschäftsführung weitreichende Entscheidungen treffen?',
    text: 'Betten sperren, Personal alarmieren, Operationen absagen, Ausweichflächen öffnen: Wer entscheidet das nachts und am Wochenende, ist es schriftlich übertragen und allen Beteiligten bekannt?',
    field: 'Entscheidungsbefugnisse schriftlich übertragen: Wer darf in den ersten Stunden ohne Geschäftsführung was entscheiden?' },
  { g: 1, topic: 'Aufwuchs und Alarmierung', short: 'Aufwuchs und Alarmierung', critical: true,
    title: 'Funktioniert der Übergang von der OpKEL zur vollständigen KEL auch nachts und am Wochenende?',
    text: 'Auslösekriterien, Alarmierungswege und Führungsübergabe sind im KAEP verbindlich geregelt. Die Erreichbarkeit wurde zeitlich getestet: Sie wissen, wie lange es nachts dauert, bis der Stab arbeitsfähig ist.',
    field: 'Alarmierungs- und Aufwuchsorganisation erproben: Auslösekriterien, Erreichbarkeit nachts und am Wochenende messen, Führungsübergabe üben.' },
  { g: 1, topic: 'Rollenklarheit', short: 'Handlungskarten und Einarbeitung',
    title: 'Kennt jede Funktion in Ihrer KEL ihre ersten Handgriffe, auch wenn die Besetzung wechselt?',
    text: 'Zu jeder Funktion gibt es kurze Handlungsanweisungen oder Checklisten, die im Ereignis sofort griffbereit sind. Wer neu in eine Funktion kommt, wird in Minuten eingewiesen, nicht erst in der Lage.',
    field: 'Handlungsanweisungen je Funktion griffbereit machen und die Einweisung neuer Besetzungen üben.' },
  { g: 2, topic: 'Lagebild und Stabsarbeit', short: 'Gemeinsames Lagebild',
    title: 'Kann Ihre KEL jederzeit ein aktuelles, gemeinsames Lagebild herstellen?',
    text: 'Ressourcen, Behandlungskapazitäten, kritische Engpässe und Entscheidungen werden in einem gemeinsamen System erfasst und visualisiert, nicht in Köpfen, auf Zetteln oder in Einzeldateien. Ein moderierter Lagevortrag gleicht die Bilder aller Funktionen ab (gemeinsames mentales Modell).',
    field: 'Ein gemeinsames, digital geführtes Lagebild etablieren und über regelmäßige Lagevorträge ein gemeinsames mentales Modell im Stab herstellen.' },
  { g: 2, topic: 'Dokumentation und Übergabe', short: 'Dokumentation und Schichtübergabe',
    title: 'Werden Aufträge und Entscheidungen nachvollziehbar dokumentiert und lückenlos an die nächste Schicht übergeben?',
    text: 'Aufträge haben Verantwortliche und Fristen, der Bearbeitungsstand ist jederzeit sichtbar, und ein Lageprotokoll belegt, wer was wann mit welcher Begründung entschieden hat. Die Ablösung sieht beim Start, was offen ist.',
    field: 'Aufträge mit Verantwortlichen und Fristen nachverfolgen, ein Lageprotokoll führen und die Schichtübergabe standardisieren.' },
  { g: 3, topic: 'Ausfallsicherheit', short: 'Ausfallsicherheit', critical: true,
    title: 'Bleibt Ihre Krankenhausführung auch bei einem vollständigen IT- und Telefonieausfall führungsfähig?',
    text: 'Alternative Kommunikationswege, analoge Führungsmittel, redundante Alarmierungsmöglichkeiten und ein funktionsfähiger Ausweichstabsraum stehen zur Verfügung und wurden praktisch getestet.',
    field: 'Führungsfähigkeit bei IT- und Telefonieausfall herstellen und testen: analoge Rückfallebene, redundante Alarmierung, Ausweichstabsraum.' },
  { g: 3, topic: 'Übungen und Lernerfolg', short: 'Übungs- und Verbesserungsprozess',
    title: 'Hat Ihre KEL in den vergangenen zwölf Monaten unter realistischen Bedingungen geübt?',
    text: 'Die Übung wurde extern beobachtet, mit einem strukturierten After Action Review (AAR) ausgewertet und die identifizierten Verbesserungen wurden mit Verantwortlichkeiten, Fristen und Wirksamkeitskontrollen hinterlegt.',
    field: 'Einen verbindlichen Übungs- und Verbesserungsprozess etablieren: externe Beobachtung, AAR, Maßnahmen mit Fristen und Wirksamkeitskontrolle.' }
]
const N = questions.length, MAX = N * 3
const options = [
  { label: 'Ja, umgesetzt und praktisch erprobt', points: 3, tone: 'g' },
  { label: 'Ja, konzeptionell geregelt, aber nicht erprobt', points: 2, tone: 'y', paper: true },
  { label: 'Teilweise beziehungsweise in Umsetzung', points: 1, tone: 'o' },
  { label: 'Nein', points: 0, tone: 'r' },
  { label: 'Kann ich nicht beurteilen', points: 0, tone: 'n', unknown: true }
]
const bands = [
  { min: 24, title: 'Hoher Vorbereitungsstand', text: 'Nach Ihren Angaben ist Ihre Krankenhausführung gut aufgestellt. Entscheidend ist jetzt, dass das so bleibt: Übungen, Besetzung und Alarmierung müssen regelmäßig geprüft werden.' },
  { min: 18, title: 'Gute Grundlagen mit relevanten Lücken', text: 'Die Basis steht. Die Lücken zeigen sich typischerweise erst unter Last, also nachts, am Wochenende und bei Ausfällen.' },
  { min: 11, title: 'Deutlicher Entwicklungsbedarf', text: 'Nach Ihren Angaben weist Ihre Krankenhausführung relevante Vorbereitungslücken auf. Besonders in den ersten Minuten eines Ereignisses und beim Übergang in die vollständige Stabsorganisation ist Entwicklungsbedarf zu erwarten.' },
  { min: 0, title: 'Grundlegender Handlungsbedarf', text: 'Nach Ihren Angaben wäre Ihre Krankenhausführung im Ernstfall nur eingeschränkt handlungsfähig. Das lässt sich ändern, aber nicht kurzfristig durch Papier allein.' }
]

const answers = new Array(N).fill(null)
let index = 0
const sections = ['intro', 'quiz', 'result']
function show(id) {
  sections.forEach(s => el(s).hidden = s !== id)
  scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}

function renderQuestion() {
  const q = questions[index]
  el('qnum').textContent = String(index + 1).padStart(2, '0')
  el('qtopic').textContent = groups[q.g] + ' · ' + q.topic
  el('qmax').textContent = String(N).padStart(2, '0')
  el('qtitle').textContent = q.title
  el('qtext').textContent = q.text
  const bar = document.querySelector('.progress')
  bar.setAttribute('aria-valuemax', String(N)); bar.setAttribute('aria-valuenow', String(index + 1))
  bar.firstElementChild.style.width = (index / N * 100) + '%'
  const box = el('answers')
  box.replaceChildren()
  options.forEach((o, i) => {
    const label = document.createElement('label')
    label.className = 'answer ' + o.tone
    const input = document.createElement('input')
    input.type = 'radio'; input.name = 'q'; input.value = i
    input.checked = answers[index] === i
    input.onchange = () => {
      answers[index] = i
      setTimeout(() => (index < N - 1 ? (index++, renderQuestion(), el('qtitle').focus()) : finish()), 260)
    }
    const dot = document.createElement('i')
    const span = document.createElement('span'); span.textContent = o.label
    label.append(input, dot, span)
    box.append(label)
  })
  el('back').hidden = index === 0
}
el('qtitle').tabIndex = -1

function finish() {
  const points = answers.map(a => options[a].points)
  const total = points.reduce((a, b) => a + b, 0)
  const band = bands.find(b => total >= b.min)
  el('score').textContent = total
  el('max').textContent = MAX
  el('scorebar').style.width = (total / MAX * 100) + '%'
  el('verdict').textContent = band.title
  el('verdicttext').textContent = band.text

  const tested = points.filter(p => p === 3).length, paper = answers.filter(a => options[a].paper).length
  el('tested').textContent = `Davon praktisch erprobt: ${tested} von ${N}.` + (paper ? ` Bei ${paper} von ${N} Fragen steht die Wirksamkeit bisher nur auf Papier.` : '')
  el('profile').replaceChildren(...groups.map((name, g) => {
    const idx = questions.map((q, i) => q.g === g ? i : -1).filter(i => i >= 0)
    const got = idx.reduce((a, i) => a + points[i], 0), max = idx.length * 3
    const row = document.createElement('div'); row.className = 'prow'
    const label = document.createElement('span'); label.textContent = name
    const bar = document.createElement('div'); bar.className = 'pbar'
    const fill = document.createElement('i'); fill.style.width = (got / max * 100) + '%'; bar.append(fill)
    const val = document.createElement('b'); val.textContent = got + '/' + max
    row.append(label, bar, val)
    return row
  }))

  const crit = questions.map((q, i) => ({ q, i })).filter(({ q, i }) => q.critical && points[i] === 0)
  el('critical').hidden = crit.length === 0
  el('criticallist').replaceChildren(...crit.map(({ q, i }) => {
    const li = document.createElement('li')
    const b = document.createElement('b'); b.textContent = q.short + ': '
    li.append(b, options[answers[i]].unknown ? 'Stand nicht beurteilbar. Wer das nicht weiß, hat im Ernstfall keine Grundlage.' : 'Nicht gegeben.')
    return li
  }))

  const weakest = points.map((p, i) => ({ p, i })).filter(x => x.p < 3).sort((a, b) => a.p - b.p || a.i - b.i).slice(0, 3)
  el('fields').replaceChildren(...(weakest.length ? weakest : [{ i: -1 }]).map(({ i }) => {
    const li = document.createElement('li')
    li.textContent = i < 0 ? 'Keine Lücke in diesen Punkten. Prüfen Sie, ob Ihre Selbsteinschätzung einer externen Beobachtung standhält.' : questions[i].field
    return li
  }))

  const unknown = answers.filter(a => options[a].unknown).length
  el('unknown').hidden = unknown === 0
  el('unknown').textContent = unknown ? `Bei ${unknown} von ${N} Fragen konnten Sie den Stand nicht beurteilen. Auch das ist ein Befund: Es fehlt Transparenz über den Vorbereitungsstand.` : ''
  document.querySelectorAll('#why details[data-q]').forEach(d => {
    const weak = d.dataset.q.split(' ').some(n => points[Number(n) - 1] <= 1)
    d.open = weak
    d.classList.toggle('weak', weak)
  })
  show('result')
}

el('start').onclick = () => { index = 0; renderQuestion(); show('quiz') }
el('back').onclick = () => { if (index > 0) { index--; renderQuestion() } }
el('again').onclick = () => { answers.fill(null); index = 0; show('intro') }

/* Formular */
const form = el('leadform')
const out = form.querySelector('output')
const recipient = 'kontakt@notfallakademie.org'
let key
form.oninput = () => { key = undefined; out.textContent = '' }
function summary() {
  const points = answers.map(a => options[a].points)
  const crit = questions.map((q, i) => q.critical && points[i] === 0 ? q.short : null).filter(Boolean)
  return `${points.reduce((a, b) => a + b, 0)}/${MAX}; erprobt ${answers.filter(a => options[a].points === 3).length}/${N}; Antworten: ${points.map((p, i) => 'F' + (i + 1) + '=' + (options[answers[i]].unknown ? '?' : p)).join(' ')}` + (crit.length ? '; kritisch: ' + crit.join(', ') : '')
}
function report() {
  const points = answers.map(a => options[a].points), score = points.reduce((a, b) => a + b, 0)
  const band = bands.find(b => score >= b.min) || bands[bands.length - 1]
  const lines = [`Ergebnis: ${score} von ${MAX} Punkten, ${band.title}`,
    `Praktisch erprobt: ${answers.filter(a => options[a].points === 3).length} von ${N}. Nur auf Papier: ${answers.filter(a => options[a].paper).length}. Nicht beurteilbar: ${answers.filter(a => options[a].unknown).length}.`, '']
  const crit = questions.filter((q, i) => q.critical && points[i] === 0)
  lines.push('Kritische Einzelmängel: ' + (crit.length ? crit.map(q => q.short).join('; ') : 'keine'), '', 'Antworten im Einzelnen:')
  questions.forEach((q, i) => lines.push(`${i + 1}. ${q.short}${q.critical ? ' (kritisch)' : ''}: ${options[answers[i]].label} [${points[i]}/3]`))
  return lines.join('\n')
}
async function submit(topic) {
  if (!form.reportValidity()) return
  const values = Object.fromEntries(['person', 'role', 'clinic', 'email', 'website'].map(id => [id, el(id).value.trim()]))
  const controls = Array.from(form.elements).filter(c => c.tagName !== 'OUTPUT')
  controls.forEach(c => c.disabled = true)
  out.textContent = 'Anfrage wird gesendet …'
  try {
    key ||= crypto.randomUUID()
    const res = await fetch('/api/anfrage', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...values, topic, source: 'check', key, result: summary(), report: report() }), signal: AbortSignal.timeout(15000) })
    if (!res.ok || (await res.json()).ok !== true) throw Error()
    form.reset(); key = undefined
    out.textContent = topic === 'Krisenstab-Check'
      ? 'Vielen Dank! Ihre Anfrage ist angenommen. Wir senden Ihnen die Detailauswertung per E-Mail.'
      : 'Vielen Dank! Ihre Anfrage ist angenommen. Wir melden uns für einen Gesprächstermin per E-Mail.'
  } catch {
    out.textContent = 'Versand nicht bestätigt. Bitte versuchen Sie es erneut oder schreiben Sie an ' + recipient + ' und nennen Sie Ihr Ergebnis: ' + summary().split(';')[0] + '.'
  } finally { controls.forEach(c => c.disabled = false) }
}
form.onsubmit = e => { e.preventDefault(); submit(el('send').dataset.topic) }
el('talk').onclick = () => submit(el('talk').dataset.topic)

/* Navigation (Menü auf kleinen Bildschirmen nicht nötig: nur ein Link) */
