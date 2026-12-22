// Gera os currículos em PDF (inglês e alemão) que o site oferece para download.
// Os textos de experiência, projetos e resumo vêm dos arquivos de tradução do site,
// então o PDF acompanha o que está publicado. Rodar com: npm run cv
// Precisa do Playwright com o Chromium instalado (npx playwright install chromium).
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { CONTACT, LABELS, EDUCATION, SKILLS, CERTIFICATES, OTHER_JOBS, PROJECTS } from './content.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const font = (file) => pathToFileURL(resolve(root, 'src/assets/fonts', file)).href;
const bare = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

function render(lang, t) {
  const L = LABELS[lang];
  const role = t['hero.role'];
  const projects = t['projects.list'];
  const job = (key, company, place) => `
    <article class="job">
      <header><h3>${esc(t[`exp.${key}.role`])}</h3><span class="when">${esc(t[`exp.${key}.period`])}</span></header>
      <p class="where">${esc(company)} · ${esc(place)}</p>
      <ul>${t[`exp.${key}.tasks`].map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    </article>`;

  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><title>Thuany Paula Kamers · ${esc(L.cv)}</title>
<style>
  @font-face { font-family: Inter; src: url("${font('inter.woff2')}") format("woff2"); font-weight: 100 900; }
  @font-face { font-family: Grotesk; src: url("${font('space-grotesk.woff2')}") format("woff2"); font-weight: 300 700; }
  @page { size: A4; margin: 14mm 15mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Inter, sans-serif; font-size: 9.6pt; line-height: 1.45; color: #1e293b; }
  a { color: inherit; text-decoration: none; }
  h1 { font-family: Grotesk, Inter, sans-serif; font-size: 24pt; letter-spacing: -0.02em; line-height: 1.1; color: #0f172a; }
  .role { margin-top: 2px; font-size: 11.5pt; font-weight: 600; color: #0e7490; }
  .contact { margin-top: 8px; display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 8.8pt; color: #475569; }
  .contact a { color: #0e7490; }
  section { margin-top: 14px; }
  h2 { font-family: Grotesk, Inter, sans-serif; font-size: 10.5pt; text-transform: uppercase; letter-spacing: 0.08em; color: #0e7490;
       border-bottom: 1px solid #cbd5e1; padding-bottom: 3px; margin-bottom: 8px; break-after: avoid; }
  .job, .edu, .proj { break-inside: avoid; margin-bottom: 9px; }
  .job header, .edu header { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; }
  h3 { font-size: 10.2pt; font-weight: 700; color: #0f172a; }
  .when { font-size: 8.8pt; color: #64748b; white-space: nowrap; }
  .where { font-size: 9pt; color: #475569; margin-bottom: 3px; }
  ul { padding-left: 14px; }
  li { margin-bottom: 2px; }
  .skills { display: grid; grid-template-columns: 150px 1fr; gap: 3px 12px; }
  .skills dt { font-weight: 600; color: #0f172a; }
  .proj h3 { display: inline; }
  .proj a { font-size: 8.6pt; color: #0e7490; margin-left: 6px; }
  .proj p { margin-top: 1px; }
  .two { display: grid; grid-template-columns: 1fr 1fr; gap: 0 22px; }
  .other li { margin-bottom: 3px; }
  .other .when { margin-left: 4px; }
  .langs { display: flex; flex-wrap: wrap; gap: 4px 18px; }
  .langs b { color: #0f172a; }
  .muted { color: #64748b; font-size: 8.6pt; }
</style></head>
<body>
  <header>
    <h1>Thuany Paula Kamers</h1>
    <p class="role">${esc(role)}</p>
    <p class="contact">
      <span>${esc(L.location)}</span>
      <a href="mailto:${CONTACT.email}">${CONTACT.email}</a>
      <a href="${CONTACT.portfolio}">${bare(CONTACT.portfolio)}</a>
      <a href="${CONTACT.linkedin}">${bare(CONTACT.linkedin)}</a>
      <a href="${CONTACT.github}">${bare(CONTACT.github)}</a>
    </p>
  </header>

  <section><h2>${esc(L.profile)}</h2><p>${esc(t['recruiter.pitch'])}</p></section>

  <section><h2>${esc(L.itExperience)}</h2>
    ${job('sp', 'SistemaPET', L.florianopolis)}
    ${job('nsc', 'NSC Comunicação', L.florianopolis)}
  </section>

  <section><h2>${esc(L.education)}</h2>
    <article class="edu">
      <header><h3>${esc(EDUCATION[lang].degree)}</h3><span class="when">${esc(EDUCATION[lang].period)}</span></header>
      <p class="where">${esc(EDUCATION[lang].school)}</p>
      <p>${esc(EDUCATION[lang].note)}</p>
    </article>
  </section>

  <section><h2>${esc(L.skills)}</h2>
    <dl class="skills">${SKILLS[lang].map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
  </section>

  <section><h2>${esc(L.projects)}</h2>
    ${PROJECTS.map((i) => projects[i]).map((p) => `
      <article class="proj"><h3>${esc(p.title)}</h3><a href="${esc(p.link)}">${esc(L.view)}</a>
        <p>${esc(p.description.split(/(?<=\D)\. /).slice(0, 2).join('. ').replace(/\.?$/, '.'))}</p></article>`).join('')}
  </section>

  <section><h2>${esc(L.award)}</h2>
    <p><b>${esc(t['achievements.sw.badge'])} · Startup Weekend Cyber Security</b> <span class="muted">(Techstars, ${esc(t['achievements.sw.date'])})</span><br>${esc(t['achievements.sw.description'])}</p>
  </section>

  <div class="two">
    <section><h2>${esc(L.certificates)}</h2>
      <ul>${CERTIFICATES.map(([n, i, d]) => `<li>${esc(n)} <span class="muted">· ${esc(i)}, ${d}</span></li>`).join('')}</ul>
    </section>
    <section><h2>${esc(L.languages)}</h2>
      <p class="langs">${t['recruiter.languages'].map((l) => `<span><b>${esc(l.name)}</b> ${esc(l.level)}</span>`).join('')}</p>
      <h2 style="margin-top:14px">${esc(L.otherExperience)}</h2>
      <ul class="other">${OTHER_JOBS[lang].map(([r, c, d]) => `<li><b>${esc(r)}</b>, ${esc(c)} <span class="when">${esc(d)}</span></li>`).join('')}</ul>
    </section>
  </div>

  <p class="muted" style="margin-top:14px">${esc(L.onRequest)}</p>
</body></html>`;
}

const outDir = resolve(root, 'public/cv');
mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
for (const lang of ['en', 'de']) {
  const { default: t } = await import(pathToFileURL(resolve(root, `src/locales/${lang}.ts`)).href);
  const html = render(lang, t);
  const tmp = resolve(outDir, `.cv-${lang}.html`);
  writeFileSync(tmp, html);
  const page = await browser.newPage();
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' });
  const file = resolve(outDir, `Thuany-Kamers-CV-${lang.toUpperCase()}.pdf`);
  await page.pdf({ path: file, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
  await page.close();
  (await import('node:fs')).rmSync(tmp);
  console.log('ok', file);
}
await browser.close();
