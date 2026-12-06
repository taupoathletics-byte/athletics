#!/usr/bin/env node
// Send a real access-code email to named members, for delivery/link testing.
//
//   node --env-file=.env scripts/send_access_code_test.mjs "Leah White" "Ashleigh Carlson"
//   node --env-file=.env scripts/send_access_code_test.mjs "Leah White" "Ashleigh Carlson" --apply
//
// Dry run by default. Needs RESEND_API_KEY and EMAIL_FROM for --apply.
import { loadTemplate, renderTemplate } from '../api/_familyemails.mjs'
import { queryAll, MEMBERS_DB, plain, mask, resend } from '../api/_mail.mjs'

const args = process.argv.slice(2)
const apply = args.includes('--apply')
const names = args.filter((a) => !a.startsWith('--'))
if (!names.length) {
  console.error('Usage: node --env-file=.env scripts/send_access_code_test.mjs "Name" ["Name"] [--apply]')
  process.exit(1)
}
if (apply && (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM)) {
  console.error('Add RESEND_API_KEY and EMAIL_FROM to .env before using --apply.')
  process.exit(1)
}

const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim()
const siteUrl = process.env.SITE_URL || 'https://www.taupoathletics.org.nz'
const replyTo = process.env.EMAIL_REPLY_TO || 'secretary@taupoathletics.org.nz'
const from = process.env.EMAIL_FROM || ''

const rows = await queryAll(MEMBERS_DB)
const template = await loadTemplate()
let failed = 0

for (const name of names) {
  const matches = rows.filter((r) => norm(plain(r.properties.Name?.title)) === norm(name))
  if (matches.length !== 1) {
    console.error(`✗ ${name}: ${matches.length ? 'more than one match' : 'not found'} in Notion`)
    failed++
    continue
  }
  const p = matches[0].properties
  const email = plain(p.Email?.rich_text).toLowerCase()
  const code = plain(p['Access code']?.rich_text).toUpperCase()
  const first = plain(p['First Name']?.rich_text) || plain(p.Name?.title).split(/\s+/)[0]
  if (!email || !code) {
    console.error(`✗ ${name}: ${!email ? 'no email' : 'no access code'} in Notion`)
    failed++
    continue
  }

  const mail = renderTemplate(template, { children: [first], code }, siteUrl, replyTo)
  if (!apply) {
    console.log(`Would send to ${name} <${mask(email)}>`)
    console.log(`  subject: ${mail.subject}`)
    console.log(`  code:    ${code.replace(/./g, '•')}`)
    continue
  }
  try {
    const r = await resend('/emails', {
      from,
      to: [email],
      reply_to: replyTo,
      ...mail,
    })
    console.log(`✓ ${name} <${mask(email)}> — ${r.id || 'sent'}`)
  } catch (e) {
    console.error(`✗ ${name}: ${e.message}`)
    failed++
  }
}

console.log(apply ? `\nDone${failed ? ` with ${failed} failure(s)` : ''}.` : '\nDry run only. Add --apply to send.')
if (failed) process.exit(1)
