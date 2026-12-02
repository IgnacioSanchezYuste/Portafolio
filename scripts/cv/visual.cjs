// Visual CV (photo, dark sidebar, dev style). Content comes from data.cjs.
// Usage: node scripts/cv/visual.cjs  → writes cv-es.html / cv-en.html next to this file,
// then print them to PDF with headless Chrome (see README in this folder).
const fs = require('fs');
const path = require('path');
const { data, contact } = require('./data.cjs');

const photo = `data:image/jpeg;base64,${fs.readFileSync(path.join(__dirname, 'foto.jpg')).toString('base64')}`;
// Bullets shown per job in the visual CV (stats strip already covers the La Velada numbers).
const MAX_BULLETS = [2, 3, 2, 0];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const ui = {
  es: {
    status: 'Disponible · Remoto / Madrid / UE',
    summary: 'Desarrollador Full-Stack con experiencia en .NET (C#), React, Next.js, TypeScript, React Native y Kotlin. Co-fundador de Hyperfocus y desarrollador en M2M Aplicaciones, donde trabajo sobre un ERP en .NET y bases de datos SQL. Entrego proyectos completos: código, tests, CI/CD y documentación.',
    contact: 'Contacto',
    stack: 'Habilidades',
    languages: 'Idiomas',
    awards: 'Logros',
    stats: [
      ['30.000+', 'candidatos superados en la selección de La Velada VI'],
      ['1M+', 'visitas en un mes a la web de La Velada VI'],
      ['228', 'tests automatizados en DeskPanel y CarDash'],
    ],
    langs: [['Español', 'Nativo', 100], ['Inglés', 'B2 · Trinity ISE', 72]],
    awardsList: [
      ['Concurso de Automatización UCLM 2023', 'Ganador provincial · 2.º de Castilla-La Mancha'],
      ['Java y XML', 'OpenWebinars · 2025'],
    ],
  },
  en: {
    status: 'Available · Remote / Madrid / EU',
    summary: 'Full-Stack developer experienced in .NET (C#), React, Next.js, TypeScript, React Native and Kotlin. Co-founder of Hyperfocus (custom software, AI agents and automation) and developer at M2M Aplicaciones, where I work on a .NET ERP and SQL databases. I ship complete projects: code, tests, CI/CD and documentation.',
    contact: 'Contact',
    stack: 'Skills',
    languages: 'Languages',
    awards: 'Achievements',
    stats: [
      ['30,000+', 'candidates outperformed for La Velada VI'],
      ['1M+', 'visits in one month to the La Velada VI site'],
      ['228', 'automated tests across DeskPanel and CarDash'],
    ],
    langs: [['Spanish', 'Native', 100], ['English', 'B2 · Trinity ISE', 72]],
    awardsList: [
      ['UCLM Automation Contest 2023', 'Provincial winner · 2nd in Castilla-La Mancha'],
      ['Java and XML', 'OpenWebinars · 2025'],
    ],
  },
};

const render = (d) => {
  const u = ui[d.lang];
  const chips = (list, cls = '') => list.map((s) => `<span class="chip ${cls}">${esc(s.trim())}</span>`).join('');
  return `<!doctype html>
<html lang="${d.lang}">
<head>
<meta charset="utf-8" />
<title>Ignacio Sánchez Yuste — ${esc(d.title)}</title>
<meta name="author" content="Ignacio Sánchez Yuste" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&display=block" />
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  :root { --accent: #ff6a3d; --ink: #16171b; --muted: #5d6068; --line: #e6e7ea; --side: #111216; }
  html, body { width: 210mm; height: 297mm; }
  body { font-family: Geist, 'Segoe UI', Arial, sans-serif; font-size: 8.5pt; line-height: 1.38; color: var(--ink); background: #fff; }
  a { color: inherit; text-decoration: none; }
  .mono { font-family: 'Geist Mono', Consolas, monospace; }
  .page { display: grid; grid-template-columns: 1fr 66mm; height: 297mm; overflow: hidden; }

  /* ---------- main ---------- */
  main { padding: 11mm 8mm 8mm 11mm; }
  h1 { margin-top: 0; font-size: 27pt; font-weight: 700; letter-spacing: -0.9pt; line-height: 1; }
  .role { margin-top: 5pt; font-size: 12.5pt; font-weight: 500; letter-spacing: -0.2pt; }
  .status { margin-top: 3pt; font-size: 8.6pt; color: var(--muted); }
  .summary { margin-top: 8pt; color: #33353b; font-size: 8.7pt; }

  .stats { margin-top: 8pt; display: grid; grid-template-columns: repeat(3, 1fr); border: 0.6pt solid var(--line); border-radius: 6pt; overflow: hidden; }
  .stat { padding: 6pt 8pt; }
  .stat + .stat { border-left: 0.6pt solid var(--line); }
  .stat b { display: block; font-size: 15pt; font-weight: 700; letter-spacing: -0.5pt; color: var(--accent); line-height: 1.1; }
  .stat span { display: block; margin-top: 1.5pt; font-size: 7.2pt; line-height: 1.3; color: var(--muted); }

  h2 { margin: 9pt 0 5pt; display: flex; align-items: center; gap: 6pt; font-size: 8.6pt; font-weight: 600; text-transform: uppercase; letter-spacing: 1.2pt; }
  h2 .n { color: var(--accent); }
  h2::after { content: ""; flex: 1; height: 0.6pt; background: var(--line); }

  .tl { position: relative; padding-left: 12pt; }
  .tl::before { content: ""; position: absolute; left: 2.6pt; top: 4pt; bottom: 4pt; width: 0.8pt; background: var(--line); }
  .job { position: relative; margin-bottom: 5.5pt; }
  .job::before { content: ""; position: absolute; left: -12pt; top: 3pt; width: 6pt; height: 6pt; border-radius: 50%; background: #fff; border: 1.3pt solid var(--accent); box-sizing: border-box; }
  .job.now::before { background: var(--accent); }
  .jhead { display: flex; justify-content: space-between; align-items: baseline; gap: 8pt; }
  .jt { font-weight: 600; font-size: 9.3pt; letter-spacing: -0.1pt; }
  .jd { font-family: 'Geist Mono', monospace; font-size: 7.3pt; color: var(--muted); white-space: nowrap; }
  .jo { font-size: 8.4pt; color: var(--accent); font-weight: 500; }
  .jo span { color: var(--muted); font-weight: 400; }
  .job ul { margin-top: 2pt; list-style: none; }
  .job li { position: relative; padding-left: 9pt; margin-top: 1pt; color: #33353b; }
  .job li::before { content: "›"; position: absolute; left: 0; color: var(--accent); font-weight: 700; }

  .projects { display: grid; grid-template-columns: 1fr 1fr; gap: 6pt; }
  .card { border: 0.6pt solid var(--line); border-radius: 6pt; padding: 5.5pt 7pt; background: #fbfbfc; }
  .card h3 { display: flex; justify-content: space-between; align-items: baseline; font-size: 9.8pt; font-weight: 600; letter-spacing: -0.2pt; }
  .card h3 a { font-family: 'Geist Mono', monospace; font-size: 6.6pt; font-weight: 400; color: var(--muted); }
  .card p { margin-top: 2pt; font-size: 7.6pt; line-height: 1.38; color: #3b3d44; }
  .tags { margin-top: 4pt; display: flex; flex-wrap: wrap; gap: 2.5pt; }
  .chip { font-family: 'Geist Mono', monospace; font-size: 6.6pt; padding: 1pt 4.5pt; border-radius: 3pt; background: #fff1ec; color: #c2410c; white-space: nowrap; }

  .edu { display: flex; justify-content: space-between; align-items: baseline; gap: 8pt; }
  .edu b { font-weight: 600; font-size: 8.8pt; }
  .edu div span { display: block; color: var(--muted); font-size: 8.2pt; }

  /* ---------- sidebar ---------- */
  aside { background: var(--side); color: #d7d8dc; padding: 12mm 7.5mm 9mm; position: relative; overflow: hidden; }
  aside::before { display: none; content: ""; position: absolute; width: 70mm; height: 70mm; right: -30mm; top: -26mm; border-radius: 50%; background: radial-gradient(circle, rgba(255,106,61,.38), transparent 68%); }
  aside::after { display: none; content: ""; position: absolute; width: 60mm; height: 60mm; left: -30mm; bottom: -22mm; border-radius: 50%; background: radial-gradient(circle, rgba(91,92,240,.32), transparent 68%); }
  aside > * { position: relative; z-index: 1; }
  .photo { width: 100%; aspect-ratio: 1; border-radius: 6pt; overflow: hidden; }
  .photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
  aside h4 { margin: 11pt 0 5pt; padding-bottom: 2.5pt; border-bottom: 0.6pt solid rgba(255,255,255,.14); font-size: 8pt; font-weight: 600; text-transform: uppercase; letter-spacing: 1pt; color: #fff; }
  aside h4 b { color: var(--accent); font-weight: 500; }
  .ci { margin-bottom: 4.5pt; }
  .ci .lbl { display: block; font-family: 'Geist Mono', monospace; font-size: 6.4pt; text-transform: uppercase; letter-spacing: 0.8pt; color: #6f717b; }
  .ci a, .ci p { font-size: 8.1pt; color: #f1f1f3; word-break: break-all; }
  .sk { margin-bottom: 5pt; }
  .sk .lbl { display: block; font-family: 'Geist Mono', monospace; font-size: 6.4pt; text-transform: uppercase; letter-spacing: 0.8pt; color: #6f717b; margin-bottom: 2.5pt; }
  .sk .chip { display: inline-block; margin: 0 2pt 2.5pt 0; background: rgba(255,255,255,.07); color: #e9e9ec; border: 0.5pt solid rgba(255,255,255,.1); }
  .lang { margin-bottom: 5pt; }
  .lang div { display: flex; justify-content: space-between; font-size: 8.1pt; color: #f1f1f3; }
  .lang div em { font-style: normal; font-family: 'Geist Mono', monospace; font-size: 6.8pt; color: #8b8d96; }
  .aw { margin-bottom: 5pt; font-size: 8.1pt; color: #f1f1f3; line-height: 1.32; }
  .aw span { display: block; font-size: 7.3pt; color: #8b8d96; }
</style>
</head>
<body>
<div class="page">
<main>
  <h1>Ignacio Sánchez Yuste</h1>
  <p class="role">${esc(d.title)}</p>
  <p class="status">${esc(u.status)}</p>
  <p class="summary">${esc(u.summary)}</p>

  <div class="stats">${u.stats.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${esc(l)}</span></div>`).join('')}</div>

  <h2>${d.h.experience}</h2>
  <div class="tl">
    ${d.experience
      .map(
        (j, i) => `<div class="job${/Actualidad|Present/.test(j.dates) ? ' now' : ''}">
      <div class="jhead"><p class="jt">${esc(j.role)}</p><p class="jd">${esc(j.dates)}</p></div>
      <p class="jo">${esc(j.org)}${j.meta ? ` <span>· ${esc(j.meta)}</span>` : ''}</p>
      ${MAX_BULLETS[i] ? `<ul>${j.bullets.slice(0, MAX_BULLETS[i]).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
    </div>`
      )
      .join('\n    ')}
  </div>

  <h2>${d.h.projects}</h2>
  <div class="projects">
    ${d.projects
      .map(
        (p) => `<div class="card">
      <h3>${esc(p.name)} <a href="https://${p.url}">${esc(p.url.replace('github.com/IgnacioSanchezYuste/', 'gh/').replace('ignaciosanchezyuste.es/', 'demo/'))}</a></h3>
      <p>${esc(p.text)}</p>
      <div class="tags">${chips(p.stack.split(','))}</div>
    </div>`
      )
      .join('\n    ')}
  </div>

  <h2>${d.h.education}</h2>
  ${d.education.map((e) => `<div class="edu"><div><b>${esc(e.title)}</b><span>${esc(e.org)}</span></div><p class="jd">${esc(e.dates)}</p></div>`).join('')}
</main>

<aside>
  <div class="photo"><img src="${photo}" alt="Ignacio Sánchez Yuste" /></div>

  <h4>${u.contact}</h4>
  <div class="ci"><span class="lbl">email</span><a href="mailto:${contact.email}">${contact.email}</a></div>
  <div class="ci"><span class="lbl">${d.lang === 'es' ? 'teléfono' : 'phone'}</span><p>${contact.phone}</p></div>
  <div class="ci"><span class="lbl">web</span><a href="https://${contact.web}">${contact.web}</a></div>
  <div class="ci"><span class="lbl">github</span><a href="https://${contact.github}">${contact.github}</a></div>
  <div class="ci"><span class="lbl">linkedin</span><a href="${contact.linkedinHref}">in/ignacio-sánchez-yuste</a></div>
  <div class="ci"><span class="lbl">${d.lang === 'es' ? 'ubicación' : 'location'}</span><p>${d.lang === 'es' ? 'Toledo, España' : 'Toledo, Spain'}</p></div>

  <h4>${u.stack}</h4>
  ${d.skills.map(([k, v]) => `<div class="sk"><span class="lbl">${esc(k)}</span>${chips(v.split(','))}</div>`).join('\n  ')}

  <h4>${u.languages}</h4>
  ${u.langs.map(([n, l, pct]) => `<div class="lang"><div>${n}<em>${esc(l)}</em></div></div>`).join('')}

  <h4>${u.awards}</h4>
  ${u.awardsList.map(([t, s]) => `<p class="aw">${esc(t)}<span>${esc(s)}</span></p>`).join('')}
</aside>
</div>
</body>
</html>`;
};

for (const d of Object.values(data)) fs.writeFileSync(path.join(__dirname, `cv-${d.lang}.html`), render(d));
console.log('ok');
