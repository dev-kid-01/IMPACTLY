import { join } from 'path';
import { copyFileSync, existsSync } from 'fs';

const publicDir = join(import.meta.dir, 'public');
const distDir = join(import.meta.dir, 'dist');

// Copy public assets to dist
function syncPublicAssets() {
  if (existsSync(join(publicDir, 'index.html'))) {
    copyFileSync(join(publicDir, 'index.html'), join(distDir, 'index.html'));
  }
  if (existsSync(join(publicDir, 'favicon.svg'))) {
    copyFileSync(join(publicDir, 'favicon.svg'), join(distDir, 'favicon.svg'));
  }
}

// First, bundle the app
async function buildApp() {
  const result = await Bun.build({
    entrypoints: ['./src/index.js'],
    outdir: './dist',
    naming: '[name].[ext]',
    assetNaming: '[name].[ext]',
    jsx: {
      runtime: 'classic',
    },
  });
  if (!result.success) {
    console.error('Build failed:', result.logs);
  } else {
    console.log('IMPACTLY Frontend built successfully!');
  }
  syncPublicAssets();
}

await buildApp();

const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);
    const pathname = url.pathname;
    
    // Check if the requested file exists in dist
    const filePath = join(distDir, pathname === '/' ? 'index.html' : pathname);
    const file = Bun.file(filePath);
    
    if (await file.exists()) {
      return new Response(file);
    }
    
    // SPA fallback: return index.html for unknown routes
    const indexHtml = Bun.file(join(distDir, 'index.html'));
    return new Response(indexHtml, {
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  },
});

console.log(`IMPACTLY Frontend running at: http://localhost:${server.port}`);
