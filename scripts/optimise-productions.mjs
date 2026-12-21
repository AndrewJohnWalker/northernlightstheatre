import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import sharp from 'sharp';

const assets = resolve('dist/northernlightstheatre/assets');
const catalogue = join(assets, 'content', 'productions.json');
const productions = JSON.parse(await readFile(catalogue, 'utf8'));
const output = join(assets, 'optimised');
await mkdir(output, { recursive: true });

const images = new Map();
async function optimise(url) {
  if (images.has(url)) return images.get(url);
  const prefix = '/northernlightstheatre/assets/posters/';
  if (!url.startsWith(prefix)) return { full: url, thumbnail: url };

  const folder = join(assets, 'posters');
  const source = resolve(folder, decodeURIComponent(url.slice(prefix.length)));
  if (!source.startsWith(folder + sep)) throw new Error(`Invalid media path: ${url}`);
  const bytes = await readFile(source);
  const key = createHash('sha256').update(bytes).digest('hex').slice(0, 20);
  const image = sharp(bytes, { animated: true }).rotate();
  await image.clone().resize({ width: 420, withoutEnlargement: true })
    .webp({ quality: 80 }).toFile(join(output, `${key}-thumb.webp`));
  await image.webp({ quality: 88 }).toFile(join(output, `${key}.webp`));
  const paths = {
    full: `assets/optimised/${key}.webp`,
    thumbnail: `assets/optimised/${key}-thumb.webp`
  };
  images.set(url, paths);
  return paths;
}

for (const production of productions) {
  if (production.poster) {
    const poster = await optimise(production.poster);
    production.poster = poster.full;
    production.thumbnail = poster.thumbnail;
  }
  if (production.photos?.length) {
    production.gallery = [];
    for (const photo of production.photos) {
      production.gallery.push(await optimise(photo));
    }
    delete production.photos;
  }
}
await writeFile(catalogue, JSON.stringify(productions));
console.log(`Optimised ${images.size} production images.`);
