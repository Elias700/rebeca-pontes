import { Directive, ElementRef, inject, input } from '@angular/core';
import { DESKTOP_QUERY, DUR, STAGGER } from './motion';
import { AnimationApi } from './scroll-animation.service';
import { useAnimation } from './use-animation';

/**
 * Tipos de reveal portados do clone (docs/clone-analysis.md):
 * - chars   → títulos "h": letras giram em Y e sobem (stagger 0.05)
 * - chars-a → palavra de destaque "a": letras giram em X vindo da direita
 * - lines   → parágrafos "p": linhas sobem por trás de máscara
 * - fade    → containers "ctn": opacidade + deslocamento vertical
 * - line    → traço horizontal desenhado da esquerda (clip-path)
 * - slide   → imagem com máscara diagonal + zoom interno
 * - mask    → máscara de baixo para cima (logo, fotos recortadas)
 */
export type RevealType = 'chars' | 'chars-a' | 'lines' | 'fade' | 'line' | 'slide' | 'mask';

@Directive({
  selector: '[appReveal]',
})
export class RevealDirective {
  readonly appReveal = input<RevealType>('fade');
  /** Atraso extra em segundos. */
  readonly revealDelay = input(0);
  /** Posição na sequência (multiplica o stagger do clone). */
  readonly revealIndex = input(0);
  /** Elemento acima da dobra: anima após a intro, sem esperar o scroll. */
  readonly revealHero = input(false);
  readonly revealStart = input('top 88%');

  private readonly el: HTMLElement = inject(ElementRef<HTMLElement>).nativeElement;

  constructor() {
    useAnimation(
      () => this.el,
      (api, service) => {
        const delay =
          (this.revealHero() ? service.introDelay() + 0.15 : 0) + this.revealDelay() + this.revealIndex() * STAGGER;
        let current: gsap.core.Animation | null = null;
        let played = false;

        const register = (anim: gsap.core.Animation): gsap.core.Animation => {
          current = anim;
          if (played) anim.progress(1);
          return anim;
        };

        this.build(api, delay, register);

        const play = (): void => {
          played = true;
          current?.play();
        };

        if (this.revealHero()) {
          play();
        } else {
          api.ScrollTrigger.create({
            trigger: this.el,
            start: this.revealStart(),
            once: true,
            onEnter: play,
          });
        }
      },
    );
  }

  private build(api: AnimationApi, delay: number, register: (a: gsap.core.Animation) => gsap.core.Animation): void {
    const { gsap, SplitText } = api;
    const el = this.el;
    const base = { paused: true, delay, ease: 'Out', duration: DUR.l };

    switch (this.appReveal()) {
      case 'chars': {
        gsap.set(el, { perspective: 800 });
        SplitText.create(el, {
          type: 'words,chars',
          wordsClass: 'split-word',
          charsClass: 'split-char',
          smartWrap: true,
          autoSplit: true,
          onSplit: (self) =>
            register(
              gsap.fromTo(
                self.chars,
                { opacity: 0, yPercent: 50, rotateY: 90 },
                { ...base, opacity: 1, yPercent: 0, rotateY: 0, stagger: STAGGER * 0.5 },
              ),
            ),
        });
        break;
      }
      case 'chars-a': {
        gsap.set(el, { perspective: 800 });
        SplitText.create(el, {
          type: 'chars',
          charsClass: 'split-char',
          smartWrap: true,
          onSplit: (self) =>
            register(
              gsap.fromTo(
                self.chars,
                { opacity: 0, rotateX: 90, x: '1.2em', transformOrigin: 'center bottom' },
                { ...base, opacity: 1, rotateX: 0, x: 0, stagger: STAGGER },
              ),
            ),
        });
        break;
      }
      case 'lines': {
        SplitText.create(el, {
          type: 'lines',
          linesClass: 'split-line',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            register(gsap.fromTo(self.lines, { yPercent: 110 }, { ...base, yPercent: 0, stagger: STAGGER })),
        });
        break;
      }
      case 'fade': {
        const y = window.matchMedia(DESKTOP_QUERY).matches ? '3.333rem' : '2rem';
        register(gsap.fromTo(el, { opacity: 0, y }, { ...base, opacity: 1, y: 0 }));
        break;
      }
      case 'line': {
        register(
          gsap.fromTo(el, { clipPath: 'inset(0% 100% 0% 0%)' }, { ...base, clipPath: 'inset(0% 0% 0% 0%)', ease: 'InOut' }),
        );
        break;
      }
      case 'slide': {
        const inner = el.firstElementChild;
        const tl = gsap.timeline({ paused: true, delay, defaults: { duration: DUR.l, ease: 'InOut' } });
        tl.fromTo(
          el,
          { clipPath: 'polygon(100% 0%, 100% 0%, 101% 100%, 125% 100%)' },
          { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' },
          0,
        );
        if (inner) tl.fromTo(inner, { scale: 1.5, xPercent: 25 }, { scale: 1, xPercent: 0 }, 0);
        register(tl);
        break;
      }
      case 'mask': {
        const inner = el.firstElementChild;
        const tl = gsap.timeline({ paused: true, delay, defaults: { duration: DUR.l, ease: 'InOut' } });
        tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, 0);
        if (inner) tl.fromTo(inner, { scale: 1.2, yPercent: 8 }, { scale: 1, yPercent: 0, duration: DUR.l * 1.25, ease: 'Out' }, 0);
        register(tl);
        break;
      }
    }
  }
}
