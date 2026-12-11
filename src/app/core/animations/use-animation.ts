import { DestroyRef, afterNextRender, inject } from '@angular/core';
import { AnimationApi, ScrollAnimationService } from './scroll-animation.service';

type Setup = (api: AnimationApi, service: ScrollAnimationService) => void | (() => void);

/**
 * Executa `setup` só no navegador, depois da primeira renderização, dentro de um
 * gsap.context() com escopo no elemento. Tudo (tweens, ScrollTriggers, SplitText,
 * matchMedia) é revertido no destroy. Com prefers-reduced-motion, não roda
 * (conteúdo aparece direto), a menos que `allowReducedMotion` seja true.
 * Precisa ser chamado em contexto de injeção (construtor).
 */
export function useAnimation(scope: () => Element, setup: Setup, options: { allowReducedMotion?: boolean } = {}): void {
  const service = inject(ScrollAnimationService);
  let ctx: gsap.Context | null = null;
  let destroyed = false;

  inject(DestroyRef).onDestroy(() => {
    destroyed = true;
    ctx?.revert();
    ctx = null;
  });

  afterNextRender(() => {
    service.ready().then((api) => {
      if (destroyed || (api.reducedMotion && !options.allowReducedMotion)) return;
      ctx = api.gsap.context(() => setup(api, service), scope());
    });
  });
}
