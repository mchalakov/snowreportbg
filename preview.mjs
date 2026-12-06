import http from 'node:http';
import { readFile } from 'node:fs/promises';

const routes = new Map([
  ['/', ['brand-guide.html', 'text/html; charset=utf-8']],
  ['/brand-guide.html', ['brand-guide.html', 'text/html; charset=utf-8']],
  ['/brand/logo.svg', ['brand/logo.svg', 'image/svg+xml']],
]);

http.createServer(async (req, res) => {
  const route = routes.get(req.url.split('?')[0]);
  if (!route) { res.writeHead(404).end(); return; }
  try {
    const body = await readFile(new URL('./public/' + route[0], import.meta.url));
    res.writeHead(200, { 'Content-Type': route[1] }).end(body);
  } catch {
    res.writeHead(500).end();
  }
}).listen(Number(process.env.PORT || 3000), '0.0.0.0');
