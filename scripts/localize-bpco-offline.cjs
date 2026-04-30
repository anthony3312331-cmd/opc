const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const MIRROR = path.join(ROOT, 'public', 'bpco-mirror');
const CHUNKS = path.join(MIRROR, '_next', 'static', 'chunks');
const DATA_DIR = path.join(MIRROR, 'data');

const PRISMIC_ENDPOINT = 'https://btco.cdn.prismic.io/api/v2';
const PRISMIC_TOKEN = 'MC5aVjhBNkJBQUFDUUF4RVh3.A--_vWnvv73vv70o77-977-9L10877-977-977-9Ou-_vTV9GO-_ve-_vTrvv70hEe-_ve-_ve-_ve-_ve-_ve-_vXQ';
const TYPES = ['portfolio', 'other_projec'];

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function walkFiles(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkFiles(p));
    else out.push(p);
  }
  return out;
}

function fixHtmlFiles() {
  const htmlFiles = fs
    .readdirSync(MIRROR)
    .filter(n => n.endsWith('.html'))
    .map(n => path.join(MIRROR, n));

  for (const file of htmlFiles) {
    let html = fs.readFileSync(file, 'utf8');
    html = html.replace(/\/bpco-mirror\/bpco-mirror\//g, '/bpco-mirror/');
    html = html.replace(/\/_next\/image\?url=%2Fimg%2Fmain_c\.webp[^"'\s>]*/g, '/bpco-mirror/img/main_c.webp');
    html = html.replace(/\/_next\/image\?url=%2Fimg%2Fmain_s\.webp[^"'\s>]*/g, '/bpco-mirror/img/main_s.webp');
    html = html.replace(/href="\/project"/g, 'href="/bpco-mirror/project.html"');
    html = html.replace(/href="\/projects"/g, 'href="/bpco-mirror/project.html"');
    html = html.replace(/href="\/contact"/g, 'href="/bpco-mirror/contact.html"');
    html = html.replace(/href="\/"/g, 'href="/bpco-mirror/index.html"');
    fs.writeFileSync(file, html, 'utf8');
  }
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
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === 'string' && /^https?:\/\//.test(v) && /\.(png|jpg|jpeg|webp|svg|gif)(\?|$)/i.test(v)) {
        out.add(v);
      }
      if ((k === 'url' || k.endsWith('_url')) && typeof v === 'string' && /^https?:\/\//.test(v)) {
        out.add(v);
      }
      findImageUrls(v, out);
    }
  }
  return out;
}

function mapRemoteToLocal(url) {
  try {
    const u = new URL(url);
    if (u.pathname.startsWith('/img/')) return '/bpco-mirror' + u.pathname;
    if (u.pathname.startsWith('/_next/')) return '/bpco-mirror' + u.pathname;
    return '/bpco-mirror/external' + u.pathname;
  } catch {
    return url;
  }
}

function rewriteDataImageUrls(value) {
  if (Array.isArray(value)) return value.map(rewriteDataImageUrls);
  if (!value || typeof value !== 'object') return value;
  const out = {};
  for (const [k, v] of Object.entries(value)) {
    if (typeof v === 'string' && /^https?:\/\//.test(v) && /bpco\.kr|prismic\.io/.test(v)) {
      out[k] = mapRemoteToLocal(v);
    } else {
      out[k] = rewriteDataImageUrls(v);
    }
  }
  return out;
}

async function downloadPrismicData() {
  ensureDir(DATA_DIR);
  const api = await fetchJson(`${PRISMIC_ENDPOINT}?access_token=${encodeURIComponent(PRISMIC_TOKEN)}`);
  const ref = api.refs && api.refs[0] && api.refs[0].ref;
  if (!ref) throw new Error('Prismic ref missing');

  for (const type of TYPES) {
    const q = encodeURIComponent(`[[at(document.type,"${type}")]]`);
    const url = `${PRISMIC_ENDPOINT}/documents/search?ref=${encodeURIComponent(ref)}&q=${q}&pageSize=100&access_token=${encodeURIComponent(PRISMIC_TOKEN)}`;
    const json = await fetchJson(url);
    const results = rewriteDataImageUrls(json.results || []);
    fs.writeFileSync(path.join(DATA_DIR, `${type}.json`), JSON.stringify(results, null, 2), 'utf8');
    process.stdout.write(`Saved data/${type}.json (${results.length})\n`);

    const imageUrls = [...findImageUrls(json.results || [])];
    for (const remote of imageUrls) {
      try {
        const u = new URL(remote);
        let target;
        if (u.pathname.startsWith('/img/')) {
          target = path.join(MIRROR, u.pathname.replace(/^\//, ''));
        } else if (u.pathname.startsWith('/_next/')) {
          target = path.join(MIRROR, u.pathname.replace(/^\//, ''));
        } else {
          target = path.join(MIRROR, 'external', u.pathname.replace(/^\//, ''));
        }
        ensureDir(path.dirname(target));
        if (fs.existsSync(target)) continue;
        const buf = await fetchBuffer(remote);
        fs.writeFileSync(target, buf);
      } catch (err) {
        process.stdout.write(`Skip image ${remote}: ${err.message}\n`);
      }
    }
  }
}

function patchChunkFiles() {
  const files = walkFiles(CHUNKS).filter(f => f.endsWith('.js'));

  for (const file of files) {
    let text = fs.readFileSync(file, 'utf8');
    let changed = false;

    text = text.replace(
      /fetchTypeData=async\s*([A-Za-z_$][\w$]*)=>\{let\s+[A-Za-z_$][\w$]*=prismic_createClient\(\),\s*[A-Za-z_$][\w$]*=await\s+[A-Za-z_$][\w$]*\.getAllByType\(\1\);return\s+[A-Za-z_$][\w$]*\}/g,
      (_m, arg) => {
        changed = true;
        return `fetchTypeData=async ${arg}=>{let r=await fetch('/bpco-mirror/data/'+${arg}+'.json',{cache:'force-cache'});if(!r.ok)return[];return await r.json()}`;
      }
    );

    text = text.replace(
      /sendContactEmail=async\s*([A-Za-z_$][\w$]*)=>\{let\s+[A-Za-z_$][\w$]*=await fetch\("\/api\/contact",\{method:"POST",body:JSON\.stringify\(\1\),headers:\{"Content-Type":"application\/json"\}\}\),\s*[A-Za-z_$][\w$]*=await\s+[A-Za-z_$][\w$]*\.json\(\);if\([A-Za-z_$][\w$]*\.ok\)[\s\S]*?return\s+[A-Za-z_$][\w$]*\}/g,
      (_m, arg) => {
        changed = true;
        return `sendContactEmail=async ${arg}=>{document.querySelector('.submit_bt')&&document.querySelector('.submit_bt').classList.remove('loading');alert('Message saved in local mirror mode.');return{ok:!0,local:!0,data:${arg}}}`;
      }
    );

    if (changed) {
      fs.writeFileSync(file, text, 'utf8');
      process.stdout.write(`Patched ${path.relative(ROOT, file)}\n`);
    }
  }
}

(async () => {
  fixHtmlFiles();
  await downloadPrismicData();
  patchChunkFiles();
  process.stdout.write('Localization complete.\n');
})().catch(err => {
  console.error(err);
  process.exit(1);
});
