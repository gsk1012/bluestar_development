// Maakt de juridische PDF's in /public opnieuw aan uit src/data/legalPages.js,
// zodat de PDF en de webpagina altijd dezelfde tekst hebben.
// Gebruik: node scripts/legal-pdfs.mjs
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { getLegalPages } from '../src/data/legalPages.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const fontDir = path.join(root, 'node_modules/@fontsource-variable/schibsted-grotesk/files')
const font = (f) => fs.readFileSync(path.join(fontDir, f)).toString('base64')
const latin = font('schibsted-grotesk-latin-wght-normal.woff2')
const latinExt = font('schibsted-grotesk-latin-ext-wght-normal.woff2')
const logo = fs.readFileSync(path.join(root, 'public/logo-mark-tight.webp')).toString('base64')

const KVK = '42253151'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const inline = (s) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[(.+?)\]\((.+?)\)/g, (_, text, href) => {
      const url = href.startsWith('/') ? `https://bluestardevelopment.nl${href}` : href
      return `<a href="${url}">${text}</a>`
    })

// Zelfde opmaakregels als components/Prose: lege regel = nieuwe alinea,
// "- " = lijst, "1. " = genummerde lijst.
function blocks(body) {
  return body
    .split(/\n\n+/)
    .map((chunk) => {
      const lines = chunk.split('\n')
      if (lines.every((l) => l.startsWith('- ')))
        return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`
      const num = chunk.match(/^(\d+)\.\s+([\s\S]*)$/)
      if (num) return `<p class="num"><span>${num[1]}.</span><span>${inline(num[2])}</span></p>`
      return `<p>${inline(chunk).replace(/\n/g, '<br>')}</p>`
    })
    .join('')
}

function html(page) {
  const sections = page.sections
    .map(
      (s, i) => `<section>
        <h2>${page.articles ? `<span class="art">Artikel ${i + 1}</span>` : ''}${esc(s.heading)}</h2>
        ${blocks(s.body)}
      </section>`
    )
    .join('')
  return `<!doctype html><html lang="nl"><head><meta charset="utf-8"><title>${esc(page.title)} | Bluestar Development</title><style>
    @font-face { font-family: B; src: url(data:font/woff2;base64,${latin}) format('woff2'); font-weight: 400 900; unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
    @font-face { font-family: B; src: url(data:font/woff2;base64,${latinExt}) format('woff2'); font-weight: 400 900; unicode-range: U+0100-024F, U+1E00-1EFF, U+20A0-20AB, U+20AD-20CF, U+2C60-2C7F, U+A720-A7FF; }
    @page { size: A4; margin: 22mm 20mm 24mm; }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body { font-family: B, sans-serif; color: #363636; font-size: 10.5pt; line-height: 1.6; }
    .head { padding-bottom: 9mm; margin-bottom: 9mm; border-bottom: 1px solid #e1ddda; }
    .brand { display: flex; align-items: center; gap: 8px; color: #061a4a; }
    .brand img { height: 22px; }
    .brand span { display: flex; flex-direction: column; font-weight: 700; font-size: 10.5pt; letter-spacing: .04em; line-height: 1; }
    .brand small { font-size: 5.5pt; letter-spacing: .22em; margin-top: 3px; }
    h1 { margin-top: 16mm; font-weight: 400; font-size: 28pt; line-height: 1.1; letter-spacing: -.02em; color: #2b2b2b; }
    .meta { margin-top: 3mm; color: #5b5b5b; font-size: 9.5pt; }
    .intro { font-size: 11.5pt; color: #363636; margin-bottom: 9mm; }
    section { margin-bottom: 7mm; }
    h2 { font-size: 13pt; font-weight: 600; color: #2b2b2b; line-height: 1.3; margin-bottom: 2.5mm; break-after: avoid; }
    .art { display: block; font-size: 8pt; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: #a8421d; margin-bottom: 1mm; }
    p { margin-bottom: 2.5mm; orphans: 3; widows: 3; }
    p.num { display: grid; grid-template-columns: 7mm 1fr; }
    p.num span:first-child { color: #4038f5; font-weight: 600; }
    ul { list-style: none; margin: 0 0 3mm; }
    li { position: relative; padding-left: 6mm; margin-bottom: 1.2mm; }
    li::before { content: ''; position: absolute; left: 1mm; top: .62em; width: 5px; height: 5px; border-radius: 50%; background: #4038f5; }
    strong { font-weight: 600; color: #2b2b2b; }
    a { color: #3229d6; text-decoration: underline; text-underline-offset: 2px; }
    .contact { margin-top: 10mm; padding: 6mm 7mm; background: #eeede7; border-radius: 6px; font-size: 9.5pt; break-inside: avoid; }
    .contact b { color: #2b2b2b; font-weight: 600; }
  </style></head><body>
    <header class="head">
      <div class="brand"><img src="data:image/webp;base64,${logo}" alt=""><span>BLUESTAR<small>DEVELOPMENT</small></span></div>
      <h1>${esc(page.title)}</h1>
      <p class="meta">Bluestar Development · ${esc(page.updated)}</p>
    </header>
    ${page.intro ? `<p class="intro">${inline(page.intro)}</p>` : ''}
    ${sections}
    <div class="contact">
      <b>Bluestar Development</b> · KvK ${KVK}<br>
      <a href="mailto:info@bluestardevelopment.nl">info@bluestardevelopment.nl</a> · +31 6 86 47 72 49 · <a href="https://bluestardevelopment.nl">bluestardevelopment.nl</a>
    </div>
  </body></html>`
}

const footer = `<div style="width:100%;padding:0 20mm;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:7.5pt;color:#5b5b5b;display:flex;justify-content:space-between;">
  <span>Bluestar Development · KvK ${KVK} · bluestardevelopment.nl</span>
  <span><span class="pageNumber"></span> / <span class="totalPages"></span></span>
</div>`

const browser = await chromium.launch()
const tab = await browser.newPage()
for (const page of getLegalPages()) {
  await tab.setContent(html(page), { waitUntil: 'load' })
  await tab.evaluate(() => document.fonts.ready)
  const out = path.join(root, 'public', page.pdf)
  await tab.pdf({
    path: out,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: footer,
  })
  console.log('✓', page.pdf)
}
await browser.close()
