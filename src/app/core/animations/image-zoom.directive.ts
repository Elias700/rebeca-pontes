import { Directive, ElementRef, inject, input } from '@angular/core';
import { useAnimation } from './use-animation';

/**
 * Zoom em scrub (port do .hero-scroll-area do clone, mais contido):
 * escala o elemento enquanto o gatilho atravessa a tela.
 */
@Directive({
  selector: '[appImageZoom]',
})
export class ImageZoomDirective {
  readonly zoomFrom = input(1);
  readonly zoomTo = input(1.12);
  readonly zoomOrigin = input('50% 75%');
  /** Seletor do gatilho (closest). Padrão: o próprio elemento. */
  readonly zoomTrigger = input<string | null>(null);
  readonly zoomStart = input('top top');
  readonly zoomEnd = input('bottom top');

  private readonly el: HTMLElement = inject(ElementRef<HTMLElement>).nativeElement;

  constructor() {
    useAnimation(
      () => this.el,
      ({ gsap }) => {
        const selector = this.zoomTrigger();
        const trigger = (selector && this.el.closest(selector)) || this.el;
        gsap.fromTo(
          this.el,
          { scale: this.zoomFrom(), transformOrigin: this.zoomOrigin() },
          {
            scale: this.zoomTo(),
            ease: 'none',
            scrollTrigger: { trigger, start: this.zoomStart(), end: this.zoomEnd(), scrub: 0.5 },
          },
        );
      },
    );
  }
}
