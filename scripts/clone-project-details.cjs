const fs = require('fs');
const path = require('path');

const ROOT = 'https://www.bpco.kr';
const OUT = path.resolve('public', 'bpco-mirror');
const DATA = path.join(OUT, 'data', 'portfolio.json');
const DETAIL_DIR = path.join(OUT, 'projects');
const seen = new Set();

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function localPathFromUrlPath(urlPath) {
  const clean = urlPath.replace(/^\/+/, '').split('?')[0];
  return path.join(OUT, clean);
}

function parseImageQueryUrl(raw) {
  try {
    const u = new URL(raw, ROOT);
    if (u.pathname !== '/_next/image') return null;
    const target = u.searchParams.get('url');
    if (!target) return null;
    return decodeURIComponent(target);
  } catch {
    return null;
  }
}

function mapRemoteImageToLocal(remote) {
  try {
    const u = new URL(remote);
    if (u.pathname.startsWith('/img/')) return '/bpco-mirror' + u.pathname;
    if (u.pathname.startsWith('/_next/')) return '/bpco-mirror' + u.pathname;
    return '/bpco-mirror/external' + u.pathname;
  } catch {
    return remote;
  }
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`Fetch failed ${res.status}: ${url}`);
  return res.text();
}

async function fetchBuffer(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`Fetch failed ${res.status}: ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

function rewriteHtml(html) {
  let out = html;

  out = out.replace(/https:\/\/www\.bpco\.kr\//g, '/bpco-mirror/');
  out = out.replace(/(["'])\/_next\//g, '$1/bpco-mirror/_next/');
  out = out.replace(/(["'])\/img\//g, '$1/bpco-mirror/img/');
  out = out.replace(/(["'])\/fonts\//g, '$1/bpco-mirror/fonts/');
  out = out.replace(/(["'])\/favicon\//g, '$1/bpco-mirror/favicon/');
  out = out.replace(/(["'])\/favicon\.ico/g, '$1/bpco-mirror/favicon.ico');

  out = out.replace(/href="\/"/g, 'href="/bpco-mirror/index.html"');
  out = out.replace(/href="\/project"/g, 'href="/bpco-mirror/project.html"');
  out = out.replace(/href="\/projects"/g, 'href="/bpco-mirror/project.html"');
  out = out.replace(/href="\/contact"/g, 'href="/bpco-mirror/contact.html"');

  out = out.replace(/\/bpco-mirror\/bpco-mirror\//g, '/bpco-mirror/');

  return out;
}

function extractAssetUrls(html) {
  const urls = new Set();
  const patterns = [
    /(?:src|href)="(\/[^"#]+)"/g,
    /(?:srcSet|imagesrcset)="([^"]+)"/gi,
    /url\((?:'|")?(\/[^)"']+)(?:'|")?\)/g,
  ];

  for (const re of patterns) {
    let m;
    while ((m = re.exec(html)) !== null) {
      const val = m[1];
      if (!val) continue;
      if (re === patterns[1]) {
        val.split(',').forEach(part => {
          const p = part.trim().split(' ')[0];
          if (p && p.startsWith('/')) urls.add(p);
        });
      } else {
        if (val.startsWith('/')) urls.add(val);
      }
    }
  }

  return [...urls].map(u => u.split('#')[0]);
}

async function downloadAsset(assetPath) {
  const base = assetPath.split('?')[0];
  if (seen.has(base)) return;
  seen.add(base);

  const remote = `${ROOT}${assetPath}`;
  const local = localPathFromUrlPath(assetPath);
  ensureDir(local);

  const data = await fetchBuffer(remote);
  fs.writeFileSync(local, data);
}

async function downloadRemoteImage(remoteUrl) {
  const localUrl = mapRemoteImageToLocal(remoteUrl);
  if (!localUrl.startsWith('/bpco-mirror/')) return localUrl;

  const localFs = path.join(OUT, localUrl.replace('/bpco-mirror/', ''));
  if (fs.existsSync(localFs)) return localUrl;

  ensureDir(localFs);

  try {
    const data = await fetchBuffer(remoteUrl);
    fs.writeFileSync(localFs, data);
    return localUrl;
  } catch {
    const proxy = `${ROOT}/_next/image?url=${encodeURIComponent(remoteUrl)}&w=3840&q=100`;
    const data = await fetchBuffer(proxy);
    fs.writeFileSync(localFs, data);
    return localUrl;
  }
}

async function main() {
  fs.mkdirSync(DETAIL_DIR, { recursive: true });

  const portfolio = JSON.parse(fs.readFileSync(DATA, 'utf8'));
  const ids = [...new Set(portfolio.map(p => p.id).filter(Boolean))];

  for (const id of ids) {
    const route = `/projects/${id}`;
    const sourceHtml = await fetchText(`${ROOT}${route}`);

    let html = rewriteHtml(sourceHtml);

    const imageQueryRe = /\/_next\/image\?url=[^"'\s>]+/g;
    const matches = html.match(imageQueryRe) || [];
    for (const m of matches) {
      const decoded = parseImageQueryUrl(m);
      if (!decoded || !/^https?:\/\//.test(decoded)) continue;
      const local = await downloadRemoteImage(decoded);
      html = html.split(m).join(local);
    }

    const outFile = path.join(DETAIL_DIR, `${id}.html`);
    fs.writeFileSync(outFile, html, 'utf8');

    const assets = extractAssetUrls(sourceHtml).filter(u => {
      const clean = u.split('?')[0];
      return clean.startsWith('/_next/') || clean.startsWith('/img/') || clean.startsWith('/fonts/') || clean.startsWith('/favicon/') || clean === '/favicon.ico' || /\.(css|js|png|jpe?g|webp|svg|woff2?|json)$/i.test(clean);
    });

    for (const asset of assets) {
      try {
        await downloadAsset(asset);
      } catch {}
    }

    process.stdout.write(`done ${id}\n`);
  }

  process.stdout.write(`detail pages done: ${ids.length}\n`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
