const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const MIRROR = path.join(ROOT, 'public', 'bpco-mirror');
const PRISMIC_ENDPOINT = 'https://btco.cdn.prismic.io/api/v2';
const PRISMIC_TOKEN = 'MC5aVjhBNkJBQUFDUUF4RVh3.A--_vWnvv73vv70o77-977-9L10877-977-977-9Ou-_vTV9GO-_ve-_vTrvv70hEe-_ve-_ve-_ve-_ve-_ve-_vXQ';
const TYPES = ['portfolio', 'other_projec'];

function ensureDir(p) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.json();
}

async function fetchBuffer(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

function findImageUrls(obj, out = new Set()) {
  if (!obj) return out;
  if (Array.isArray(obj)) {
    for (const item of obj) findImageUrls(item, out);
    return out;
  }
  if (typeof obj === 'object') {
    for (const v of Object.values(obj)) {
      if (typeof v === 'string' && /^https?:\/\//.test(v) && /\.(png|jpg|jpeg|webp|svg|gif)(\?|$)/i.test(v)) out.add(v);
      findImageUrls(v, out);
    }
  }
  return out;
}

function getLocalTarget(remote) {
  const u = new URL(remote);
  if (u.pathname.startsWith('/img/')) return path.join(MIRROR, u.pathname.replace(/^\//, ''));
  if (u.pathname.startsWith('/_next/')) return path.join(MIRROR, u.pathname.replace(/^\//, ''));
  return path.join(MIRROR, 'external', u.pathname.replace(/^\//, ''));
}

function bpcoProxy(remote) {
  return `https://www.bpco.kr/_next/image?url=${encodeURIComponent(remote)}&w=3840&q=100`;
}

(async () => {
  const api = await fetchJson(`${PRISMIC_ENDPOINT}?access_token=${encodeURIComponent(PRISMIC_TOKEN)}`);
  const ref = api.refs && api.refs[0] && api.refs[0].ref;
  if (!ref) throw new Error('Missing ref');

  let ok = 0;
  let fail = 0;

  for (const type of TYPES) {
    const q = encodeURIComponent(`[[at(document.type,"${type}")]]`);
    const url = `${PRISMIC_ENDPOINT}/documents/search?ref=${encodeURIComponent(ref)}&q=${q}&pageSize=100&access_token=${encodeURIComponent(PRISMIC_TOKEN)}`;
    const json = await fetchJson(url);
    const urls = [...findImageUrls(json.results || [])];

    for (const remote of urls) {
      const target = getLocalTarget(remote);
      if (fs.existsSync(target)) continue;
      ensureDir(target);
      try {
        const buf = await fetchBuffer(remote);
        fs.writeFileSync(target, buf);
        ok++;
        continue;
      } catch {}

      try {
        const buf2 = await fetchBuffer(bpcoProxy(remote));
        fs.writeFileSync(target, buf2);
        ok++;
      } catch (err) {
        fail++;
        process.stdout.write(`MISS ${remote} :: ${err.message}\n`);
      }
    }
  }

  process.stdout.write(`done ok=${ok} fail=${fail}\n`);
})();
