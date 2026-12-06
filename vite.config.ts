import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// Served from https://omegahq.github.io/ (org user site): no base path.
export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      adapter: adapter({ pages: 'build', assets: 'build', fallback: '404.html', strict: true }),
      paths: { relative: false },
      prerender: { handleHttpError: 'fail', handleMissingId: 'fail' }
    })
  ]
});
