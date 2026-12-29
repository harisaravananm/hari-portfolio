import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');

const routes = [
  '/',
  '/projects',
  '/skills',
  '/certifications',
  '/workshops',
  '/experience',
];

try {
  // Step 1: Build the SPA with Vite
  console.log('🚀 Building SPA...');
  execSync('npx vite build', { stdio: 'inherit', cwd: path.resolve(__dirname, '..') });

  // Step 2: Generate pre-rendered static HTML for each route
  console.log('📄 Generating static pages for SEO...');

  const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

  routes.forEach((route) => {
    if (route === '/') return; // Already at root

    const dirPath = path.join(distDir, route.substring(1));
    fs.mkdirSync(dirPath, { recursive: true });

    // Inject canonical URL for SEO
    const routeHtml = indexHtml.replace(
      '</head>',
      `  <link rel="canonical" href="https://harisaravananm.dev${route}" />\n</head>`
    );

    fs.writeFileSync(path.join(dirPath, 'index.html'), routeHtml);
    console.log(`   ✅ /${route.substring(1)}/index.html`);
  });

  // Step 3: Generate sitemap
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>https://harisaravananm.dev${r}</loc></url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);
  console.log('   ✅ sitemap.xml');

  console.log('\n🎉 SSG complete! All static pages generated.');
} catch (err) {
  console.error('❌ SSG failed:', err.message);
  process.exit(1);
}
