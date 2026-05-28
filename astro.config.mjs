import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  site: 'https://aiven.github.io',
  base: '/robotics-website',
  output: 'static',
});
