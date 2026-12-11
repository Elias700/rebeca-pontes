import { Directive, ElementRef, inject, input } from '@angular/core';
import { DUR } from './motion';
import { useAnimation } from './use-animation';

/**
 * Desenha traços finos de SVG (stroke-dasharray/dashoffset). Aplique no <svg>; todos os path/line/circle com stroke são animados.
 * - drawScrub=false: desenha uma vez ao entrar na tela (ou após a intro, com drawHero).
 * - drawScrub=true: o traço acompanha o scroll.
 */
@Directive({
  selector: '[appDrawSvg]',
})
export class DrawSvgDirective {
  readonly drawScrub = input(false);
  readonly drawHero = input(false);
  readonly drawDelay = input(0);
  readonly drawDuration = input(DUR.l * 1.6);
  readonly drawStart = input('top 85%');
  readonly drawEnd = input('bottom 40%');

  private readonly el: SVGElement = inject(ElementRef<SVGElement>).nativeElement;

  constructor() {
    useAnimation(
      () => this.el,
      ({ gsap }, service) => {
        const shapes = Array.from(this.el.querySelectorAll<SVGGeometryElement>('path, line, circle, ellipse, polyline'));
        if (!shapes.length) return;
        shapes.forEach((s) => {
          const len = s.getTotalLength();
          gsap.set(s, { strokeDasharray: len, strokeDashoffset: len });
        });

        if (this.drawScrub()) {
          gsap.to(shapes, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: { trigger: this.el, start: this.drawStart(), end: this.drawEnd(), scrub: 0.5 },
          });
          return;
        }

        const tween = gsap.to(shapes, {
          strokeDashoffset: 0,
          duration: this.drawDuration(),
          ease: 'Write',
          stagger: 0.15,
          paused: true,
          delay: (this.drawHero() ? service.introDelay() : 0) + this.drawDelay(),
        });
        if (this.drawHero()) {
          tween.play();
        } else {
          gsap.timeline({
            scrollTrigger: { trigger: this.el, start: this.drawStart(), once: true, onEnter: () => void tween.play() },
          });
        }
      },
    );
  }
}
