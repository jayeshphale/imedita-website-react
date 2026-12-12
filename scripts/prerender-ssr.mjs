import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST_DIR = path.resolve('dist');
const SSR_DIR = path.resolve('dist-ssr');
const SITEMAP_PATH = path.resolve('public/sitemap.xml');

function getRoutesFromSitemap() {
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const routes = [];
  const locRe = /<loc>https:\/\/www\.imedita\.com([^<]*)<\/loc>/g;
  let m;
  while ((m = locRe.exec(xml)) !== null) {
    let p = m[1] || '/';
    if (!p.startsWith('/')) p = '/' + p;
    if (p !== '/' && !p.endsWith('/')) p += '/';
    if (!routes.includes(p)) routes.push(p);
  }
  return routes;
}

function injectIntoShell(shellHtml, { html, headTags, title, description }) {
  let doc = shellHtml;
  doc = doc.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  doc = doc.replace(
    /<meta\b[^>]*name=["']description["'][^>]*>/i,
    `<meta name="description" content="${description}" />`
  );
  doc = doc.replace('</head>', `    ${headTags}\n  </head>`);
  if (!doc.includes('<div id="root"></div>')) {
    throw new Error('Pristine <div id="root"></div> placeholder missing from shell HTML.');
  }
  doc = doc.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  return doc;
}

function writeRenderedHtml(routePath, docHtml) {
  if (routePath === '/__404__/') {
    fs.writeFileSync(path.join(DIST_DIR, '404.html'), docHtml, 'utf8');
    return;
  }
  const cleanRel = routePath.replace(/^\/+|\/+$/g, '');
  const outPath = cleanRel
    ? path.join(DIST_DIR, cleanRel, 'index.html')
    : path.join(DIST_DIR, 'index.html');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, docHtml, 'utf8');
}

async function main() {
  const entryPath = path.join(SSR_DIR, 'entry-server.js');
  if (!fs.existsSync(entryPath) || !fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    throw new Error('Missing dist/index.html or dist-ssr/entry-server.js. Run vite build & vite build --ssr first.');
  }

  const shellBackup = path.join(SSR_DIR, 'shell.html');
  if (!fs.existsSync(shellBackup)) {
    fs.copyFileSync(path.join(DIST_DIR, 'index.html'), shellBackup);
  }
  const shellHtml = fs.readFileSync(shellBackup, 'utf8');
  console.log('Importing SSR entry...');
  const { renderPrerenderRoute } = await import(pathToFileURL(entryPath).href);
  console.log('SSR entry imported!');

  const routes = getRoutesFromSitemap();
  routes.push('/__404__/');

  const t0 = Date.now();
  let count = 0;
  for (const routePath of routes) {
    const rt = Date.now();
    const rendered = await renderPrerenderRoute(routePath);
    const fullDoc = injectIntoShell(shellHtml, rendered);
    writeRenderedHtml(routePath, fullDoc);
    count++;
    if (count <= 5 || count % 25 === 0 || count === routes.length) {
      console.log(`SSG_RENDERED ${count}/${routes.length} [${routePath}] (${Date.now() - rt}ms, total ${((Date.now() - t0) / 1000).toFixed(2)}s)`);
    }
  }

  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log(`SSG_SSR_COMPLETE: ${count} pages emitted cleanly into dist/ in ${((Date.now() - t0) / 1000).toFixed(2)}s`);
}

main().catch((err) => {
  console.error('SSG_SSR_FAILED:', err);
  process.exit(1);
});
