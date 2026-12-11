import { Directive, ElementRef, inject, input } from '@angular/core';
import { FINE_POINTER_QUERY } from './motion';
import { useAnimation } from './use-animation';

/** Botão magnético do clone: segue o cursor e volta com elastic. Só pointer: fine ≥992px. */
@Directive({
  selector: '[appMagnetic]',
})
export class MagneticDirective {
  readonly magneticStrength = input(18);

  private readonly el: HTMLElement = inject(ElementRef<HTMLElement>).nativeElement;

  constructor() {
    useAnimation(
      () => this.el,
      ({ gsap }) => {
        const mm = gsap.matchMedia();
        mm.add(FINE_POINTER_QUERY, () => {
          const el = this.el;
          const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'Out' });
          const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'Out' });
          const move = (e: PointerEvent): void => {
            const r = el.getBoundingClientRect();
            const s = this.magneticStrength();
            xTo(((e.clientX - r.left) / r.width - 0.5) * s);
            yTo(((e.clientY - r.top) / r.height - 0.5) * s);
          };
          const leave = (): void => {
            gsap.to(el, { x: 0, y: 0, duration: 1.6, ease: 'elastic.out(1, 0.3)', overwrite: true });
          };
          el.addEventListener('pointermove', move);
          el.addEventListener('pointerleave', leave);
          return () => {
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerleave', leave);
          };
        });
        return () => mm.revert();
      },
    );
  }
}
