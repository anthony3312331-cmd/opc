const fs = require('fs');
const path = require('path');

const ROOT = 'https://www.bpco.kr';
const OUT = path.resolve('public', 'bpco-mirror');
const PAGES = [
  { name: 'index.html', candidates: ['/', '/home'] },
  { name: 'project.html', candidates: ['/project', '/projects'] },
  { name: 'contact.html', candidates: ['/contact'] },
];

const seen = new Set();

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function toLocalAssetPath(urlPath) {
  const clean = urlPath.replace(/^\/+/, '');
  return path.join(OUT, clean);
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

  return [...urls]
    .map(u => u.split('#')[0])
    .filter(u => !u.startsWith('/api/'));
}

async function fetchWithCandidates(candidates) {
  let lastErr = null;
  for (const c of candidates) {
    const url = `${ROOT}${c}`;
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!res.ok) {
        lastErr = new Error(`Fetch failed ${res.status} ${url}`);
        continue;
      }
      return await res.text();
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}

async function fetchBuffer(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`Fetch failed ${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

async function downloadAsset(assetPath) {
  const key = assetPath.split('?')[0];
  if (seen.has(key)) return;
  seen.add(key);

  const remote = `${ROOT}${assetPath}`;
  const local = toLocalAssetPath(key);
  ensureDir(local);

  const data = await fetchBuffer(remote);
  fs.writeFileSync(local, data);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });

  const queue = new Set();

  for (const page of PAGES) {
    const html = await fetchWithCandidates(page.candidates);
    const rewritten = rewriteHtml(html);
    const filePath = path.join(OUT, page.name);
    fs.writeFileSync(filePath, rewritten, 'utf8');

    extractAssetUrls(html).forEach(u => queue.add(u));
  }

  const assetList = [...queue].filter(u => {
    const clean = u.split('?')[0];
    return (
      clean.startsWith('/_next/') ||
      clean.startsWith('/img/') ||
      clean.startsWith('/fonts/') ||
      clean.startsWith('/favicon/') ||
      clean === '/favicon.ico' ||
      clean.endsWith('.png') ||
      clean.endsWith('.jpg') ||
      clean.endsWith('.jpeg') ||
      clean.endsWith('.webp') ||
      clean.endsWith('.svg') ||
      clean.endsWith('.woff') ||
      clean.endsWith('.woff2') ||
      clean.endsWith('.css') ||
      clean.endsWith('.js') ||
      clean.endsWith('.json')
    );
  });

  for (const asset of assetList) {
    try {
      await downloadAsset(asset);
      process.stdout.write(`Downloaded ${asset}\n`);
    } catch (err) {
      process.stdout.write(`Skip ${asset}: ${err.message}\n`);
    }
  }

  process.stdout.write(`Done. Pages: ${PAGES.length}, Assets attempted: ${assetList.length}\n`);
})();
