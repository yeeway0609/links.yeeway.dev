import type { APIRoute } from 'astro'
import { profile } from '../lib/profile'

const escape = (value: string) => value.replace(/[\\,;]/g, (c) => `\\${c}`).replace(/\n/g, '\\n')

export const GET: APIRoute = () => {
  const c = profile.contact
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escape(c.lastName)};${escape(c.firstName)};;;`,
    `FN:${escape(profile.name)}`,
    c.nickname && `NICKNAME:${escape(c.nickname)}`,
    c.organization && `ORG:${escape(c.organization)}`,
    c.role && `TITLE:${escape(c.role)}`,
    c.email && `EMAIL;TYPE=INTERNET:${c.email}`,
    c.url && `URL:${c.url}`,
    ...profile.links
      .filter((l) => l.url.startsWith('http') && l.url !== c.url)
      .map((l) => `X-SOCIALPROFILE;TYPE=${escape(l.label.toLowerCase())}:${l.url}`),
    'END:VCARD',
  ].filter(Boolean)

  return new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8' },
  })
}
