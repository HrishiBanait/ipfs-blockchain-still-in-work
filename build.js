// Simple build script using esbuild
import { build } from 'esbuild';

await build({
  entryPoints: ['src/app.js'],
  bundle: true,
  outfile: 'dist/app.js',
  format: 'esm',
  platform: 'browser',
  target: 'es2020',
  external: [], // Bundle everything
  loader: {
    '.js': 'jsx',
  },
  define: {
    'process.env.NODE_ENV': '"production"',
  },
}).catch(() => process.exit(1));

console.log('Build complete! Output: dist/app.js');

