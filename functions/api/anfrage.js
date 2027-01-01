// Cloudflare Pages Function: POST /api/anfrage
// Versand über die Brevo-API (https://developers.brevo.com/reference/sendtransacemail).
// Umgebungsvariablen (als Secrets): BREVO_API_KEY (API-Schlüssel, nicht der SMTP-Schlüssel), MAIL_FROM (in Brevo freigegebene Absenderadresse)
const topics = ['Produktdemo', 'Pilotpartnerschaft', 'Betrieb und Datenschutz', 'Krisenstab-Check', 'Expertengespräch']
const tags = ['demo', 'pilot', 'betrieb', 'check', 'gespraech']
const sources = ['header', 'hero', 'pilot', 'direct', 'check']
const to = 'kontakt@notfallakademie.org'

export async function onRequestPost({ request, env }) {
  const reply = status => Response.json({ ok: status === 200 }, { status, headers: { 'Cache-Control': 'no-store' } })
  if (request.headers.get('Origin') !== new URL(request.url).origin ||
      !request.headers.get('Content-Type')?.startsWith('application/json')) return reply(403)
  if (Number(request.headers.get('Content-Length')) > 8192) return reply(413)
  const data = await request.json().catch(() => null)
  if (!data || data.website || !topics.includes(data.topic)) return reply(400)
  const { person, clinic, email, topic, key } = data
  const role = typeof data.role === 'string' ? data.role : '', result = typeof data.result === 'string' ? data.result : ''
  const report = typeof data.report === 'string' ? data.report : ''
  if (report.length > 3000 || /[\u0000-\u0009\u000b-\u001f]/.test(report)) return reply(400)
  if (role.length > 120 || result.length > 400 || /[\r\n]/.test(role + result)) return reply(400)
  if (![person, clinic, email].every((v, i) => typeof v === 'string' && v.trim() && v.length <= [90, 120, 150][i] && !/[\r\n]/.test(v)) ||
      !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
      typeof key !== 'string' || !/^[a-f0-9-]{36}$/.test(key)) return reply(400)
  if (!env.BREVO_API_KEY || !env.MAIL_FROM) {
    console.log(JSON.stringify({ event: 'config_missing', BREVO_API_KEY: !!env.BREVO_API_KEY, MAIL_FROM: !!env.MAIL_FROM }))
    return reply(503)
  }
  const source = sources.includes(data.source) ? data.source : 'direct'
  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST', signal: AbortSignal.timeout(9000),
      headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        sender: { email: env.MAIL_FROM, name: 'KRISENSTAB Website' }, to: [{ email: to }], replyTo: { email, name: person },
        subject: 'KRISENSTAB – ' + topic + (result ? ' (' + result.split(';')[0] + ')' : ''),
        textContent: [topic, person, clinic, role, email].filter(Boolean).join('\n') + (report ? '\n\n' + report : result ? '\n\n' + result : ''),
        tags: [source, tags[topics.indexOf(topic)]]
      })
    })
    const answer = await response.json().catch(() => ({}))
    if (!response.ok || !answer.messageId) {
      console.log(JSON.stringify({ event: 'brevo_rejected', status: response.status, code: answer.code, message: String(answer.message || '').slice(0, 200) }))
      return reply(502)
    }
    console.log(JSON.stringify({ event: 'lead_accepted', source, topic }))
    return reply(200)
  } catch (error) {
    console.log(JSON.stringify({ event: 'brevo_unreachable', error: String(error?.name || error).slice(0, 80) }))
    return reply(502)
  }
}
