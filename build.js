// Membuat sitemap.xml dan robots.txt otomatis dari halaman yang ada
const fs = require('fs'), path = require('path');
const BASE = (process.env.URL || 'https://GANTI-NAMA.netlify.app').replace(/\/$/, '');
const ROOT = path.join(__dirname, 'public');
function find(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? find(p) : e.name === 'index.html' ? [p] : [];
  });
}
const urls = find(ROOT).sort().map(f => {
  const rel = path.relative(ROOT, path.dirname(f)).split(path.sep).join('/');
  const date = fs.statSync(f).mtime.toISOString().slice(0, 10);
  return `  <url><loc>${BASE}/${rel ? rel + '/' : ''}</loc><lastmod>${date}</lastmod></url>`;
});
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`);
const bots = ['GPTBot','ClaudeBot','CCBot','Google-Extended','PerplexityBot','Bytespider'];
fs.writeFileSync(path.join(ROOT, 'robots.txt'),
`# Batasi bot AI
${bots.map(b => 'User-agent: ' + b).join('\n')}
Disallow: /

# Mesin pencari lain diizinkan
User-agent: *
Allow: /

Sitemap: ${BASE}/sitemap.xml
`);
console.log('Dibuat:', urls.length, 'URL untuk', BASE);
