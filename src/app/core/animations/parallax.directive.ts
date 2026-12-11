import { Directive, ElementRef, inject, input } from '@angular/core';
import { DESKTOP_QUERY } from './motion';
import { useAnimation } from './use-animation';

/**
 * Parallax do clone (data-parallax):
 * - img     → imagem desliza de -15% a 15% dentro do wrapper (scrub 0.5)
 * - img-in  → imagem chega de -20% a 0 enquanto o wrapper entra
 * - img-out → imagem sai de 0 a 20% enquanto o wrapper sai
 * - ctn-up / ctn-down → container sobe/desce ±10%
 * O wrapper é o elemento com [data-parallax-wrap] mais próximo (ou o pai).
 * Desligado no mobile por padrão (`parallaxMobile`), como data-mob="off" do clone.
 */
export type ParallaxType = 'img' | 'img-in' | 'img-out' | 'ctn-up' | 'ctn-down';

@Directive({
  selector: '[appParallax]',
})
export class ParallaxDirective {
  readonly appParallax = input<ParallaxType>('img');
  readonly parallaxMobile = input(false);
  /** Multiplica a amplitude (1 = valores do clone). */
  readonly parallaxStrength = input(1);

  private readonly el: HTMLElement = inject(ElementRef<HTMLElement>).nativeElement;

  constructor() {
    useAnimation(
      () => this.el,
      ({ gsap }) => {
        const mm = gsap.matchMedia();
        const query = this.parallaxMobile() ? '(min-width: 0px)' : DESKTOP_QUERY;
        mm.add(query, () => {
          const el = this.el;
          const wrap = el.closest<HTMLElement>('[data-parallax-wrap]') ?? el.parentElement ?? el;
          const k = this.parallaxStrength();
          switch (this.appParallax()) {
            case 'img':
              gsap.fromTo(
                el,
                { yPercent: -15 * k },
                { yPercent: 15 * k, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: 0.5 } },
              );
              break;
            case 'img-in':
              gsap.fromTo(
                el,
                { yPercent: -20 * k },
                { yPercent: 0, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom bottom', scrub: true } },
              );
              break;
            case 'img-out':
              gsap.fromTo(
                el,
                { yPercent: 0 },
                { yPercent: 20 * k, ease: 'none', scrollTrigger: { trigger: wrap, start: 'bottom bottom', end: 'bottom top', scrub: 0.5 } },
              );
              break;
            case 'ctn-up':
            case 'ctn-down': {
              const dir = this.appParallax() === 'ctn-up' ? -1 : 1;
              gsap.fromTo(
                el,
                { yPercent: -10 * dir * k },
                { yPercent: 10 * dir * k, ease: 'none', scrollTrigger: { trigger: el, start: 'top 125%', end: 'bottom -25%', scrub: 0.5 } },
              );
              break;
            }
          }
        });
        return () => mm.revert();
      },
    );
  }
}
