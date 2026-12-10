// Local preview: serves the static site and POST /api/enquiry.  Run: npm run dev
// Reads Zoho settings from .env.local (never commit that file).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
if (existsSync(join(root, '.env.local'))) process.loadEnvFile(join(root, '.env.local'));
const { handleEnquiry } = await import('./api/_mail.js');

const PORT = Number(process.env.PORT || 3000);
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
const BLOCKED = /^(\.env|api|node_modules|\.git|src|tools)(\/|$)|\.(mjs|env\.local)$/;

const json = (res, status, body) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(body)); };

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/enquiry') {
    if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'Method not allowed' });
    let raw = '';
    for await (const chunk of req) { raw += chunk; if (raw.length > 100_000) return json(res, 413, { ok: false }); }
    try {
      const out = await handleEnquiry(JSON.parse(raw || '{}'));
      console.log(new Date().toISOString(), 'enquiry', out.status);
      return json(res, out.status, out.body);
    } catch (err) {
      console.error('Enquiry email failed:', err.message);
      return json(res, 502, { ok: false, error: 'The enquiry could not be sent.' });
    }
  }
  let rel = decodeURIComponent(url.pathname).replace(/^\/+/, '');
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  const file = normalize(join(root, rel));
  if (!file.startsWith(root) || BLOCKED.test(rel.split(sep).join('/'))) { res.writeHead(404); return res.end('Not found'); }
  try {
    if (!(await stat(file)).isFile()) throw 0;
    res.writeHead(200, { 'Content-Type': TYPES[extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(await readFile(file));
  } catch { res.writeHead(404); res.end('Not found'); }
}).listen(PORT, '127.0.0.1', () => console.log(`Bedrock site on http://localhost:${PORT}  (email ${process.env.ZOHO_PASS ? 'configured' : 'NOT configured: fill in .env.local'})`));
