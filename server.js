// Zero-dependency static server for Railway
const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp', '.ico':'image/x-icon', '.json':'application/json', '.webmanifest':'application/manifest+json', '.pdf':'application/pdf' };

// Only these are public. Everything else in the folder (deploy script, server code, notes, git files) stays private.
const PUBLIC_DIRS = new Set(['img', 'course', 'vendor']);
const PRIVATE_FILES = new Set(['server.js', 'package.json', 'package-lock.json']);
function isPublic(parts) {
  if (parts.some(p => p === '..' || p.startsWith('.') || p.startsWith('_') || p.includes('\0') || p.includes('\\'))) return false;
  if (!MIME[path.extname(parts[parts.length - 1]).toLowerCase()]) return false;
  if (parts.length > 1) return PUBLIC_DIRS.has(parts[0]);
  return /\.(html|webmanifest|js|css)$/i.test(parts[0]) && !PRIVATE_FILES.has(parts[0]);
}
const isFile = p => { try { return fs.statSync(p).isFile(); } catch (e) { return false; } };

function send(res, code, file, cache) {
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
    res.writeHead(code, { 'Content-Type': MIME[path.extname(file).toLowerCase()], 'Cache-Control': cache || 'public, max-age=300', 'X-Content-Type-Options': 'nosniff' });
    res.end(data);
  });
}

http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(req.url.split('?')[0]); }
  catch (e) { res.writeHead(400, { 'Content-Type': 'text/plain' }); return res.end('Bad request'); }
  const parts = urlPath.split('/').filter(Boolean);
  if (!parts.length) return send(res, 200, path.join(ROOT, 'index.html'));

  // A real public file
  const file = path.join(ROOT, ...parts);
  if (isPublic(parts) && isFile(file)) return send(res, 200, file);

  // Clean routes: /recruiting -> recruiting.html
  if (parts.length === 1 && !path.extname(parts[0]) && isPublic([parts[0] + '.html'])) {
    const page = path.join(ROOT, parts[0] + '.html');
    if (isFile(page)) return send(res, 200, page);
    // /brakes, /aftertreatment ... -> the course opens that chapter itself
    return send(res, 200, path.join(ROOT, 'index.html'));
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
}).listen(PORT, '0.0.0.0', () => console.log('Fleet Masterclass serving on :' + PORT));
