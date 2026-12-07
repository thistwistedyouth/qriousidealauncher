#!/usr/bin/env node
// Shows the built site on this computer, for looking at it before a save: node tools/serve.mjs
// Then open http://localhost:4173/ . It reads site/ and nothing else. Build first: node tools/build.mjs
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const KINDS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const port = Number(process.env.PORT || 4173);

createServer((req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
  let file = join(SITE, path);
  if (!file.startsWith(SITE)) { res.writeHead(403).end('No.'); return; }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) { res.writeHead(404, { 'content-type': 'text/plain' }).end('Nothing is here.'); return; }
  res.writeHead(200, { 'content-type': KINDS[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(readFileSync(file));
}).listen(port, () => console.log(`The built site is at http://localhost:${port}/`));
