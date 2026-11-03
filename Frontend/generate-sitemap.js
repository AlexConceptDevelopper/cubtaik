import fs from 'fs';
import path from 'path';

const DOMAIN = 'https://www.cubtaik.fr';
const today = new Date().toISOString().split('T')[0];

const staticPages = [
  { route: '', changefreq: 'weekly', priority: '1.0' },
  { route: '/blog', changefreq: 'weekly', priority: '0.8' },
];

function generateSitemap() {
  // 1. Scanner automatiquement le dossier src/data/blog depuis le frontend
  const articlesDir = path.resolve('src/data/blog');
  let articleSlugs = [];

  if (fs.existsSync(articlesDir)) {
    const files = fs.readdirSync(articlesDir);
    articleSlugs = files
      .filter((file) => file.endsWith('.tsx') || file.endsWith('.ts'))
      .map((file) => file.replace(/\.(tsx|ts)$/, ''));
  }

  // 2. Construction du fichier XML
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">

  <!-- Pages statiques -->
  ${staticPages
    .map(
      (p) => `
  <url>
    <loc>${DOMAIN}${p.route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
    )
    .join('')}

  <!-- Articles détectés automatiquement -->
  ${articleSlugs
    .map(
      (slug) => `
  <url>
    <loc>${DOMAIN}/blog/${slug}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`
    )
    .join('')}

</urlset>`;

  // 3. Écriture dans le dossier public du frontend
  const publicDir = path.resolve('public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
  }
  
  const targetPath = path.join(publicDir, 'sitemap.xml');
  fs.writeFileSync(targetPath, sitemap);
  console.log(`✅ Sitemap généré avec succès ! ${articleSlugs.length} article(s) détecté(s).`);
}

generateSitemap();