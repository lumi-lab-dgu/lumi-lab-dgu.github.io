// @ts-check
import { readdir, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * ---------------------------------------------------------------------------
 * DEPLOYMENT CONFIGURATION — the only two values you normally need to change.
 * ---------------------------------------------------------------------------
 *
 * `site`  the absolute origin the site is served from, e.g.
 *         https://lumi-lab-dgu.github.io
 * `base`  the sub-path the site is served from.
 *           - user/organization Pages  (repo named `<owner>.github.io`)  ->  '/'
 *           - project Pages            (repo named `<repo-name>`)        ->  '/<repo-name>'
 *
 * In CI these are supplied automatically by `actions/configure-pages`
 * (see .github/workflows/deploy.yml), so GitHub Pages works for either
 * repository layout without editing this file.
 *
 * For a local production preview you can override them with a `.env` file
 * (copy `.env.example`) or by editing the two fallbacks below.
 */
const SITE_URL = process.env.PUBLIC_SITE_URL || 'https://lumi-lab-dgu.github.io';
const BASE_PATH = process.env.PUBLIC_BASE_PATH || '/';

/**
 * Deletes images that no page uses from the built site.
 *
 * All portraits are imported together, so without this step the photo of a
 * member with `visible: false` would still be published as a file.
 *
 * @returns {import('astro').AstroIntegration}
 */
function removeUnusedImages() {
  return {
    name: 'remove-unused-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = await readdir(root, { recursive: true });
        const texts = await Promise.all(
          files.filter((file) => /\.(html|css|js)$/.test(file)).map((file) => readFile(join(root, file), 'utf8')),
        );
        const unused = files
          .filter((file) => /^_astro[\\/].*\.(jpe?g|png|webp|avif)$/i.test(file))
          .filter((file) => !texts.some((text) => text.includes(file.slice('_astro/'.length))));
        await Promise.all(unused.map((file) => rm(join(root, file))));
        logger.info(`removed ${unused.length} unused image(s)`);
      },
    },
  };
}

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  integrations: [sitemap(), removeUnusedImages()],
  devToolbar: {
    enabled: false,
  },
});
