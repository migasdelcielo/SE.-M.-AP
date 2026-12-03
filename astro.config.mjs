// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// En GitHub Actions (GitHub Pages) se publica bajo /SE.-M.-AP; en local bajo /
const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';

// https://astro.build/config
export default defineConfig({
  site: 'https://migasdelcielo.github.io',
  base: isGitHubPages ? '/SE.-M.-AP' : '/',
  vite: {
    plugins: [tailwindcss()],
  },
});