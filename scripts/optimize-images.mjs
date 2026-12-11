// Gera as imagens otimizadas em public/ a partir dos originais em assets-src/.
// Uso: node scripts/optimize-images.mjs
// Os originais ficam fora de public/ para não irem para o build.
import sharp from 'sharp';
import { mkdir, copyFile } from 'node:fs/promises';
import { join } from 'node:path';

const SRC = 'assets-src/rebeca';
const OUT = 'public';
const WIDTHS = [480, 768, 1080, 1440]; // precisa bater com IMAGE_WIDTHS em src/app/core/images/image-loader.ts

/** Escolhas e cortes: docs/troca-cliente/curadoria-rebeca.md. `crop` é em pixels do original. */
const photos = [
  { src: 'snapinsta-1797007872630.png', name: 'hero' },
  { src: 'snapinsta-1797007865886.png', name: 'sobre' },
  // O corte tira a marca "JR" e a tarja do post.
  { src: 'snapinsta-1797008009124.jpg', name: 'consultorio', crop: { left: 360, top: 20, width: 1060, height: 1325 } },
  // O corte tira os textos do post.
  { src: 'snapinsta-1797008082194.jpg', name: 'escovas', crop: { left: 60, top: 275, width: 1200, height: 1200 } },
];

await mkdir(join(OUT, 'rebeca'), { recursive: true });
await mkdir(join(OUT, 'fonts'), { recursive: true });

for (const { src, name, crop } of photos) {
  for (const w of WIDTHS) {
    const original = sharp(join(SRC, src));
    const info = await (crop ? original.extract(crop) : original)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 78, alphaQuality: 90, effort: 6 })
      .toFile(join(OUT, 'rebeca', `${name}-${w}.webp`));
    console.log(`${name}-${w}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)}kB`);
  }
}

// Fontes locais (subconjunto latin, variáveis).
const fonts = [
  ['@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2', 'cormorant-garamond-latin-wght-normal.woff2'],
  ['@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2', 'cormorant-garamond-latin-wght-italic.woff2'],
  ['@fontsource-variable/jost/files/jost-latin-wght-normal.woff2', 'jost-latin-wght-normal.woff2'],
];
for (const [from, to] of fonts) await copyFile(join('node_modules', from), join(OUT, 'fonts', to));

console.log('ok');
