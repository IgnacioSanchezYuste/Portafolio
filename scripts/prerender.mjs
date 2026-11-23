// Injects the server-rendered app into dist/index.html (Spanish) and dist/en/index.html (English)
// after `vite build`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SITE = 'https://ignaciosanchezyuste.es';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ssrDir = path.join(root, '.ssr');
const distDir = path.join(root, 'dist');
const indexPath = path.join(distDir, 'index.html');

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const template = fs.readFileSync(indexPath, 'utf8');
if (!template.includes('<div id="root"></div>')) {
  throw new Error('Could not find <div id="root"></div> in dist/index.html');
}

const inject = (html, lang) => html.replace('<div id="root"></div>', `<div id="root">${render(lang)}</div>`);

// Replaces `from` with `to`, failing the build if `from` is missing so the English head never ships half-translated.
const swap = (html, from, to) => {
  if (!html.includes(from)) throw new Error(`prerender: "${from}" not found in dist/index.html`);
  return html.split(from).join(to);
};

const EN_DESCRIPTION =
  'Ignacio Sánchez Yuste, Full-Stack developer. Co-founder of Hyperfocus and part of the team behind the official La Velada del Año VI website (1M+ visits). React, Next.js, .NET, React Native and AI.';
const EN_OG_DESCRIPTION =
  'Co-founder of Hyperfocus and part of the team behind the official La Velada del Año VI website (1M+ visits). Open to Full-Stack roles · Remote / Madrid / EU.';
const EN_TWITTER_DESCRIPTION =
  'Co-founder of Hyperfocus and part of the team behind the official La Velada del Año VI website (1M+ visits).';

const toEnglish = (html) => {
  let out = html;
  out = swap(out, '<html lang="es">', '<html lang="en">');
  out = swap(out, `<link rel="canonical" href="${SITE}/" />`, `<link rel="canonical" href="${SITE}/en/" />`);
  out = swap(out, `<meta property="og:url" content="${SITE}/" />`, `<meta property="og:url" content="${SITE}/en/" />`);
  out = swap(out, '<meta property="og:locale" content="es_ES" />', '<meta property="og:locale" content="en_US" />');
  out = swap(
    out,
    '<meta property="og:locale:alternate" content="en_US" />',
    '<meta property="og:locale:alternate" content="es_ES" />'
  );
  out = out.replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${EN_DESCRIPTION}" />`);
  out = out.replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${EN_OG_DESCRIPTION}" />`);
  out = out.replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${EN_TWITTER_DESCRIPTION}" />`);
  // The build uses relative asset paths (`./assets/...`); this page lives one folder deeper.
  out = out.replace(/(src|href)="\.\//g, '$1="../');
  return out;
};

const esHtml = inject(template, 'es');
const enHtml = inject(toEnglish(template), 'en');

fs.writeFileSync(indexPath, esHtml);
fs.mkdirSync(path.join(distDir, 'en'), { recursive: true });
fs.writeFileSync(path.join(distDir, 'en', 'index.html'), enHtml);
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`Prerendered dist/index.html (${(esHtml.length / 1024).toFixed(1)} kB) and dist/en/index.html (${(enHtml.length / 1024).toFixed(1)} kB)`);
