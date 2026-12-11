import { IMAGE_CONFIG, IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { Provider } from '@angular/core';

/** Larguras geradas por scripts/optimize-images.mjs (mantenha em sincronia). */
export const IMAGE_WIDTHS = [480, 768, 1080, 1440] as const;

/**
 * `ngSrc="hero"` → `/rebeca/hero-<largura>.webp`.
 * Escolhe a menor largura gerada que cubra a pedida.
 */
export function siteImageLoader(config: ImageLoaderConfig): string {
  const wanted = config.width ?? 1080;
  const width = IMAGE_WIDTHS.find((w) => w >= wanted) ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
  return `/rebeca/${config.src}-${width}.webp`;
}

export const imageProviders: Provider[] = [
  { provide: IMAGE_LOADER, useValue: siteImageLoader },
  { provide: IMAGE_CONFIG, useValue: { breakpoints: [...IMAGE_WIDTHS] } },
];
