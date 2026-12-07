import { defineConfig } from 'vite';
import fs from 'node:fs';

// Absolute site URL for OG tags (WhatsApp previews need absolute image URLs).
// On Vercel this comes from VERCEL_PROJECT_PRODUCTION_URL automatically;
// you can override it with SITE_URL=https://sorrydidi.shubham.social npm run build
function siteUrl() {
  const raw = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || '';
  if (!raw) return '';
  return (raw.startsWith('http') ? raw : `https://${raw}`).replace(/\/$/, '');
}

export default defineConfig({
  define: {
    // Background music is optional: drop a file at public/assets/music.mp3
    __HAS_MUSIC__: JSON.stringify(fs.existsSync('public/assets/music.mp3')),
  },
  plugins: [
    {
      name: 'site-url',
      transformIndexHtml(html) {
        return html.replaceAll('%SITE_URL%', siteUrl());
      },
    },
  ],
  build: { outDir: 'dist', assetsInlineLimit: 0 },
});
