import { Directive, ElementRef, inject } from '@angular/core';
import { DESKTOP_QUERY, DUR } from './motion';
import { useAnimation } from './use-animation';

/**
 * Scroll horizontal com pin (port do .loc-scroll-area do clone).
 * Uso: <section appHorizontalScroll> … <div data-h-track> <article data-h-item>…
 * ≥992px: a seção fica fixa e o trilho corre na horizontal com o scroll (scrub).
 * <992px: o trilho vira uma lista vertical e cada item tem um reveal simples.
 */
@Directive({
  selector: '[appHorizontalScroll]',
  host: { class: 'h-scroll' },
})
export class HorizontalScrollDirective {
  private readonly el: HTMLElement = inject(ElementRef<HTMLElement>).nativeElement;

  constructor() {
    useAnimation(
      () => this.el,
      ({ gsap }) => {
        const track = this.el.querySelector<HTMLElement>('[data-h-track]');
        if (!track) return;
        const items = gsap.utils.toArray<HTMLElement>('[data-h-item]', this.el);
        const mm = gsap.matchMedia();

        mm.add(DESKTOP_QUERY, () => {
          // O layout em linha só existe com a animação ativa (sem JS: grade normal).
          this.el.classList.add('is-horizontal');
          const distance = (): number => Math.max(0, track.scrollWidth - track.clientWidth);
          const tween = gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: this.el,
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.25,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });
          items.forEach((item) => {
            gsap.fromTo(
              item,
              { opacity: 0, y: '3.333rem', rotate: 1.5 },
              {
                opacity: 1,
                y: 0,
                rotate: 0,
                duration: DUR.l,
                ease: 'Out',
                scrollTrigger: { trigger: item, containerAnimation: tween, start: 'left 92%', once: true },
              },
            );
          });
          return () => this.el.classList.remove('is-horizontal');
        });

        mm.add(`not all and ${DESKTOP_QUERY}`, () => {
          items.forEach((item) => {
            gsap.fromTo(
              item,
              { opacity: 0, y: '2rem' },
              { opacity: 1, y: 0, duration: DUR.l, ease: 'Out', scrollTrigger: { trigger: item, start: 'top 88%', once: true } },
            );
          });
        });

        return () => mm.revert();
      },
    );
  }
}
