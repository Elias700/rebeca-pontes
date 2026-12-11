import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE } from '../data/site-content';
import { buildJsonLd } from './json-ld';

export interface PageSeo {
  readonly title: string;
  /** 140–160 caracteres. */
  readonly description: string;
  /** Caminho da página, ex.: '/'. */
  readonly path: string;
  readonly robots?: string;
  /** Injeta o JSON-LD do consultório (só na home). */
  readonly jsonLd?: boolean;
}

/**
 * Title, metas, canonical, Open Graph, Twitter Card e JSON-LD.
 * Usa DOCUMENT (seguro no SSR): tudo sai no HTML pré-renderizado.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  apply(page: PageSeo): void {
    const url = SITE.url ? new URL(page.path, SITE.url).toString() : null;

    this.title.setTitle(page.title);
    const tags: Array<{ name?: string; property?: string; content: string }> = [
      { name: 'description', content: page.description },
      { name: 'robots', content: SITE.launched ? (page.robots ?? 'index, follow, max-image-preview:large') : 'noindex, nofollow' },
      { name: 'theme-color', content: '#3A3A3A' },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'pt_BR' },
      { property: 'og:site_name', content: SITE.name },
      { property: 'og:title', content: page.title },
      { property: 'og:description', content: page.description },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: page.title },
      { name: 'twitter:description', content: page.description },
    ];
    if (url) tags.push({ property: 'og:url', content: url });

    for (const tag of tags) {
      const selector = tag.name ? `name="${tag.name}"` : `property="${tag.property}"`;
      this.meta.updateTag(tag as { content: string }, selector);
    }

    this.setCanonical(url);
    this.setJsonLd(page.jsonLd ? buildJsonLd() : null);
  }

  private setCanonical(url: string | null): void {
    const head = this.document.head;
    let link = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setJsonLd(data: object | null): void {
    const head = this.document.head;
    const existing = head.querySelector('script#ld-json');
    if (!data) {
      existing?.remove();
      return;
    }
    const script = existing ?? this.document.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('id', 'ld-json');
    // "<" escapado para não fechar a tag por acidente.
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    if (!existing) head.appendChild(script);
  }
}
