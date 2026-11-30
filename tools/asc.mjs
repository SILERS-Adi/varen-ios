// Wywołanie App Store Connect API kluczem z secrets/ (JWT ES256, 20 min). Użycie: node tools/asc.mjs GET /v1/apps
import { createSign, createPrivateKey } from 'node:crypto'
import { readFileSync } from 'node:fs'
const KEY_ID = '42HABRD4D3'
const ISSUER = '942e5a0d-677e-4512-ae30-5ed1da963376'
const key = createPrivateKey(readFileSync(new URL('../secrets/AuthKey_42HABRD4D3.p8', import.meta.url)))
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
const now = Math.floor(Date.now() / 1000)
const head = b64({ alg: 'ES256', kid: KEY_ID, typ: 'JWT' })
const body = b64({ iss: ISSUER, iat: now, exp: now + 600, aud: 'appstoreconnect-v1' })
const sig = createSign('SHA256').update(`${head}.${body}`).sign({ key, dsaEncoding: 'ieee-p1363' }).toString('base64url')
const jwt = `${head}.${body}.${sig}`
const [method = 'GET', path = '/v1/apps', data] = process.argv.slice(2)
const r = await fetch('https://api.appstoreconnect.apple.com' + path, { method, headers: { Authorization: `Bearer ${jwt}`, 'Content-Type': 'application/json' }, body: data })
console.log(r.status)
console.log((await r.text()).slice(0, 3000))
