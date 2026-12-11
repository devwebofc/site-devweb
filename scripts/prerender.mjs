/**
 * Pós-build: pré-renderiza o HTML de cada página (src/routes.ts), injeta os dados
 * estruturados (JSON-LD) e gera sitemap.xml e robots.txt em dist/.
 */
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverDir = path.join(root, 'dist-server');

const { render, buildStructuredData, SITE, ROUTES } = await import(
  pathToFileURL(path.join(serverDir, 'entry-server.js')).href
);

const indexPath = path.join(dist, 'index.html');
const template = await readFile(indexPath, 'utf-8');

if (!template.includes('<!--app-html-->') || !template.includes('<!--structured-data-->')) {
  throw new Error('Marcadores de pré-renderização não encontrados em dist/index.html');
}

const escAttr = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Troca um atributo (content/href) da tag do <head> que tem o par chave="valor" informado */
function setHead(html, keyAttr, attr, value) {
  const tagRe = new RegExp(`<(?:meta|link)\\b[^>]*\\s${keyAttr}[^>]*>`);
  const tag = html.match(tagRe)?.[0];
  if (!tag) throw new Error(`Tag não encontrada no template: ${keyAttr}`);
  const updated = tag.replace(new RegExp(`(\\s${attr}=")[^"]*(")`), `$1${escAttr(value)}$2`);
  return html.replace(tag, () => updated);
}

let totalKb = 0;
for (const route of ROUTES) {
  const url = route.path === '/' ? `${SITE.url}/` : `${SITE.url}${route.path}`;
  // Caminhos relativos para os assets (as páginas ficam todas na raiz do site).
  const appHtml = render(route.path).replace(/(src|href)="\/assets\//g, '$1="./assets/');
  const jsonLd = JSON.stringify(buildStructuredData(route)).replace(/</g, '\\u003c');
  totalKb += appHtml.length / 1024;

  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escAttr(route.title)}</title>`);
  html = setHead(html, 'name="description"', 'content', route.description);
  html = setHead(html, 'rel="canonical"', 'href', url);
  html = setHead(html, 'property="og:url"', 'content', url);
  html = setHead(html, 'property="og:title"', 'content', route.title);
  html = setHead(html, 'name="twitter:title"', 'content', route.title);
  if (route.path !== '/') {
    html = setHead(html, 'property="og:description"', 'content', route.description);
    html = setHead(html, 'name="twitter:description"', 'content', route.description);
  }
  html = html
    .replace('<!--app-html-->', appHtml)
    .replace('<!--structured-data-->', `<script type="application/ld+json">${jsonLd}</script>`);

  const file = route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`;
  await writeFile(path.join(dist, file), html);
}

const today = new Date().toISOString().slice(0, 10);
const urls = ROUTES.map((r) => {
  const loc = r.path === '/' ? `${SITE.url}/` : `${SITE.url}${r.path}`;
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`;
}).join('\n');
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
);

await writeFile(
  path.join(dist, 'robots.txt'),
  `User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`
);

await rm(serverDir, { recursive: true, force: true });
console.log(`✓ pré-renderização concluída: ${ROUTES.length} páginas (${totalKb.toFixed(1)} kB de HTML), sitemap.xml e robots.txt gerados`);
