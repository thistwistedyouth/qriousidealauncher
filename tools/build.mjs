#!/usr/bin/env node
// The small build. It turns the words in content/ and the look in look/ into the site, in site/.
// Plain Node, nothing to install. Run it: node tools/build.mjs
// How the words are written is in docs/WORDS.md.
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = join(ROOT, 'content');
const OUT = join(ROOT, 'site');
const COLOURS = ['coral', 'sky', 'yellow', 'lilac', 'pink', 'turquoise', 'orange', 'green'];

function stop(message) {
  console.error('THE BUILD STOPPED: ' + message);
  process.exit(1);
}

// ---- Reading a words file: "key: value" lines, a blank line, then the body.
function readWords(file) {
  const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const lines = text.split('\n');
  const head = {};
  let i = 0;
  for (; i < lines.length; i++) {
    if (lines[i].trim() === '') break;
    const at = lines[i].indexOf(': ');
    if (at < 1) stop(`${file}: the line "${lines[i]}" at the top is not "key: value".`);
    head[lines[i].slice(0, at).trim().toLowerCase()] = lines[i].slice(at + 2).trim();
  }
  return { head, body: lines.slice(i + 1), file };
}

const site = readWords(join(CONTENT, 'site.md'));
const isYes = (key) => String(site.head[key] || '').trim().toLowerCase() === 'yes';
const FACTS = {
  'the podcast is taking guests': isYes('the podcast is taking guests'),
  'the mailbox exists': isYes('the mailbox exists'),
};
FACTS['applying is open'] = FACTS['the podcast is taking guests'] && FACTS['the mailbox exists'];
const ADDRESS = (site.head.address || '').replace(/\/$/, '');
if (!ADDRESS) stop('content/site.md has no "address:" line.');

// ---- [if a fact] ... [otherwise] ... [end]: keep only the lines that are true today.
function keepWhatIsTrue(lines, file) {
  const out = [];
  const open = []; // each: { kind: 'if' | 'clock', showing, parentShowing }
  const showing = () => open.every((b) => b.kind !== 'if' || b.showing);
  for (const line of lines) {
    const t = line.trim();
    const cond = t.match(/^\[if (.+)\]$/i);
    if (cond) {
      const fact = cond[1].trim().toLowerCase();
      if (!(fact in FACTS)) stop(`${file}: "[if ${cond[1]}]" is not a fact this site knows. It knows: ${Object.keys(FACTS).join('; ')}.`);
      open.push({ kind: 'if', parentShowing: showing(), showing: FACTS[fact] });
      continue;
    }
    if (/^\[otherwise\]$/i.test(t)) {
      const top = open[open.length - 1];
      if (!top || top.kind !== 'if') stop(`${file}: "[otherwise]" with no "[if ...]" before it.`);
      top.showing = !top.showing;
      continue;
    }
    if (/^\[clock: .+\]$/i.test(t)) {
      open.push({ kind: 'clock' });
      if (showing()) out.push(line);
      continue;
    }
    if (/^\[end\]$/i.test(t)) {
      const top = open.pop();
      if (!top) stop(`${file}: "[end]" with nothing open before it.`);
      if (top.kind === 'clock' && showing()) out.push(line);
      continue;
    }
    if (showing()) out.push(line);
  }
  if (open.length) stop(`${file}: an "[if ...]" or a "[clock: ...]" has no "[end]".`);
  return out;
}

// ---- Words inside a line: **bold**, [a link](where it goes), {address}.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function inline(text, file) {
  if (text.includes('{address}')) {
    if (!FACTS['the mailbox exists']) stop(`${file}: the address is written where it would show, and content/site.md does not say the mailbox exists.`);
    text = text.replaceAll('{address}', site.head.mailbox || stop('content/site.md has no "mailbox:" line.'));
  }
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
}
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ---- The body: sections that start with "## ", and the blocks inside them.
function sections(lines, file) {
  const out = [];
  let now = null;
  for (const line of keepWhatIsTrue(lines, file)) {
    const h = line.match(/^## (.+?)(?:\s*\{#([a-z0-9-]+)\})?\s*$/);
    if (h) {
      now = { title: h[1].trim(), id: h[2] || slug(h[1]), lines: [] };
      out.push(now);
    } else if (now) {
      now.lines.push(line);
    } else if (line.trim() !== '') {
      stop(`${file}: the body has words before its first "## " heading: "${line}".`);
    }
  }
  return out;
}

function clock(label, rows, file) {
  const items = [];
  let from = '';
  for (const row of rows) {
    if (row.trim() === '') continue;
    const src = row.match(/^from: (.+)$/i);
    if (src) { from = src[1]; continue; }
    const m = row.match(/^(\d\d:\d\d) (.+)$/);
    if (!m) stop(`${file}: in the clock "${label}", the line "${row}" is not "HH:MM what happened".`);
    items.push(m);
  }
  if (!items.length) stop(`${file}: the clock "${label}" has no times.`);
  if (!from) stop(`${file}: the clock "${label}" has no "from:" line. Every time on the site says where it is written.`);
  const lis = items.map((m, i) => `<li${i === items.length - 1 ? ' class="live"' : ''}><time>${m[1]}</time><span>${inline(m[2], file)}</span></li>`).join('\n');
  return `<div class="clock">\n<h3>${inline(label, file)}</h3>\n<ol class="log" aria-label="${esc(label)}, by the clock">\n${lis}\n</ol>\n<p class="source">${inline(from, file)}</p>\n</div>`;
}

// ---- A picture in the body: ![words for someone who cannot see it](a-file.jpg) then, if wanted, a caption.
function pictureSize(path) {
  const b = readFileSync(path);
  if (b.slice(1, 4).toString() === 'PNG') return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  if (b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i < b.length - 9;) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  return null;
}
function figure(alt, name, caption, file) {
  const path = join(CONTENT, 'pictures', name);
  if (!existsSync(path)) stop(`${file}: the picture ${name} is not in content/pictures/.`);
  const size = pictureSize(path);
  const dims = size ? ` width="${size.w}" height="${size.h}"` : '';
  const cls = /-phone\./.test(name) ? 'shot phone' : 'shot';
  return `<figure class="${cls}"><img src="/pictures/${esc(name)}" alt="${esc(alt)}"${dims} loading="lazy">${caption ? `<figcaption>${inline(caption, file)}</figcaption>` : ''}</figure>`;
}

function blocks(lines, file, projects) {
  const out = []; // each: { kind, html }
  let para = [];
  let list = null; // { kind: 'ul' | 'ol', items }
  const flush = () => {
    if (para.length) { out.push({ kind: 'p', html: `<p>${inline(para.join(' '), file)}</p>` }); para = []; }
    if (list) {
      const cls = list.kind === 'ol' ? ' class="steps"' : '';
      out.push({ kind: list.kind, html: `<${list.kind}${cls}>\n${list.items.map((x) => `<li>${inline(x, file)}</li>`).join('\n')}\n</${list.kind}>` });
      list = null;
    }
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const t = line.trim();
    if (t === '') { flush(); continue; }
    const c = t.match(/^\[clock: (.+)\]$/i);
    if (c) {
      flush();
      const rows = [];
      for (i++; i < lines.length && !/^\[end\]$/i.test(lines[i].trim()); i++) rows.push(lines[i].trim());
      out.push({ kind: 'clock', html: clock(c[1], rows, file) });
      continue;
    }
    const pic = t.match(/^!\[([^\]]+)\]\(([^)\s]+)\)\s*(.*)$/);
    if (pic) { flush(); out.push({ kind: 'pic', html: figure(pic[1], pic[2], pic[3], file) }); continue; }
    if (/^\[the projects\]$/i.test(t)) { flush(); out.push({ kind: 'made', html: madeList(projects) }); continue; }
    if (t.startsWith('### ')) { flush(); out.push({ kind: 'h3', html: `<h3>${inline(t.slice(4), file)}</h3>` }); continue; }
    if (t.startsWith('=> ')) {
      flush();
      const m = t.match(/^=> \[([^\]]+)\]\(([^)\s]+)\)$/);
      if (!m) stop(`${file}: "${t}" is not "=> [the words on the key](where it goes)".`);
      out.push({ kind: 'key', html: `<p><a class="key" href="${esc(m[2])}">${esc(m[1])}</a></p>` });
      continue;
    }
    if (t.startsWith('> ')) { flush(); out.push({ kind: 'ask', html: `<p class="ask">${inline(t.slice(2), file)}</p>` }); continue; }
    const li = t.match(/^(-|\d+\.) (.+)$/);
    if (li) {
      const kind = li[1] === '-' ? 'ul' : 'ol';
      if (para.length || (list && list.kind !== kind)) flush();
      if (!list) list = { kind, items: [] };
      list.items.push(li[2]);
      continue;
    }
    if (list) flush();
    para.push(t);
  }
  flush();
  // Clocks that follow one another stand side by side, and so do pictures.
  const merged = [];
  for (const b of out) {
    const last = merged[merged.length - 1];
    if (b.kind === 'clock' && last && last.kind === 'clocks') last.parts.push(b.html);
    else if (b.kind === 'clock') merged.push({ kind: 'clocks', parts: [b.html] });
    else if (b.kind === 'pic' && last && last.kind === 'shots') last.parts.push(b.html);
    else if (b.kind === 'pic') merged.push({ kind: 'shots', parts: [b.html] });
    else merged.push(b);
  }
  return merged.map((b) => (b.kind === 'clocks' ? `<div class="clocks">\n${b.parts.join('\n')}\n</div>` : b.kind === 'shots' ? `<div class="shots n${b.parts.length}">\n${b.parts.join('\n')}\n</div>` : b.html)).join('\n');
}

const section = (s, file, projects) =>
  `<section id="${s.id}" aria-labelledby="${s.id}-title">\n<h2 id="${s.id}-title">${inline(s.title, file)}</h2>\n${blocks(s.lines, file, projects)}\n</section>`;

// ---- The projects: one file each in content/projects/, in the order of their numbers.
function readProjects() {
  const dir = join(CONTENT, 'projects');
  return readdirSync(dir).filter((f) => f.endsWith('.md')).sort().map((f, i) => {
    const w = readWords(join(dir, f));
    for (const key of ['name', 'link', 'colour', 'line', 'made']) if (!w.head[key]) stop(`content/projects/${f} has no "${key}:" line.`);
    if (!COLOURS.includes(w.head.colour)) stop(`content/projects/${f}: the colour "${w.head.colour}" is not one of: ${COLOURS.join(', ')}.`);
    const secs = sections(w.body, `content/projects/${f}`);
    const id = f.replace(/^\d+-/, '').replace(/\.md$/, '');
    if (w.head.picture && !w.head['picture words']) stop(`content/projects/${f} has a picture and no "picture words:" for someone who cannot see it.`);
    if (w.head.picture && !existsSync(join(CONTENT, 'pictures', w.head.picture))) stop(`content/projects/${f}: the picture ${w.head.picture} is not in content/pictures/.`);
    return { ...w.head, id, number: i + 1, sections: secs, file: `content/projects/${f}`, where: secs.length ? `/${id}/` : w.head.link };
  });
}

function frames(projects, ninth, file, label) {
  const lis = projects.map((p) => {
    const pic = p.picture ? `<img src="/pictures/${esc(p.picture)}" alt="${esc(p['picture words'])}" loading="lazy">` : `<span class="no" aria-hidden="true">${p.number}</span>`;
    return `<li><a class="frame on-${p.colour}" href="${esc(p.where)}">${pic}<span class="words"><b>${esc(p.name)}</b><span>${inline(p.line, p.file)}</span></span></a></li>`;
  });
  const mic = FACTS['applying is open']
    ? '<svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"></rect><path d="M5 11a7 7 0 0 0 14 0"></path><path d="M12 18v4"></path><path d="M8 22h8"></path></svg>'
    : `<span class="no" aria-hidden="true">${projects.length + 1}</span>`;
  const words = ninth.lines.filter((l) => l.trim() !== '').join(' ');
  lis.push(`<li class="yours"><a class="frame yours" href="/your-idea/">${mic}<span class="words"><b>${inline(ninth.title, file)}</b><span>${inline(words, file)}</span></span></a></li>`);
  return `<ol class="frames" aria-label="${esc(label)}">\n${lis.join('\n')}\n</ol>`;
}

function madeList(projects) {
  return `<ul class="made">\n${projects.map((p) => `<li><a href="${esc(p.where)}">${esc(p.name)}</a><span>${inline(p.made, p.file)}</span></li>`).join('\n')}\n</ul>`;
}

// The foot of a project's page: the one made before it and the one made after it.
function pager(p, projects) {
  const before = projects[p.number - 2];
  const after = projects[p.number];
  const link = (q, lead) => `<a href="${esc(q.where)}"><span>${lead}</span><b>${esc(q.name)}</b></a>`;
  return `<nav class="pager" aria-label="The other projects">\n${before ? link(before, 'Made before it') : '<span></span>'}\n${after ? link(after, 'Made after it') : '<span></span>'}\n</nav>`;
}

// ---- The frame every page wears.
const siteParts = Object.fromEntries(sections(site.body, 'content/site.md').map((s) => [s.id, s]));
if (!siteParts.menu || !siteParts.foot) stop('content/site.md needs a "## Menu" and a "## Foot".');
const css = readFileSync(join(ROOT, 'look', 'style.css'));
const BUILD = process.env.GITHUB_SHA || 'not-stamped';
// The styles' address carries a mark that changes when the styles do, so a browser that kept the old look fetches the new one.
const CSS_MARK = createHash('sha256').update(css).digest('hex').slice(0, 8);

function frame({ path, title, description, shareTitle, shareWords, main }) {
  const menu = siteParts.menu.lines.map((l) => l.trim().match(/^- \[([^\]]+)\]\(([^)\s]+)\)$/)).filter(Boolean)
    .map((m) => `<a href="${esc(path === '/' ? m[2].replace(/^\/#/, '#') : m[2])}">${esc(m[1])}</a>`).join('\n');
  const foot = blocks(siteParts.foot.lines, 'content/site.md', []);
  const share = site.head['share picture'];
  const shareTags = share ? `
<meta property="og:image" content="${ADDRESS}/pictures/${esc(share)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(site.head['share picture words'] || stop('content/site.md has a share picture and no "share picture words:".'))}">
<meta name="twitter:card" content="summary_large_image">` : '';
  const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${ADDRESS}${path}">
<meta property="og:title" content="${esc(shareTitle || title)}">
<meta property="og:description" content="${esc(shareWords || description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${ADDRESS}${path}">${shareTags}
<meta name="build" content="${BUILD}">
<meta name="theme-color" content="#ffffff">
<link rel="stylesheet" href="/style.css?v=${CSS_MARK}">
</head>
<body>
<a class="skip" href="#main">${esc(site.head.skip || 'Skip to the words')}</a>

<header class="top">
<a class="name" href="/">${esc(site.head.name)}</a>
<nav aria-label="Main">
${menu}
</nav>
</header>

<main id="main">
${main}
</main>

<footer class="foot">
${foot}
</footer>
</body>
</html>
`;
  // The foot says what the page weighs: its words, its styles and the pictures it shows.
  let weight = Buffer.byteLength(html) + css.length;
  for (const m of html.matchAll(/<img[^>]+src="\/pictures\/([^"]+)"/g)) weight += readFileSync(join(CONTENT, 'pictures', m[1])).length;
  return { path, html: html.replace('{weight}', String(Math.max(1, Math.round(weight / 1024)))), weight };
}

// ---- The pages.
const projects = readProjects();
const pages = [];

// The front page: the first screen is look B's, then the sections of content/front.md in their order.
{
  const file = 'content/front.md';
  const w = readWords(join(CONTENT, 'front.md'));
  const secs = sections(w.body, file);
  const take = (id) => secs.find((s) => s.id === id) || stop(`${file} needs a section marked {#${id}}.`);
  const invitation = take('invitation');
  const ninth = take('ninth');
  for (const key of ['title', 'description', 'headline', 'lead', 'frames words']) if (!w.head[key]) stop(`${file} has no "${key}:" line.`);
  const first = `<section class="sheet" aria-labelledby="top-title">
<div class="pitch">
<h1 id="top-title">${inline(w.head.headline, file)}</h1>
<p class="lead">${inline(w.head.lead, file)}</p>
<div class="invite">
<h2>${inline(invitation.title, file)}</h2>
${blocks(invitation.lines, file, projects)}
</div>
</div>
${frames(projects, ninth, file, w.head['frames words'])}
</section>`;
  const rest = secs.filter((s) => s !== invitation && s !== ninth).map((s) => section(s, file, projects)).join('\n\n');
  pages.push(frame({ path: '/', title: w.head.title, description: w.head.description, shareTitle: w.head['share title'], shareWords: w.head['share words'], main: `${first}\n\n${rest}` }));
}

// A page for each project whose file has a body. Until it has one, its frame links to the live site.
for (const p of projects.filter((x) => x.sections.length)) {
  const main = `<article class="page">
<p class="crumb"><a href="/#launched">Launched</a></p>
<h1>${esc(p.name)}</h1>
<p class="lead">${inline(p.line, p.file)}</p>
<p><a class="key" href="${esc(p.link)}">Open ${esc(p.name)}</a></p>
${p.sections.map((s) => section(s, p.file, projects)).join('\n\n')}
${pager(p, projects)}
</article>`;
  pages.push(frame({ path: `/${p.id}/`, title: `${p.name}: ${site.head.name}`, description: p.description || p.line, main }));
}

// Every other file in content/ is a page of its own, at /its-name/.
for (const f of readdirSync(CONTENT).filter((x) => x.endsWith('.md') && !['site.md', 'front.md'].includes(x)).sort()) {
  const file = `content/${f}`;
  const w = readWords(join(CONTENT, f));
  for (const key of ['title', 'description']) if (!w.head[key]) stop(`${file} has no "${key}:" line.`);
  const id = f.replace(/\.md$/, '');
  if (projects.some((p) => p.id === id)) stop(`${file} has the same name as a project.`);
  const main = `<article class="page">
<h1>${inline(w.head.headline || w.head.title, file)}</h1>
${w.head.lead ? `<p class="lead">${inline(w.head.lead, file)}</p>` : ''}
${sections(w.body, file).map((s) => section(s, file, projects)).join('\n\n')}
</article>`;
  pages.push(frame({ path: `/${id}/`, title: `${w.head.title}: ${site.head.name}`, description: w.head.description, shareTitle: w.head['share title'], shareWords: w.head['share words'], main }));
}

// ---- Write site/.
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const p of pages) {
  const dir = join(OUT, p.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), p.html);
}
writeFileSync(join(OUT, 'style.css'), css);
for (const f of readdirSync(join(ROOT, 'static'))) copyFileSync(join(ROOT, 'static', f), join(OUT, f));
const pics = join(CONTENT, 'pictures');
if (existsSync(pics) && readdirSync(pics).length) {
  mkdirSync(join(OUT, 'pictures'), { recursive: true });
  for (const f of readdirSync(pics)) copyFileSync(join(pics, f), join(OUT, 'pictures', f));
}
for (const p of pages) console.log(`BUILT  ${p.path}  about ${Math.max(1, Math.round(p.weight / 1024))} kilobytes`);
console.log(`The podcast is taking guests: ${FACTS['the podcast is taking guests'] ? 'yes' : 'not yet'}. The mailbox exists: ${FACTS['the mailbox exists'] ? 'yes' : 'not yet'}.`);
