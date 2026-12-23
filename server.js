// Untuk lokal / panel Ptero / VPS. Di Vercel tidak dipakai (lihat api/index.js + vercel.json).
const http = require('http');
const fs = require('fs');
const path = require('path');
const handler = require('./api/index.js');

const PUBLIC = path.join(__dirname, 'public');
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname.startsWith('/api/')) return handler(req, res);
  let f = decodeURIComponent(url.pathname);
  if (f.endsWith('/')) f += 'index.html';
  const full = path.normalize(path.join(PUBLIC, f));
  if (!full.startsWith(PUBLIC)) { res.statusCode = 403; return res.end(); }
  fs.readFile(full, (err, buf) => {
    if (err) { res.statusCode = 404; return res.end('Not found'); }
    res.setHeader('Content-Type', MIME[path.extname(full)] || 'application/octet-stream');
    res.end(buf);
  });
}).listen(process.env.PORT || 3000, () => console.log('Nokosfidzz jalan di port ' + (process.env.PORT || 3000)));
