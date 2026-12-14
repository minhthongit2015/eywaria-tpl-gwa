import { copyFile, mkdir } from 'node:fs/promises';
import { build, context } from 'esbuild';

await mkdir('dist', { recursive: true });
const options = {
  entryPoints: ['src/index.ts'],
  outfile: 'dist/Code.js',
  bundle: true,
  platform: 'neutral',
  format: 'iife',
  globalName: '__workspaceAddon',
  target: 'es2020',
  conditions: ['development'],
  sourcemap: true,
  minify: false,
  footer: {
    js: [
      'function onHomepage(event) { return __workspaceAddon.onHomepage(event); }',
      'function onRefresh(event) { return __workspaceAddon.onRefresh(event); }',
    ].join('\n'),
  },
};

if (process.argv.includes('--watch')) {
  const buildContext = await context(options);
  await buildContext.watch();
  console.log('Watching Apps Script sources. pnpm dev uploads successful rebuilds automatically.');
} else {
  await build(options);
}

await copyFile('appsscript.json', 'dist/appsscript.json');
