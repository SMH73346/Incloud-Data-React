#!/usr/bin/env node
/**
 * Downloads every public asset of https://incloud-data.com/ into /public
 * and keeps them organised by type:
 *
 *   public/assets/images/{logos,backgrounds,partners,features,companies,services,products}
 *   public/assets/fonts/droid-serif
 *   public/Products/*.pdf             (same URL paths as the live site)
 *   reference/original-css/*.css      (the WordPress theme CSS, for reference only)
 *
 * Files that already exist are skipped, so it is safe to run repeatedly.
 * Usage:  npm run fetch-assets            (verbose)
 *         node scripts/fetch-assets.mjs --force   (re-download everything)
 */
import { mkdir, writeFile, readFile, stat } from 'node:fs/promises';
import { dirname, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = new Set(process.argv.slice(2));
const quiet = args.has('--quiet');
const force = args.has('--force');
const log = (...m) => !quiet && console.log(...m);

const manifest = JSON.parse(await readFile(join(root, 'src/data/assets.json'), 'utf8'));
const UA = 'Mozilla/5.0 (incloud-data-react asset fetcher)';

const exists = async (p) => {
  try {
    const s = await stat(p);
    return s.size > 0;
  } catch {
    return false;
  }
};

async function download(urls, dest) {
  if (!force && (await exists(dest))) return 'skip';
  for (const url of urls.filter(Boolean)) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      await mkdir(dirname(dest), { recursive: true });
      await writeFile(dest, buf);
      return url;
    } catch (e) {
      log(`   ! ${url} -> ${e.message}`);
    }
  }
  return null;
}

const missing = [];
let fetched = 0;

// 1. Images and documents
for (const a of manifest.assets) {
  const dest = join(root, 'public', a.local);
  const r = await download([a.remote, a.fallback], dest);
  if (r === null) missing.push(a);
  else if (r !== 'skip') {
    fetched++;
    log(` + ${a.local}`);
  }
}

// 2. Droid Serif web font (self-hosted copy of the Google Fonts files)
const fontDir = join(root, 'public/assets/fonts/droid-serif');
const fontCss = join(fontDir, 'droid-serif.css');
if (force || !(await exists(fontCss))) {
  try {
    const res = await fetch(manifest.fonts.droidSerif, {
      // a modern UA makes Google return woff2 files
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    let css = await res.text();
    const urls = [...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]);
    let i = 0;
    for (const u of [...new Set(urls)]) {
      const name = `droid-serif-${i++}${u.match(/\.(woff2?|ttf)/)?.[0] ?? '.woff2'}`;
      await download([u], join(fontDir, name));
      css = css.split(u).join(`./${name}`);
    }
    await mkdir(fontDir, { recursive: true });
    await writeFile(fontCss, css);
    fetched++;
    log(' + /assets/fonts/droid-serif/droid-serif.css');
  } catch (e) {
    log(`   ! Droid Serif font -> ${e.message} (Noto Serif will be used instead)`);
    await mkdir(fontDir, { recursive: true });
    if (!(await exists(fontCss))) await writeFile(fontCss, '/* Droid Serif could not be downloaded; Noto Serif is used as fallback. */\n');
  }
}

// 3. Original theme CSS, kept only as a reference for future styling work
const refDir = join(root, 'reference/original-css');
for (const url of manifest.reference) {
  const dest = join(refDir, basename(new URL(url).pathname));
  const r = await download([url], dest);
  if (r && r !== 'skip') {
    fetched++;
    log(` + reference/original-css/${basename(dest)}`);
  }
}

if (fetched) console.log(`fetch-assets: downloaded ${fetched} file(s).`);
if (missing.length) {
  console.warn(`fetch-assets: ${missing.length} asset(s) could not be downloaded:`);
  for (const m of missing) console.warn(`  - ${m.local}  (${m.remote})`);
  console.warn('The site still runs; those images fall back to the live URL in the browser.');
}
