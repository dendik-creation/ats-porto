import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { sep } from 'node:path';

const origin = 'https://www.dendikcreation.dev';
const apex = 'dendikcreation.dev';
const client = new URL('../dist/client/', import.meta.url);
const dist = existsSync(new URL('index.html', client)) ? client : new URL('../dist/', import.meta.url);
const read = (path) => readFileSync(new URL(path.replace(/^\//, ''), dist), 'utf8');
const parseTags = (html, element) => [...html.matchAll(new RegExp(`<${element}\\b[^>]*>`, 'gi'))]
  .map(([tag]) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)]
    .map(([, name, value]) => [name, value.replaceAll('&amp;', '&')])));
const text = (document, element) => [...document.matchAll(new RegExp(`<${element}>([^<]*)</${element}>`, 'g'))]
  .map(([, value]) => value.trim());

const documents = new Map(readdirSync(dist, { recursive: true })
  .map((file) => file.split(sep).join('/'))
  .filter((file) => file.endsWith('.html'))
  .map((file) => [`/${file.replace(/index\.html$/, '')}`, read(file)]));
const notFound = documents.get('/404.html');
assert.ok(notFound?.includes('name="robots" content="noindex"'), '404 must be noindex');
assert.ok(!parseTags(notFound, 'link').some((link) => link.rel === 'canonical'), '404 has a canonical');
documents.delete('/404.html');

function destination(href, page, { fragment = false, absolute = false } = {}) {
  const url = absolute ? new URL(href) : new URL(href, origin + page);
  assert.ok(![apex, 'localhost', '127.0.0.1', '[::1]'].includes(url.hostname) && !url.hostname.endsWith('.vercel.app'),
    `${page}: non-production site URL ${href}`);
  if (url.hostname !== new URL(origin).hostname) return;
  assert.equal(url.origin, origin, `${page}: ${href} must use HTTPS`);
  const target = documents.get(url.pathname);
  if (!target) {
    const file = new URL(`.${url.pathname}`, dist);
    assert.ok(existsSync(file) && statSync(file).isFile() && !url.pathname.endsWith('.html'), `${page}: missing or noncanonical destination ${href}`);
  } else if (fragment && url.hash) {
    const id = decodeURIComponent(url.hash.slice(1));
    assert.ok(target.includes(`id="${id}"`), `${page}: missing fragment in ${href}`);
  }
  return url.pathname;
}

function validateSchema(value, path) {
  if (Array.isArray(value)) {
    for (const item of value) validateSchema(item, path);
  } else if (value && typeof value === 'object') {
    for (const item of Object.values(value)) validateSchema(item, path);
  } else if (typeof value === 'string' && /^https?:\/\//.test(value)) {
    destination(value, path, { absolute: true });
  }
}

const uniqueTitles = new Set();
const uniqueDescriptions = new Set();
const certifications = new Set();
const alternates = new Map();
const edges = new Map();
for (const [path, html] of documents) {
  const url = origin + path;
  const locale = path.startsWith('/id/') ? 'id' : 'en';
  const links = parseTags(html, 'link');
  const meta = parseTags(html, 'meta');
  const checkMeta = (name) => {
    const tags = meta.filter((tag) => tag.name === name || tag.property === name);
    assert.equal(tags.length, 1, `${path}: expected one ${name}`);
    assert.ok(tags[0].content?.trim(), `${path}: empty ${name}`);
    return tags[0].content;
  };

  assert.deepEqual(links.filter((link) => link.rel === 'canonical').map((link) => link.href), [url], path);
  assert.equal(parseTags(html, 'html')[0]?.lang, locale, `${path}: wrong html lang`);
  assert.match(html, /<main id="main"[^>]*>[\s\S]*?<h1\b[^>]*>[\s\S]*?<\/h1>/, `${path}: missing initial main content`);
  assert.doesNotMatch(meta.filter((tag) => ['robots', 'googlebot', 'bingbot'].includes(tag.name))
    .map((tag) => tag.content).join(' '), /\b(noindex|nofollow|none)\b/i, path);
  const titles = text(html.split('</head>')[0], 'title');
  assert.ok(titles.length === 1 && titles[0], `${path}: missing or duplicate title tag`);
  assert.ok(!uniqueTitles.has(titles[0]), `${path}: reused title ${titles[0]}`);
  uniqueTitles.add(titles[0]);
  const description = checkMeta('description');
  assert.ok(!uniqueDescriptions.has(description), `${path}: reused meta description`);
  uniqueDescriptions.add(description);

  const localized = links.filter((link) => link.hreflang);
  const enPath = path.replace(/^\/id\//, '/');
  const idPath = `/id${enPath}`;
  const expected = documents.has(enPath) && documents.has(idPath)
    ? { en: origin + enPath, id: origin + idPath, 'x-default': origin + enPath }
    : {};
  assert.equal(localized.length, Object.keys(expected).length, `${path}: duplicate or missing hreflang`);
  assert.deepEqual(Object.fromEntries(localized.map((link) => [link.hreflang, link.href])), expected, path);
  alternates.set(url, expected);
  assert.deepEqual(links.filter((link) => link.type === 'application/rss+xml').map((link) => link.href),
    [origin + (locale === 'id' ? '/id/rss.xml' : '/rss.xml')], path);

  assert.equal(checkMeta('og:url'), url, path);
  assert.equal(checkMeta('og:locale'), locale === 'id' ? 'id_ID' : 'en_US', path);
  assert.equal(checkMeta('twitter:card'), 'summary_large_image', path);
  for (const name of ['title', 'description', 'image', 'image:alt']) {
    assert.equal(checkMeta(`og:${name}`), checkMeta(`twitter:${name}`), `${path}: inconsistent social ${name}`);
  }
  checkMeta('og:site_name');
  checkMeta('og:type');
  const image = checkMeta('og:image');
  assert.equal(new URL(image).protocol, 'https:', `${path}: social image must use HTTPS`);
  if (destination(image, path, { absolute: true })) {
    for (const axis of ['width', 'height']) assert.ok(Number(checkMeta(`og:image:${axis}`)) > 0, path);
  }
  for (const tag of parseTags(html, 'img')) assert.ok('alt' in tag, `${path}: missing alt for ${tag.src}`);

  const schema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(schema.length, 1, `${path}: expected one JSON-LD graph`);
  const data = JSON.parse(schema[0][1]);
  assert.equal(data['@context'], 'https://schema.org', path);
  validateSchema(data, path);
  if (data.mainEntity?.['@type'] === 'EducationalOccupationalCredential') certifications.add(url);

  const anchors = parseTags(html, 'a').filter((tag) => tag.href).map((tag) => tag.href);
  edges.set(path, anchors.map((href) => destination(href, path, { fragment: true })));
  for (const { href } of links) if (href) destination(href, path);
  for (const { src } of parseTags(html, '(?:img|script)')) if (src) destination(src, path);
}

const reachable = new Set(['/']);
for (const path of reachable) {
  for (const link of edges.get(path)) if (documents.has(link)) reachable.add(link);
}
assert.equal(reachable.size, documents.size, 'Some pages cannot be reached from the homepage');

const sitemap = read('/sitemap.xml');
assert.equal(sitemap, read('/sitemap-index.xml'), 'Sitemap indexes differ');
const entries = text(sitemap, 'loc').flatMap((child) => {
  assert.equal(new URL(child).origin, origin, child);
  const xml = read(destination(child, '/sitemap.xml', { absolute: true }));
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => entry);
});
const urls = entries.flatMap((entry) => text(entry, 'loc'));
assert.deepEqual(urls.sort(), [...documents.keys()].map((path) => origin + path).sort(), 'Sitemap URLs must exactly match indexable pages');
for (const entry of entries) {
  const [url] = text(entry, 'loc');
  const { en, id } = alternates.get(url);
  const expected = en && id ? { en, id } : {};
  const links = parseTags(entry, 'xhtml:link');
  assert.equal(links.length, Object.keys(expected).length, `${url}: wrong sitemap alternate count`);
  assert.deepEqual(Object.fromEntries(links.map((link) => [link.hreflang, link.href])), expected, url);
}
assert.equal(read('/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);

for (const path of ['/rss.xml', '/id/rss.xml']) {
  const rss = read(path);
  const locale = path.startsWith('/id/') ? 'id' : 'en';
  assert.deepEqual(text(rss, 'language'), [locale], path);
  const links = parseTags(rss, 'atom:link');
  assert.deepEqual(links.filter((link) => link.rel === 'self').map((link) => link.href), [origin + path]);
  const channelLinks = [...text(rss, 'link'), ...links.map((link) => link.href)];
  for (const href of channelLinks) {
    assert.equal(new URL(href).origin, origin, href);
    destination(href, path, { fragment: true });
  }
  const items = [...rss.matchAll(/<item>([\s\S]*?)<\/item>/g)];
  const certificationLinks = [];
  for (const [, item] of items) {
    const [link] = text(item, 'link');
    const legacyGuid = `https://${apex}${new URL(link).pathname}`;
    assert.ok(item.includes(`<guid isPermaLink="true">${legacyGuid}</guid>`), `${path}: changed GUID for ${link}`);
    if (certifications.has(link)) certificationLinks.push(link);
  }
  const expectedCertifications = [...certifications].filter((link) =>
    new URL(link).pathname.startsWith('/id/') === (locale === 'id'));
  assert.deepEqual(certificationLinks.sort(), expectedCertifications.sort(), `${path}: missing, duplicate, or wrong-locale certification entries`);
  assert.ok(items.length > 0, `${path}: missing feed items`);
}

const llms = read('/llms.txt');
const llmsLinks = [...llms.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map(([, href]) => href);
assert.equal(new Set(llmsLinks).size, llmsLinks.length, 'Duplicate llms.txt links');
for (const href of llmsLinks) {
  assert.equal(new URL(href).origin, origin, href);
  destination(href, '/llms.txt', { fragment: true });
}
for (const path of ['/', '/id/', '/sitemap.xml', '/rss.xml', '/id/rss.xml']) assert.ok(llmsLinks.includes(origin + path), path);
for (const href of certifications) assert.ok(llmsLinks.includes(href), `/llms.txt: missing ${href}`);

console.log(`SEO validation passed: ${documents.size} indexable pages, ${urls.length} sitemap URLs, 2 RSS feeds, robots.txt and llms.txt.`);
