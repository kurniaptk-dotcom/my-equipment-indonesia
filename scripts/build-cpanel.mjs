/**
 * Build Static Export for Dewaweb Shared Cloud Hosting (cPanel LiteSpeed)
 * - Temporarily stashes server-only routes (/admin, /api, /media, dynamic OG images)
 * - Runs `next build` with STATIC_EXPORT=1 & DATABASE_URL="" (zero Neon DB dependency)
 * - Generates complete `out/.htaccess` (HTTPS/www, all 301 redirects, rewrites, security headers, caching)
 * - Packages `out/` into `myequipment-dewaweb-cpanel.zip` ready to upload & extract in cPanel
 * - Always restores stashed files so Git working tree stays clean
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const root = process.cwd();
const stashRoot = path.join(root, '.cpanel-stash');
const outDir = path.join(root, 'out');
const zipPath = path.join(root, 'myequipment-dewaweb-cpanel.zip');

const serverOnlyPaths = [
  'src/app/admin',
  'src/app/api',
  'src/app/media',
  'src/components/admin-forms.tsx',
  'src/app/opengraph-image.tsx',
  'src/app/paket-usaha/opengraph-image.tsx',
  'src/app/artikel/[slug]/opengraph-image.tsx',
];

const moved = [];

function moveToStash() {
  if (fs.existsSync(stashRoot)) {
    fs.rmSync(stashRoot, { recursive: true, force: true });
  }
  fs.mkdirSync(stashRoot, { recursive: true });

  for (const rel of serverOnlyPaths) {
    const src = path.join(root, rel);
    if (fs.existsSync(src)) {
      const dest = path.join(stashRoot, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.renameSync(src, dest);
      moved.push({ src, dest });
    }
  }
}

function restoreFromStash() {
  for (const { src, dest } of moved.reverse()) {
    if (fs.existsSync(dest)) {
      fs.mkdirSync(path.dirname(src), { recursive: true });
      fs.renameSync(dest, src);
    }
  }
  if (fs.existsSync(stashRoot)) {
    fs.rmSync(stashRoot, { recursive: true, force: true });
  }
}

function extractProductLegacyRedirects() {
  const catalogSrc = fs.readFileSync(path.join(root, 'src/data/catalog.ts'), 'utf8');
  const lines = [];
  const productBlocks = catalogSrc.split(/\{\s*slug:\s*'/g).slice(1);
  for (const block of productBlocks) {
    const slugMatch = block.match(/^([^']+)'/);
    if (!slugMatch) continue;
    const slug = slugMatch[1];
    lines.push(`RewriteRule ^product/${slug}/?$ /produk/${slug}/ [R=301,L]`);
    const legacyMatch = block.match(/legacySlugs:\s*\[([^\]]+)\]/);
    if (legacyMatch) {
      const legacySlugs = [...legacyMatch[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
      for (const ls of legacySlugs) {
        lines.push(`RewriteRule ^product/${ls}/?$ /produk/${slug}/ [R=301,L]`);
      }
    }
  }
  return lines;
}

function writeHtaccess() {
  const productRedirects = extractProductLegacyRedirects();

  const htaccess = `# ==========================================================================
# My Equipment Indonesia - Dewaweb cPanel (LiteSpeed / Apache) Configuration
# Generated automatically by scripts/build-cpanel.mjs
# ==========================================================================

Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404/index.html

<IfModule mod_rewrite.c>
  RewriteEngine On

  # 1. Force HTTPS & Canonical www.myequipmentindonesia.com
  RewriteCond %{HTTPS} !=on [OR]
  RewriteCond %{HTTP_HOST} ^myequipmentindonesia\\.com$ [NC]
  RewriteRule ^(.*)$ https://www.myequipmentindonesia.com/$1 [R=301,L]

  # 1b. Canonical Trailing Slash for Directory Routes (Syncs with sitemap.xml & <link rel="canonical">)
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^(.+[^/])$ https://www.myequipmentindonesia.com/$1/ [R=301,L]

  # 1c. City Alias 301 Redirects (Consolidate SEO Equity into 24 Canonical City Pages)
  RewriteRule ^wilayah/putussibau/?$ /wilayah/kapuas-hulu/ [R=301,L]
  RewriteRule ^wilayah/ngabang/?$ /wilayah/landak/ [R=301,L]
  RewriteRule ^wilayah/nanga-pinoh/?$ /wilayah/melawi/ [R=301,L]
  RewriteRule ^wilayah/sukadana/?$ /wilayah/kayong-utara/ [R=301,L]
  RewriteRule ^wilayah/balik-papan/?$ /wilayah/balikpapan/ [R=301,L]
  RewriteRule ^wilayah/sepaku/?$ /wilayah/ikn-nusantara/ [R=301,L]
  RewriteRule ^wilayah/penajam/?$ /wilayah/ikn-nusantara/ [R=301,L]
  RewriteRule ^wilayah/palangkaraya/?$ /wilayah/palangka-raya/ [R=301,L]
  RewriteRule ^wilayah/palangka-raya-kota/?$ /wilayah/palangka-raya/ [R=301,L]
  RewriteRule ^wilayah/pangkalanbun/?$ /wilayah/pangkalan-bun/ [R=301,L]
  RewriteRule ^wilayah/tanjungselor/?$ /wilayah/tanjung-selor/ [R=301,L]
  RewriteRule ^wilayah/bulungan/?$ /wilayah/tanjung-selor/ [R=301,L]
  RewriteRule ^wilayah/kota-bontang/?$ /wilayah/bontang/ [R=301,L]

  # 2. Legacy WordPress 301 Permanent Redirects (SEO Equity Preservation)
  RewriteRule ^author(/.*)?$ /tentang-kami/ [R=301,L]
  RewriteRule ^paket-usaha-laundry-pontianak/?$ /paket-usaha/ [R=301,L]
  RewriteRule ^paket-usaha-laundry-kiloan-pontianak/?$ /paket-usaha/ [R=301,L]
  RewriteRule ^supplier-mesin-laundry/?$ /produk/kategori/mesin-laundry/ [R=301,L]
  RewriteRule ^landing-page-mesin-pengering/?$ /produk/kategori/mesin-laundry/ [R=301,L]
  RewriteRule ^landing-page-setrika-uap-boiler/?$ /produk/kategori/peralatan-pendukung/ [R=301,L]
  RewriteRule ^produk-my-equipment/?$ /produk/ [R=301,L]
  RewriteRule ^smartlink/?$ /layanan/ [R=301,L]
  RewriteRule ^kelas-laundry/?$ /layanan/ [R=301,L]
  RewriteRule ^agent-laundry/?$ /layanan/ [R=301,L]
  RewriteRule ^kopdar-my-equipment/?$ /inspirasi/ [R=301,L]
  RewriteRule ^renold-kharisma-21-september-2023-training/?$ /inspirasi/ [R=301,L]
  RewriteRule ^data-konsumen-mq/?$ /tentang-kami/ [R=301,L]
  RewriteRule ^anti-noda/?$ /produk/kategori/chemical-laundry/ [R=301,L]
  RewriteRule ^pusat-mesin-laundry-facebook-leads-form/?$ /konsultasi/ [R=301,L]
  RewriteRule ^my-equipment-indonesia-leads-google-ads/?$ /konsultasi/ [R=301,L]
  RewriteRule ^cart/?$ /produk/ [R=301,L]
  RewriteRule ^checkout/?$ /produk/ [R=301,L]
  RewriteRule ^my-account/?$ /produk/ [R=301,L]
  RewriteRule ^sample-page/?$ / [R=301,L]
  RewriteRule ^shop/?$ /produk/ [R=301,L]
  RewriteRule ^product/paket-usaha-laundry-pontianak-small-starting/?$ /paket-usaha/ [R=301,L]
  RewriteRule ^product-tag/paket-starting/?$ /paket-usaha/ [R=301,L]

  # Product Legacy Slug Redirects
  ${productRedirects.join('\n  ')}

  # Legacy Category & Catch-all Product Redirects
  RewriteRule ^product-category/mesin-laundry-pontianak/?$ /produk/kategori/mesin-laundry/ [R=301,L]
  RewriteRule ^product-category/chemical-laundry-pontianak/?$ /produk/kategori/chemical-laundry/ [R=301,L]
  RewriteRule ^product-category/spare-part-mesin-pengering-pontianak/?$ /produk/kategori/suku-cadang/ [R=301,L]
  RewriteRule ^product-category/media-promosi-laundry-pontianak/?$ /produk/kategori/perlengkapan-laundry/ [R=301,L]
  RewriteRule ^product/[^/]+/?$ /produk/ [R=301,L]
  RewriteRule ^product-category/[^/]+/?$ /produk/ [R=301,L]
  RewriteRule ^product-tag/[^/]+/?$ /produk/ [R=301,L]

  # 3. Internal Service Rewrites
  RewriteRule ^layanan/konsultasi/?$ /konsultasi/ [R=301,L]
  RewriteRule ^layanan/kalkulator-modal/?$ /estimasi-modal/ [R=301,L]
  RewriteRule ^layanan/promo/?$ /promo/ [R=301,L]
  RewriteRule ^layanan/inspirasi/?$ /inspirasi/ [R=301,L]
  RewriteRule ^layanan/faq/?$ /faq/ [R=301,L]
  RewriteRule ^layanan/garansi-servis/?$ /garansi-servis/ [R=301,L]
</IfModule>

# 4. Security Headers
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "DENY"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
</IfModule>

# 5. Browser & LiteSpeed Static Caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/avif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType image/x-icon "access plus 1 year"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType text/html "access plus 5 minutes"
</IfModule>

# 6. Gzip / Brotli Compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css application/javascript application/json image/svg+xml
</IfModule>
`;

  fs.writeFileSync(path.join(outDir, '.htaccess'), htaccess, 'utf8');
  console.log('Generated out/.htaccess with all 301 redirects, security headers, and caching.');
}

function createZip() {
  if (fs.existsSync(zipPath)) {
    fs.unlinkSync(zipPath);
  }
  console.log('Packaging out/ into myequipment-dewaweb-cpanel.zip ...');
  const psCmd = `Add-Type -AssemblyName System.IO.Compression.FileSystem; [System.IO.Compression.ZipFile]::CreateFromDirectory('${outDir.replace(/'/g, "''")}', '${zipPath.replace(/'/g, "''")}', [System.IO.Compression.CompressionLevel]::Fastest, $false)`;
  execSync(`powershell -NoProfile -Command "${psCmd}"`, { stdio: 'inherit' });
  const stats = fs.statSync(zipPath);
  const mb = (stats.size / (1024 * 1024)).toFixed(2);
  console.log(`SUCCESS: Created ${zipPath} (${mb} MB)`);
}

try {
  console.log('Step 1/4: Stashing server-only routes (/admin, /api, /media, dynamic OG)...');
  moveToStash();

  if (fs.existsSync(outDir)) {
    fs.rmSync(outDir, { recursive: true, force: true });
  }
  for (const entry of fs.readdirSync(root)) {
    if (entry === '.next-cpanel') {
      fs.rmSync(path.join(root, entry), { recursive: true, force: true });
    } else if (entry.startsWith('.next')) {
      const typesDir = path.join(root, entry, 'types');
      if (fs.existsSync(typesDir)) {
        fs.rmSync(typesDir, { recursive: true, force: true });
      }
    }
  }

  console.log('Step 2/4: Running Next.js Static Export build (zero Neon DB dependency)...');
  execSync('npx next build', {
    stdio: 'inherit',
    env: {
      ...process.env,
      STATIC_EXPORT: '1',
      DATABASE_URL: '',
      NEXT_DIST_DIR: '.next-cpanel',
      NEXT_PUBLIC_SITE_URL: 'https://www.myequipmentindonesia.com',
    },
  });

  console.log('Step 3/4: Generating .htaccess for Dewaweb cPanel...');
  writeHtaccess();

  const skipZip = process.argv.includes('--no-zip') || process.env.CI === 'true';
  if (skipZip) {
    console.log('Step 4/4: Skipping ZIP creation (CI / --no-zip mode). Output ready in out/.');
  } else {
    console.log('Step 4/4: Creating upload-ready ZIP archive...');
    createZip();
  }
} finally {
  console.log('Restoring stashed server-only routes...');
  restoreFromStash();
}
