// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://sooraj3d.com',
  build: {
    inlineStylesheets: 'never',
  },
});
