import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tserentogtokh.dev',
  // Write pages as index.html and cv.html (not cv/index.html), so the old URLs keep working.
  build: { format: 'file' },
  devToolbar: { enabled: false },
});
