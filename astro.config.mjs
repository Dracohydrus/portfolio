import { defineConfig } from 'astro/config';

// Change this when the address is final. It sets the canonical link.
export default defineConfig({
  site: process.env.SITE ?? 'https://krisadams.pages.dev',
  build: { inlineStylesheets: 'always' },
});
