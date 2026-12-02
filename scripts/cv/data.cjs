// CV content (ES + EN) and a plain ATS-only layout. The visual CV is built by visual.cjs from this same data.
const fs = require('fs');
const path = require('path');

const contact = {
  email: 'ignaciosanchezyuste@gmail.com',
  phone: '+34 626 050 258',
  web: 'ignaciosanchezyuste.es',
  linkedin: 'linkedin.com/in/ignacio-sánchez-yuste-646661384',
  linkedinHref: 'https://www.linkedin.com/in/ignacio-s%C3%A1nchez-yuste-646661384/',
  github: 'github.com/IgnacioSanchezYuste',
};

const data = {
  es: {
    lang: 'es',
    title: 'Desarrollador Full-Stack',
    location: 'Toledo, España · Remoto / Madrid / UE',
    h: { summary: 'Perfil', experience: 'Experiencia', projects: 'Proyectos', skills: 'Habilidades técnicas', education: 'Formación', other: 'Idiomas y logros' },
    summary:
      'Desarrollador Full-Stack con experiencia en .NET (C#), React, Next.js, TypeScript, React Native y Kotlin. Co-fundador de Hyperfocus, estudio de software a medida, agentes de IA y automatización, y desarrollador en M2M Aplicaciones, donde trabajo sobre un ERP en .NET y bases de datos SQL. Seleccionado entre más de 30.000 candidatos para desarrollar la web oficial de La Velada del Año VI junto a midudev (+1M de visitas en un mes). Entrego proyectos completos: código, tests, CI/CD y documentación.',
    experience: [
      {
        role: 'Co-fundador y responsable técnico',
        org: 'Hyperfocus',
        meta: 'Remoto',
        dates: 'Oct 2026 – Actualidad',
        bullets: [
          'Co-fundación de un estudio de software, agentes de IA y automatización para empresas.',
          'Desarrollo de producto y liderazgo técnico: apps móviles, APIs REST, integraciones con LLM y automatización de procesos (n8n).',
        ],
      },
      {
        role: 'Desarrollador de aplicaciones junior',
        org: 'M2M Aplicaciones',
        meta: 'Yuncler, Toledo (Híbrido)',
        dates: 'Mar 2026 – Actualidad',
        bullets: [
          'Desarrollo y mantenimiento del ERP de Alquiber en .NET (C#): funcionalidades e incidencias.',
          'Modelado, consultas y optimización de bases de datos SQL; despliegue y mantenimiento de servicios en la nube.',
          'Contratado a jornada completa en junio de 2026 tras 400 h de prácticas en equipo ágil (SCRUM).',
        ],
      },
      {
        role: 'Desarrollador web, La Velada del Año VI',
        org: 'Synergie España · InfoJobs × midudev',
        meta: 'Remoto',
        dates: 'Jun 2026',
        bullets: [
          'Uno de los dos desarrolladores elegidos entre +30.000 candidatos para construir la web oficial del evento de Ibai Llanos.',
          'Revisión de pull requests, página de pronósticos y backend del sistema de votos con UI optimista (TypeScript).',
          'Proyecto open source con más de 1M de visitas y 4M de páginas vistas en un mes.',
        ],
      },
      {
        role: 'Programador junior (prácticas, 100 h)',
        org: 'Kanzan Tech',
        meta: '',
        dates: 'Jun 2025',
        bullets: ['Apoyo en proyectos de desarrollo web y móvil, análisis y documentación de aplicaciones.'],
      },
    ],
    projects: [
      {
        name: 'DeskPanel',
        stack: '.NET 10, ASP.NET Core, WebSockets, TypeScript, PWA',
        url: 'github.com/IgnacioSanchezYuste/DeskPanel',
        text: 'Convierte el móvil en un Stream Deck para el PC: botones que cambian según la app activa, mezclador de audio, touchpad y métricas. Emparejamiento por QR con tokens por dispositivo, 149 tests y CI/CD con GitHub Actions.',
      },
      {
        name: 'CarDash',
        stack: 'Kotlin, Jetpack Compose, Hilt, MVVM, Coroutines/Flow',
        url: 'github.com/IgnacioSanchezYuste/CarDash',
        text: 'Panel de coche para Android junto a Google Maps en pantalla dividida: música (Spotify), mensajes por voz, llamadas y datos del motor por OBD-II. 79 tests unitarios.',
      },
      {
        name: 'ChillPocket',
        stack: 'React Native, Expo, PHP (Slim 4), MySQL',
        url: 'github.com/IgnacioSanchezYuste/ChillPocket',
        text: 'App de finanzas personales para iOS, Android y web con login de Google, presupuestos, metas de ahorro y analítica.',
      },
      {
        name: 'Inventra',
        stack: 'Vue 3, Pinia, PHP (Slim), MySQL, JWT',
        url: 'ignaciosanchezyuste.es/Inventra',
        text: 'SaaS multiempresa de inventario y ventas con roles, TPV integrado y analítica en tiempo real. Demo pública.',
      },
    ],
    skills: [
      ['Lenguajes', 'C#, TypeScript, JavaScript, Kotlin, Java, Python, PHP, SQL, HTML, CSS'],
      ['Frameworks', '.NET, ASP.NET Core, React, Next.js, React Native, Expo, Vue, Jetpack Compose, Tailwind CSS'],
      ['Bases de datos', 'MySQL, MariaDB, PostgreSQL, SQL'],
      ['IA y automatización', 'Agentes de IA, integraciones con LLM, n8n, APIs REST'],
      ['Herramientas', 'Git, GitHub Actions, Visual Studio, VS Code, Android Studio, Linux, SCRUM'],
    ],
    education: [
      { title: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)', org: 'IES Azarquiel, Toledo', dates: '2024 – 2026' },
    ],
    other: [
      ['Idiomas', 'Español nativo · Inglés B2 (Trinity ISE, 2025), preparando C1'],
      ['Logros', 'Concurso de Automatización UCLM 2023: ganador provincial y 2.º puesto de Castilla-La Mancha · Curso de Java y XML, OpenWebinars (2025)'],
    ],
  },
  en: {
    lang: 'en',
    title: 'Full-Stack Developer',
    location: 'Toledo, Spain · Remote / Madrid / EU',
    h: { summary: 'Summary', experience: 'Experience', projects: 'Projects', skills: 'Technical Skills', education: 'Education', other: 'Languages & Achievements' },
    summary:
      'Full-Stack developer experienced in .NET (C#), React, Next.js, TypeScript, React Native and Kotlin. Co-founder of Hyperfocus, a studio building custom software, AI agents and automation, and developer at M2M Aplicaciones, where I work on a .NET ERP and SQL databases. Selected among 30,000+ candidates to build the official La Velada del Año VI website alongside midudev (1M+ visits in one month). I ship complete projects: code, tests, CI/CD and documentation.',
    experience: [
      {
        role: 'Co-founder & Technical Lead',
        org: 'Hyperfocus',
        meta: 'Remote',
        dates: 'Oct 2026 – Present',
        bullets: [
          'Co-founded a studio that designs and builds custom software, AI agents and automation systems for businesses.',
          'Product development and technical leadership: mobile apps, REST APIs, LLM integrations and process automation (n8n).',
        ],
      },
      {
        role: 'Junior Application Developer',
        org: 'M2M Aplicaciones',
        meta: 'Yuncler, Toledo, Spain (Hybrid)',
        dates: 'Mar 2026 – Present',
        bullets: [
          'Develop and maintain the Alquiber ERP in .NET (C#): new features, bug fixing and performance improvements.',
          'SQL database modelling, querying and optimization; deployment and maintenance of cloud services.',
          'Hired full-time in June 2026 after a 400-hour internship in an agile (SCRUM) team.',
        ],
      },
      {
        role: 'Web Developer, La Velada del Año VI',
        org: 'Synergie España · InfoJobs × midudev',
        meta: 'Remote',
        dates: 'Jun 2026',
        bullets: [
          "One of two developers selected among 30,000+ candidates to build the official website of Ibai Llanos' event alongside midudev.",
          'Reviewed pull requests, built the predictions page UI and the voting system backend with optimistic UI (TypeScript).',
          'Open-source project with 1M+ visits and 4M+ page views in one month.',
        ],
      },
      {
        role: 'Junior Developer (internship, 100 h)',
        org: 'Kanzan Tech',
        meta: '',
        dates: 'Jun 2025',
        bullets: ['Supported web and mobile development projects, application analysis and documentation.'],
      },
    ],
    projects: [
      {
        name: 'DeskPanel',
        stack: '.NET 10, ASP.NET Core, WebSockets, TypeScript, PWA',
        url: 'github.com/IgnacioSanchezYuste/DeskPanel',
        text: 'Turns a phone into a Stream Deck for the PC: buttons that follow the active app, audio mixer, touchpad and live metrics. QR pairing with per-device tokens, 149 tests and CI/CD with GitHub Actions.',
      },
      {
        name: 'CarDash',
        stack: 'Kotlin, Jetpack Compose, Hilt, MVVM, Coroutines/Flow',
        url: 'github.com/IgnacioSanchezYuste/CarDash',
        text: 'Android car dashboard next to Google Maps in split screen: music (Spotify), voice messages, calls and engine data over OBD-II. 79 unit tests.',
      },
      {
        name: 'ChillPocket',
        stack: 'React Native, Expo, PHP (Slim 4), MySQL',
        url: 'github.com/IgnacioSanchezYuste/ChillPocket',
        text: 'Personal finance app for iOS, Android and web with Google sign-in, budgets, savings goals and analytics.',
      },
      {
        name: 'Inventra',
        stack: 'Vue 3, Pinia, PHP (Slim), MySQL, JWT',
        url: 'ignaciosanchezyuste.es/Inventra',
        text: 'Multi-tenant inventory and sales SaaS with roles, built-in POS and real-time analytics. Public demo.',
      },
    ],
    skills: [
      ['Languages', 'C#, TypeScript, JavaScript, Kotlin, Java, Python, PHP, SQL, HTML, CSS'],
      ['Frameworks', '.NET, ASP.NET Core, React, Next.js, React Native, Expo, Vue, Jetpack Compose, Tailwind CSS'],
      ['Databases', 'MySQL, MariaDB, PostgreSQL, SQL'],
      ['AI & Automation', 'AI agents, LLM integrations, n8n, REST APIs'],
      ['Tools', 'Git, GitHub Actions, Visual Studio, VS Code, Android Studio, Linux, SCRUM'],
    ],
    education: [
      { title: 'Higher National Diploma in Multi-platform Application Development (DAM)', org: 'IES Azarquiel, Toledo, Spain', dates: '2024 – 2026' },
    ],
    other: [
      ['Languages', 'Spanish (native) · English B2 (Trinity ISE, 2025), preparing for C1'],
      ['Achievements', 'UCLM Automation Contest 2023: provincial winner and 2nd place in Castilla-La Mancha · Java and XML course, OpenWebinars (2025)'],
    ],
  },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const render = (d) => `<!doctype html>
<html lang="${d.lang}">
<head>
<meta charset="utf-8" />
<title>Ignacio Sánchez Yuste — ${esc(d.title)}</title>
<meta name="author" content="Ignacio Sánchez Yuste" />
<style>
  @page { size: A4; margin: 10mm 14mm 8mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Calibri, Carlito, Arial, Helvetica, sans-serif; font-size: 9.9pt; line-height: 1.27; color: #1f2328; }
  a { color: inherit; text-decoration: none; }
  header { padding-bottom: 7pt; border-bottom: 1.5pt solid #e0562f; }
  h1 { font-size: 22pt; font-weight: 700; letter-spacing: -0.2pt; line-height: 1.1; color: #111; }
  .title { font-size: 12pt; color: #e0562f; font-weight: 700; margin-top: 2pt; }
  .contact { margin-top: 4pt; color: #444; font-size: 9.6pt; }
  .contact span + span::before { content: " | "; color: #aaa; }
  section { margin-top: 7.5pt; }
  h2 { font-size: 10.6pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8pt; color: #111; border-bottom: 0.6pt solid #c9ccd1; padding-bottom: 1.5pt; margin-bottom: 4.5pt; }
  .summary { text-align: left; }
  .job { margin-bottom: 4.5pt; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 10pt; }
  .role { font-weight: 700; color: #111; }
  .org { color: #333; }
  .dates { white-space: nowrap; color: #555; font-size: 9.6pt; }
  ul { margin: 2pt 0 0 13pt; }
  li { margin-top: 1.2pt; }
  .proj { margin-bottom: 3.5pt; break-inside: avoid; }
  .proj .stack { color: #555; font-size: 9.6pt; }
  .kv { margin-bottom: 1.8pt; }
  .kv b { color: #111; }
</style>
</head>
<body>
<header>
  <h1>Ignacio Sánchez Yuste</h1>
  <p class="title">${esc(d.title)}</p>
  <p class="contact"><span>${esc(d.location)}</span><span>${contact.phone}</span><span><a href="mailto:${contact.email}">${contact.email}</a></span></p>
  <p class="contact"><span><a href="https://${contact.web}">${contact.web}</a></span><span><a href="${contact.linkedinHref}">${esc(contact.linkedin)}</a></span><span><a href="https://${contact.github}">${contact.github}</a></span></p>
</header>

<section>
  <h2>${d.h.summary}</h2>
  <p class="summary">${esc(d.summary)}</p>
</section>

<section>
  <h2>${d.h.experience}</h2>
  ${d.experience
    .map(
      (j) => `<div class="job">
    <div class="row"><p><span class="role">${esc(j.role)}</span> <span class="org">— ${esc(j.org)}${j.meta ? `, ${esc(j.meta)}` : ''}</span>&nbsp;</p><p class="dates">${esc(j.dates)}</p></div>
    <ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
  </div>`
    )
    .join('\n  ')}
</section>

<section>
  <h2>${d.h.projects}</h2>
  ${d.projects
    .map(
      (p) => `<div class="proj">
    <div class="row"><p><span class="role">${esc(p.name)}</span> <span class="stack">— ${esc(p.stack)}</span>&nbsp;</p><p class="dates"><a href="https://${p.url}">${esc(p.url)}</a></p></div>
    <p>${esc(p.text)}</p>
  </div>`
    )
    .join('\n  ')}
</section>

<section>
  <h2>${d.h.skills}</h2>
  ${d.skills.map(([k, v]) => `<p class="kv"><b>${esc(k)}:</b> ${esc(v)}</p>`).join('\n  ')}
</section>

<section>
  <h2>${d.h.education}</h2>
  ${d.education
    .map((e) => `<div class="row kv"><p><span class="role">${esc(e.title)}</span> <span class="org">— ${esc(e.org)}</span>&nbsp;</p><p class="dates">${esc(e.dates)}</p></div>`)
    .join('\n  ')}
</section>

<section>
  <h2>${d.h.other}</h2>
  ${d.other.map(([k, v]) => `<p class="kv"><b>${esc(k)}:</b> ${esc(v)}</p>`).join('\n  ')}
</section>
</body>
</html>`;

module.exports = { data, contact };

if (require.main === module) {
  for (const d of Object.values(data)) fs.writeFileSync(path.join(__dirname, `cv-ats-${d.lang}.html`), render(d));
  console.log('ok');
}
