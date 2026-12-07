#!/usr/bin/env node
// The quick round, on every page the build makes. Run it through: bash tools/check.sh
// It stops the upload if a page breaks one of this project's own promises.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(ROOT, 'site');
let failed = 0;
const say = (m) => { console.log('FAIL  ' + m); failed++; };
const ok = (m) => console.log('PASS  ' + m);
const kb = (n) => Math.max(1, Math.round(n / 1024));

function walk(dir, skip = []) {
  const out = [];
  for (const f of readdirSync(dir)) {
    if (skip.includes(f)) continue;
    const p = join(dir, f);
    if (statSync(p).isDirectory()) out.push(...walk(p, skip));
    else out.push(p);
  }
  return out;
}
const rel = (p) => relative(ROOT, p).replace(/\\/g, '/');
const TEXT = ['.md', '.html', '.css', '.mjs', '.js', '.sh', '.yml', '.json', '.txt', '.svg', ''];
const isText = (p) => TEXT.includes(extname(p).toLowerCase());

if (!existsSync(join(SITE, 'index.html'))) { say('There is no site/index.html. Run the build first: node tools/build.mjs'); process.exit(1); }

const siteFiles = walk(SITE);
const pages = siteFiles.filter((p) => p.endsWith('.html'));
const pageName = (p) => '/' + rel(p).replace(/^site\//, '').replace(/index\.html$/, '');
const css = readFileSync(join(SITE, 'style.css'), 'utf8');
const facts = Object.fromEntries(readFileSync(join(ROOT, 'content', 'site.md'), 'utf8').split(/\r?\n\r?\n/)[0].split(/\r?\n/).map((l) => { const at = l.indexOf(': '); return [l.slice(0, at).toLowerCase(), l.slice(at + 2).trim()]; }));
const mailboxExists = (facts['the mailbox exists'] || '').toLowerCase() === 'yes';

ok(`The build made ${pages.length} page${pages.length === 1 ? '' : 's'}: ${pages.map(pageName).join(' ')}`);

// 1. No em dashes anywhere a person reads, in the project or the built site.
{
  const all = walk(ROOT, ['.git', 'node_modules', '.claude']).filter(isText);
  const bad = all.filter((p) => readFileSync(p, 'utf8').includes(String.fromCharCode(0x2014)));
  bad.length ? say('An em dash was found in: ' + bad.map(rel).join(' ')) : ok('No em dashes.');

  // 2. Nothing that looks like a key or a password.
  const keyLike = /(password|passwd|secret|token|api[_-]?key)\s*[:=]\s*["']?[A-Za-z0-9/+_-]{8,}/i;
  const leaks = all.filter((p) => !rel(p).startsWith('.github/')).filter((p) => readFileSync(p, 'utf8').split('\n').some((l) => keyLike.test(l) && !l.includes('secrets.')));
  leaks.length ? say('Something that looks like a key or a password is in: ' + leaks.map(rel).join(' ')) : ok('Nothing that looks like a key.');
}

// 3. Every page keeps what its foot says: no scripts, no cookies, nothing loaded from anywhere else, no form that goes nowhere.
{
  let bad = 0;
  for (const p of pages) {
    const h = readFileSync(p, 'utf8');
    const n = pageName(p);
    if (/<script/i.test(h)) { say(`${n} has a script. Its foot says it has none.`); bad++; }
    if (/\son[a-z]+\s*=\s*"/i.test(h.replace(/<meta[^>]*>/g, ''))) { say(`${n} has a script written into a tag.`); bad++; }
    if (/<(iframe|embed|object|video|audio)\b/i.test(h)) { say(`${n} plays or frames something. The plan allows that only on its own terms (docs/PLAN.md, section 4), and this round does not know them yet.`); bad++; }
    if (/<(img|link|source)\b[^>]*\s(src|href|srcset)="(https?:)?\/\/(?!qriousidealauncher\.com)[^"]*"/i.test(h.replace(/<link rel="canonical"[^>]*>/, ''))) { say(`${n} loads something from another site.`); bad++; }
    if (/<form|<input|<textarea|<select/i.test(h)) { say(`${n} has a form. No form is built, so there must be none.`); bad++; }
    if (!/No cookies, no analytics/.test(h)) { say(`${n} has no foot that says what the page does.`); bad++; }
  }
  if (/@import|url\(\s*["']?(https?:)?\/\//i.test(css)) { say('The styles load something from another site.'); bad++; }
  if (!bad) ok('No scripts, no cookies, no forms, and nothing loaded from anywhere else, on every page.');
}

// 4. Every page has what a page needs: a language, a title, a description, one main heading, a way to skip to the words.
{
  let bad = 0;
  const titles = new Map();
  for (const p of pages) {
    const h = readFileSync(p, 'utf8');
    const n = pageName(p);
    const need = [[/<html lang="[a-z-]+"/i, 'a language'], [/<title>[^<]{5,}<\/title>/, 'a title'], [/<meta name="description" content="[^"]{20,}"/, 'a description'], [/<a class="skip" href="#main">/, 'a way to skip to the words'], [/<main id="main">/, 'a main part'], [/<meta name="viewport"/, 'a line that fits it to a phone'], [/<meta name="build" content="[^"]+"/, 'the number of its save']];
    for (const [re, what] of need) if (!re.test(h)) { say(`${n} is missing ${what}.`); bad++; }
    const h1 = (h.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) { say(`${n} has ${h1} main headings. It needs exactly one.`); bad++; }
    const t = (h.match(/<title>([^<]*)<\/title>/) || [])[1];
    if (titles.has(t)) { say(`${n} and ${titles.get(t)} have the same title.`); bad++; }
    titles.set(t, n);
    if (/\{[a-z ]+\}/.test(h.replace(/<style[\s\S]*?<\/style>/g, ''))) { say(`${n} still shows a {word in curly brackets} the build should have filled in.`); bad++; }
  }
  if (!bad) ok('Every page has a language, a title of its own, a description, one main heading and a way to skip to the words.');
}

// 5. Every link inside the site lands.
{
  let bad = 0;
  const ids = new Map(pages.map((p) => [pageName(p), new Set([...readFileSync(p, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
  for (const p of pages) {
    const h = readFileSync(p, 'utf8');
    const n = pageName(p);
    for (const m of h.matchAll(/<(?:a|link|img)\b[^>]*\s(?:href|src)="([^"]+)"/g)) {
      let to = m[1].replace(/&amp;/g, '&');
      if (/^(https?:|mailto:|tel:)/.test(to)) continue;
      let [path, hash] = to.split('#');
      path = path.split('?')[0];
      if (path === '') path = n;
      else if (!path.startsWith('/')) { say(`${n} links to "${to}". Links inside the site start with a slash.`); bad++; continue; }
      const isPage = path.endsWith('/');
      if (isPage ? !ids.has(path) : !existsSync(join(SITE, path))) { say(`${n} links to ${path} and nothing is there.`); bad++; continue; }
      if (hash && isPage && !ids.get(path).has(hash)) { say(`${n} links to ${path}#${hash} and nothing on that page has that name.`); bad++; }
    }
  }
  if (!bad) ok('Every link inside the site lands.');
}

// 6. Every picture has its words for someone who cannot see it, and its line in docs/PICTURES.md.
{
  let bad = 0;
  for (const p of pages) {
    const h = readFileSync(p, 'utf8');
    for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\salt="[^"]{8,}"/.test(m[0])) { say(`${pageName(p)} has a picture with no words for someone who cannot see it: ${m[0].slice(0, 80)}`); bad++; }
    for (const m of h.matchAll(/<svg\b[^>]*>/g)) if (!/aria-hidden="true"|role="img"/.test(m[0])) { say(`${pageName(p)} has a drawing that is neither named nor hidden from a screen reader.`); bad++; }
  }
  const picDir = join(ROOT, 'content', 'pictures');
  const pics = existsSync(picDir) ? readdirSync(picDir) : [];
  const list = existsSync(join(ROOT, 'docs', 'PICTURES.md')) ? readFileSync(join(ROOT, 'docs', 'PICTURES.md'), 'utf8') : '';
  for (const f of pics) {
    if (!list.includes('`' + f + '`')) { say(`content/pictures/${f} has no line in docs/PICTURES.md.`); bad++; }
    const size = statSync(join(picDir, f)).size;
    if (size > 300 * 1024) { say(`content/pictures/${f} weighs ${kb(size)} kilobytes: over 300. Make it smaller.`); bad++; }
  }
  if (!bad) ok(`Every picture has its words and its line in docs/PICTURES.md (${pics.length} picture${pics.length === 1 ? '' : 's'}).`);
}

// 7. The picture a shared link shows is there, and is the size a card wants: 1200 by 630.
{
  const h = readFileSync(join(SITE, 'index.html'), 'utf8');
  const m = h.match(/<meta property="og:image" content="https:\/\/qriousidealauncher\.com(\/[^"]+)"/);
  if (!m) say('The front page names no picture for a shared link.');
  else if (!existsSync(join(SITE, m[1]))) say(`The picture for a shared link, ${m[1]}, is not in the site.`);
  else {
    const b = readFileSync(join(SITE, m[1]));
    const isPng = b.slice(1, 4).toString() === 'PNG';
    const w = isPng ? b.readUInt32BE(16) : 0, hgt = isPng ? b.readUInt32BE(20) : 0;
    if (!isPng) say('The picture for a shared link is not a PNG.');
    else if (w !== 1200 || hgt !== 630) say(`The picture for a shared link is ${w} by ${hgt}. It should be 1200 by 630.`);
    else if (!/<meta property="og:image:alt" content="[^"]{20,}"/.test(h)) say('The picture for a shared link has no words for someone who cannot see it.');
    else ok(`The picture a shared link shows is there: 1200 by 630, ${kb(b.length)} kilobytes.`);
  }
}

// 8. Light: each page's words and styles under 60 kilobytes, and under 600 with its pictures. And its foot says its weight truly.
{
  let bad = 0;
  const notes = [];
  for (const p of pages) {
    const h = readFileSync(p, 'utf8');
    const n = pageName(p);
    const words = Buffer.byteLength(h) + Buffer.byteLength(css);
    let all = words;
    for (const m of h.matchAll(/<img[^>]+src="(\/[^"]+)"/g)) if (existsSync(join(SITE, m[1]))) all += statSync(join(SITE, m[1])).size;
    if (words > 60 * 1024) { say(`${n}: its words and styles weigh ${kb(words)} kilobytes: over 60.`); bad++; }
    if (all > 600 * 1024) { say(`${n} weighs ${kb(all)} kilobytes with its pictures: over 600.`); bad++; }
    const said = (h.match(/weighs about (\d+) kilobytes/) || [])[1];
    if (!said || Math.abs(Number(said) - kb(all)) > 1) { say(`${n} says it weighs ${said || 'nothing'} kilobytes. It weighs ${kb(all)}.`); bad++; }
    notes.push(`${n} ${kb(all)}`);
  }
  if (!bad) ok(`Each page is light, and says its weight truly (kilobytes: ${notes.join(', ')}).`);
}

// 9. The truth rule, where a machine can hold it: no address unless the mailbox exists, and every clock says where its times are written.
{
  let bad = 0;
  for (const p of pages) {
    const h = readFileSync(p, 'utf8');
    const n = pageName(p);
    if (!mailboxExists && /qrious@|mailto:/i.test(h)) { say(`${n} shows an address, and content/site.md does not say the mailbox exists.`); bad++; }
    const clocks = (h.match(/<ol class="log"/g) || []).length;
    const sources = (h.match(/<p class="source">[^\n]*<a href=/g) || []).length;
    if (clocks !== sources) { say(`${n} has ${clocks} clock${clocks === 1 ? '' : 's'} and ${sources} with a link to where the times are written.`); bad++; }
  }
  if (!bad) ok('No address is shown that does not exist, and every clock links to where its times are written.');
}

console.log(failed ? '\nThe quick round FAILED.' : '\nThe quick round passed.');
process.exit(failed ? 1 : 0);
