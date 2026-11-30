// Jednorazowo: certyfikat DISTRIBUTION z secrets/dist.csr + profil IOS_APP_STORE dla pl.varen.app.
// Zapisuje secrets/dist.cer i secrets/VAREN_AppStore.mobileprovision (nic nie wypisuje z kluczy).
import { createSign, createPrivateKey } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
const KEY_ID = '42HABRD4D3', ISSUER = '942e5a0d-677e-4512-ae30-5ed1da963376', BUNDLE = 'D8HXPZS99F'
const S = new URL('../secrets/', import.meta.url)
const key = createPrivateKey(readFileSync(new URL('AuthKey_42HABRD4D3.p8', S)))
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
function jwt() {
  const now = Math.floor(Date.now() / 1000)
  const h = b64({ alg: 'ES256', kid: KEY_ID, typ: 'JWT' }), p = b64({ iss: ISSUER, iat: now, exp: now + 600, aud: 'appstoreconnect-v1' })
  return `${h}.${p}.${createSign('SHA256').update(`${h}.${p}`).sign({ key, dsaEncoding: 'ieee-p1363' }).toString('base64url')}`
}
async function api(method, path, body) {
  const r = await fetch('https://api.appstoreconnect.apple.com' + path, { method, headers: { Authorization: `Bearer ${jwt()}`, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined })
  const j = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(`${method} ${path} → ${r.status} ${JSON.stringify(j.errors?.[0] ?? j).slice(0, 300)}`)
  return j
}
const csr = readFileSync(new URL('dist.csr', S), 'utf8')
const cert = await api('POST', '/v1/certificates', { data: { type: 'certificates', attributes: { certificateType: 'DISTRIBUTION', csrContent: csr } } })
writeFileSync(new URL('dist.cer', S), Buffer.from(cert.data.attributes.certificateContent, 'base64'))
console.log('certyfikat', cert.data.id, cert.data.attributes.expirationDate)
const prof = await api('POST', '/v1/profiles', { data: { type: 'profiles', attributes: { name: 'VAREN App Store CI', profileType: 'IOS_APP_STORE' },
  relationships: { bundleId: { data: { type: 'bundleIds', id: BUNDLE } }, certificates: { data: [{ type: 'certificates', id: cert.data.id }] } } } })
writeFileSync(new URL('VAREN_AppStore.mobileprovision', S), Buffer.from(prof.data.attributes.profileContent, 'base64'))
console.log('profil', prof.data.id, prof.data.attributes.uuid, prof.data.attributes.name)
