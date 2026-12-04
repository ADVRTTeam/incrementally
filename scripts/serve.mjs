/* Tiny static server for dist/ with Netlify-style pretty URLs. Used by the check and Lighthouse scripts. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', 'dist');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };

export function start(port = 8080) {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (req.method === 'POST') { res.writeHead(200); res.end('ok'); return; }
    let file = path.join(root, p);
    if (p.endsWith('/')) file = path.join(file, 'index.html');
    else if (!path.extname(p)) {
      if (fs.existsSync(file + '.html')) file += '.html';
      else if (fs.existsSync(path.join(file, 'index.html'))) { res.writeHead(301, { Location: p + '/' }); res.end(); return; }
    }
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(fs.existsSync(path.join(root, '404.html')) ? fs.readFileSync(path.join(root, '404.html')) : 'Not found');
      return;
    }
    const ext = path.extname(file);
    const cache = /^\/(assets|fonts)\//.test(p) ? 'public, max-age=31536000, immutable' : 'public, max-age=0';
    res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream', 'Cache-Control': cache });
    fs.createReadStream(file).pipe(res);
  });
  server.listen(port);
  return server;
}

if (process.argv[1] && process.argv[1].endsWith('serve.mjs')) {
  const port = Number(process.env.PORT || 8080);
  start(port);
  console.log(`serving dist/ at http://localhost:${port}`);
}
