// Isi dua baris ini, biarkan bagian lain
const ANGGOTA = 'Natalia Ketzia Angeluna Hormat';  // tambahkan nama lain, pisahkan dengan koma
const VERIFIKASI = '';  // kode "content" dari tag HTML Google Search Console

// Menyusun seluruh website, sitemap.xml, dan robots.txt
const fs = require('fs'), path = require('path');
const BASE = (process.env.URL || 'https://GANTI-NAMA.netlify.app').replace(/\/$/, '');
const ROOT = path.join(__dirname, 'public');
const FILES = {"styles.css": ":root{color-scheme:light dark;--bg:#f3f6ff;--ink:#14204a;--blue:#2742d6;--pop:#ffd23f;--line:#c9d2f2}\n@media(prefers-color-scheme:dark){:root{--bg:#101736;--ink:#eef1ff;--blue:#9fb0ff;--line:#2d3a70}}\n*{box-sizing:border-box}\nbody{margin:0;background:var(--bg);color:var(--ink);font:1.05rem/1.65 Figtree,system-ui,sans-serif}\nheader,main,footer{max-width:52rem;margin:auto;padding:1.25rem}\nheader{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem}\na{color:var(--blue)}\n.brand{font-weight:600;text-decoration:none}\nnav{display:flex;gap:1.25rem}\nnav a{text-decoration:none}\nnav a[aria-current]{border-bottom:3px solid var(--pop)}\nh1,h2{font-family:\"Bricolage Grotesque\",system-ui,sans-serif;line-height:1.1}\nh1{font-size:clamp(2.2rem,7vw,4rem);margin:2rem 0 1rem}\n.hero{padding:2rem 0 3rem}\n.btn{display:inline-block;background:var(--pop);color:#14204a;padding:.8rem 1.4rem;border-radius:2rem;font-weight:600;text-decoration:none}\narticle{border-top:2px solid var(--line);padding:.5rem 0 1rem}\narticle h2{margin-bottom:0}\n.tag{margin:.3rem 0;color:var(--blue)}\nfooter{border-top:2px solid var(--line);margin-top:3rem;font-size:.9rem}\n", "404.html": "<!doctype html><html lang=\"id\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"robots\" content=\"noindex\"><title>Halaman tidak ditemukan</title><link rel=\"stylesheet\" href=\"/styles.css\"></head><body><main><h1>Halaman tidak ditemukan</h1><p><a href=\"/\">Kembali ke beranda</a></p></main></body></html>\n", "index.html": "<!doctype html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Natalia Ketzia | Portofolio Bisnis Digital</title>\n<meta name=\"description\" content=\"Portofolio Natalia Ketzia, mahasiswi Bisnis Digital UNDIKNAS.\">\n<!-- Tempel meta tag verifikasi Google Search Console di bawah baris ini -->\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link href=\"https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;800&family=Figtree:wght@400;600&display=swap\" rel=\"stylesheet\">\n<link rel=\"stylesheet\" href=\"/styles.css\">\n</head>\n<body>\n<header><a class=\"brand\" href=\"/\">Natalia Ketzia</a><nav><a href=\"/\" aria-current=page>Beranda</a><a href=\"/tentang/\">Tentang</a><a href=\"/portofolio/\">Portofolio</a></nav></header>\n<main>\n<section class=\"hero\"><h1>Merancang ide bisnis yang bisa ditemukan orang.</h1>\n<p>Saya Natalia, mahasiswi Bisnis Digital. Di sini saya mengumpulkan karya tentang media sosial, riset pengguna, dan acara digital.</p>\n<a class=\"btn\" href=\"/portofolio/\">Lihat portofolio</a></section>\n</main>\n<footer>Bisnis Digital, UNDIKNAS Denpasar. <a href=\"/sitemap.xml\">Peta situs</a></footer>\n</body>\n</html>\n", "_redirects": "# URL mapping: alamat dinamis/lama ke URL bersih\n/index.php page=home      /              301!\n/index.php page=about     /tentang/      301!\n/index.php page=portfolio /portofolio/   301!\n/about-me                 /tentang/      301\n/index.php                /              301\n", "tentang/index.html": "<!doctype html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Tentang | Natalia Ketzia</title>\n<meta name=\"description\" content=\"Profil Natalia Ketzia Angeluna Hormat.\">\n<!-- Tempel meta tag verifikasi Google Search Console di bawah baris ini -->\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link href=\"https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;800&family=Figtree:wght@400;600&display=swap\" rel=\"stylesheet\">\n<link rel=\"stylesheet\" href=\"/styles.css\">\n</head>\n<body>\n<header><a class=\"brand\" href=\"/\">Natalia Ketzia</a><nav><a href=\"/\">Beranda</a><a href=\"/tentang/\" aria-current=page>Tentang</a><a href=\"/portofolio/\">Portofolio</a></nav></header>\n<main>\n<h1>Tentang saya</h1>\n<p>Natalia Ketzia Angeluna Hormat, mahasiswi Program Studi Bisnis Digital, Fakultas Ekonomi dan Bisnis, UNDIKNAS.</p>\n<h2>Bidang yang saya pelajari</h2>\n<ul><li>Social media management</li><li>Branding</li><li>Riset bisnis digital</li><li>Event digital</li></ul>\n<h2>Tim proyek website</h2>\n<p>[Isi nama anggota kelompok]</p>\n</main>\n<footer>Bisnis Digital, UNDIKNAS Denpasar. <a href=\"/sitemap.xml\">Peta situs</a></footer>\n</body>\n</html>\n", "portofolio/index.html": "<!doctype html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Portofolio | Natalia Ketzia</title>\n<meta name=\"description\" content=\"Karya kuliah Bisnis Digital: media sosial, event, produk, dan riset.\">\n<!-- Tempel meta tag verifikasi Google Search Console di bawah baris ini -->\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link href=\"https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;800&family=Figtree:wght@400;600&display=swap\" rel=\"stylesheet\">\n<link rel=\"stylesheet\" href=\"/styles.css\">\n</head>\n<body>\n<header><a class=\"brand\" href=\"/\">Natalia Ketzia</a><nav><a href=\"/\">Beranda</a><a href=\"/tentang/\">Tentang</a><a href=\"/portofolio/\" aria-current=page>Portofolio</a></nav></header>\n<main>\n<h1>Portofolio</h1>\n<article><h2>Rencana kampanye media sosial</h2><p class=\"tag\">Social Media Management</p><p>Rencana kampanye 14 hari untuk sebuah kedai, lengkap dengan prototipe konten dan dashboard kinerja.</p></article>\n<article><h2>Glow Class: Makeup Basic untuk Pemula</h2><p class=\"tag\">Digital Event</p><p>Proposal seminar daring melalui Zoom bagi pemula yang ingin belajar dasar makeup.</p></article>\n<article><h2>Colora Herbal Tea</h2><p class=\"tag\">Presentasi kelompok</p><p>Presentasi produk teh herbal dari bunga telang dan rosella.</p></article>\n<article><h2>UI/UX e-commerce dan kepuasan mahasiswa</h2><p class=\"tag\">Metodologi penelitian</p><p>Rancangan penelitian tentang hubungan pengalaman pengguna e-commerce dengan kepuasan mahasiswa.</p></article>\n\n</main>\n<footer>Bisnis Digital, UNDIKNAS Denpasar. <a href=\"/sitemap.xml\">Peta situs</a></footer>\n</body>\n</html>\n"};
for (const [name, text] of Object.entries(FILES)) {
  const p = path.join(ROOT, name);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  let out = text.replace('[Isi nama anggota kelompok]', ANGGOTA);
  if (VERIFIKASI) out = out.replace('</title>', '</title>\n<meta name="google-site-verification" content="' + VERIFIKASI + '">');
  fs.writeFileSync(p, out);
}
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
