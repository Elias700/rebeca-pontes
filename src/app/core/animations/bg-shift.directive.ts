import { Directive, ElementRef, inject, input } from '@angular/core';
import { SectionTheme } from './scroll-animation.service';
import { useAnimation } from './use-animation';

/**
 * Troca de tema do clone (data-bg="light|dark"): quando a seção passa sob o
 * header, o header assume as cores dela. Funciona também com reduced-motion
 * (é troca de cor, não movimento).
 */
@Directive({
  selector: '[appBgShift]',
})
export class BgShiftDirective {
  readonly appBgShift = input<SectionTheme>('light');

  private readonly el: HTMLElement = inject(ElementRef<HTMLElement>).nativeElement;

  constructor() {
    useAnimation(
      () => this.el,
      ({ ScrollTrigger }, service) => {
        const line = (): number => {
          const header = this.el.ownerDocument.querySelector<HTMLElement>('.site-header');
          return header ? header.offsetHeight / 2 : 36;
        };
        ScrollTrigger.create({
          trigger: this.el,
          start: () => `top top+=${line()}`,
          end: () => `bottom top+=${line()}`,
          onToggle: (self) => {
            if (self.isActive) service.headerTheme.set(this.appBgShift());
          },
        });
      },
      { allowReducedMotion: true },
    );
  }
}
