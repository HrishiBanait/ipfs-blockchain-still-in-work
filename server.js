// Simple HTTP server for development with bundling
import { serve } from 'bun';
import { build } from 'esbuild';

const port = process.env.PORT || 3000;
let bundledApp = null;

// Bundle the app on startup
async function bundleApp() {
  try {
    console.log('Bundling application...');
    const result = await build({
      entryPoints: ['src/app.js'],
      bundle: true,
      format: 'esm',
      platform: 'browser',
      target: 'es2020',
      write: false,
      sourcemap: false,
    });
    
    bundledApp = new TextDecoder().decode(result.outputFiles[0].contents);
    console.log('✓ Application bundled successfully');
  } catch (error) {
    console.error('Bundling error:', error);
    // Fallback: serve unbundled version
    console.warn('Falling back to unbundled mode (may have module resolution issues)');
  }
}

// Bundle on startup
await bundleApp();

serve({
  port: port,
  async fetch(request) {
    const url = new URL(request.url);
    let pathname = url.pathname;

    // Serve bundled app.js
    if (pathname === '/src/app.js' || pathname === '/app.js') {
      if (bundledApp) {
        return new Response(bundledApp, {
          headers: { 'Content-Type': 'application/javascript' },
        });
      }
      // Fallback to original
      const file = Bun.file('src/app.js');
      if (await file.exists()) {
        return new Response(file, {
          headers: { 'Content-Type': 'application/javascript' },
        });
      }
    }

    // Serve index.html for root
    if (pathname === '/') {
      pathname = '/index.html';
    }

    // Try to serve the file
    try {
      const file = Bun.file('.' + pathname);
      const exists = await file.exists();
      
      if (exists) {
        // If serving index.html, replace the script src to use bundled version
        if (pathname === '/index.html' && bundledApp) {
          let content = await file.text();
          content = content.replace(
            '<script type="module" src="src/app.js"></script>',
            '<script type="module" src="/app.js"></script>'
          );
          return new Response(content, {
            headers: { 'Content-Type': 'text/html' },
          });
        }
        return new Response(file);
      }
    } catch (error) {
      // File doesn't exist or error reading
    }

    // 404
    return new Response('Not Found', { status: 404 });
  },
});

console.log(`Server running at http://localhost:${port}`);
console.log('Open this URL in your browser to use the application.');

