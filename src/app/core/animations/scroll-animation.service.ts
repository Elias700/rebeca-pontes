import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, NgZone, PLATFORM_ID, inject, signal } from '@angular/core';
import type { gsap as Gsap } from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import type { SplitText as SplitTextType } from 'gsap/SplitText';
import type Lenis from 'lenis';
import { registerEases } from './motion';

export interface AnimationApi {
  readonly gsap: typeof Gsap;
  readonly ScrollTrigger: typeof ScrollTriggerType;
  readonly SplitText: typeof SplitTextType;
  readonly lenis: Lenis | null;
  readonly reducedMotion: boolean;
}

export type SectionTheme = 'light' | 'dark';

declare global {
  interface Window {
    __introEnd?: number;
  }
}

/**
 * Inicializa GSAP + ScrollTrigger + SplitText + CustomEase + Lenis (port do clone).
 * Só roda no navegador: as libs são importadas dinamicamente, então não entram
 * no bundle do servidor nem no bundle inicial do cliente.
 */
@Injectable({ providedIn: 'root' })
export class ScrollAnimationService {
  private readonly zone = inject(NgZone);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private boot$: Promise<AnimationApi> | null = null;
  private api: AnimationApi | null = null;
  private lockCount = 0;

  /** Tema da seção sob o header (troca de cor, como no clone). */
  readonly headerTheme = signal<SectionTheme>('light');
  /** true depois de rolar um pouco (header ganha fundo). */
  readonly scrolled = signal(false);

  /**
   * Resolve com as libs prontas. No servidor nunca resolve; chame só dentro de
   * afterNextRender().
   */
  ready(): Promise<AnimationApi> {
    if (!this.isBrowser) {
      return new Promise<AnimationApi>(() => undefined);
    }
    this.boot$ ??= this.zone.runOutsideAngular(() => this.boot());
    return this.boot$;
  }

  /** Segundos que faltam para a intro (CSS) terminar. */
  introDelay(): number {
    const win = this.document.defaultView;
    const end = win?.__introEnd ?? 0;
    return Math.max(0, (end - win!.performance.now()) / 1000);
  }

  /** Rola até a seção compensando o header fixo e move o foco para ela. */
  scrollToSection(id: string): void {
    if (!this.isBrowser) return;
    const target = this.document.getElementById(id);
    if (!target) return;
    const header = this.document.querySelector<HTMLElement>('.site-header');
    const offset = id === 'inicio' ? 0 : -(header?.offsetHeight ?? 0) + 1;
    const focus = (): void => {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };

    const win = this.document.defaultView!;
    win.history.replaceState(null, '', id === 'inicio' ? win.location.pathname : `#${id}`);

    const lenis = this.api?.lenis;
    if (lenis) {
      // O Lenis já desconta o scroll-padding-top do <html> (= altura do header).
      lenis.scrollTo(target, { duration: 1.4, onComplete: focus });
    } else {
      const reduced = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const top = target.getBoundingClientRect().top + win.scrollY + offset;
      win.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
      focus();
    }
  }

  /** Trava o scroll (menu aberto). */
  lockScroll(): void {
    if (!this.isBrowser) return;
    this.lockCount++;
    const html = this.document.documentElement;
    const win = this.document.defaultView!;
    html.style.setProperty('--scrollbar-width', `${win.innerWidth - html.clientWidth}px`);
    html.classList.add('is-locked');
    this.api?.lenis?.stop();
  }

  unlockScroll(): void {
    if (!this.isBrowser || this.lockCount === 0) return;
    this.lockCount--;
    if (this.lockCount > 0) return;
    this.document.documentElement.classList.remove('is-locked');
    this.api?.lenis?.start();
  }

  refresh(): void {
    this.sortAndRefresh();
  }

  private sortAndRefresh(): void {
    const st = this.api?.ScrollTrigger;
    if (!st) return;
    st.sort();
    st.refresh();
  }

  private async boot(): Promise<AnimationApi> {
    const [{ gsap }, { ScrollTrigger }, { SplitText }, { CustomEase }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('gsap/SplitText'),
      import('gsap/CustomEase'),
    ]);
    gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
    registerEases(CustomEase);

    const win = this.document.defaultView!;
    const html = this.document.documentElement;
    const reducedMotion = win.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis: Lenis | null = null;
    if (!reducedMotion) {
      const { default: LenisCtor } = await import('lenis');
      lenis = new LenisCtor({
        duration: 1.2,
        smoothWheel: true,
        touchMultiplier: 2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (time: number): void => lenis!.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      if (this.lockCount > 0) lenis.stop();
    }

    // Header: fundo depois de rolar
    const updateScrolled = (): void => this.scrolled.set(win.scrollY > 80);
    updateScrolled();
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: updateScrolled });

    // Recalcula gatilhos quando fontes/imagens mudam o layout.
    this.document.fonts?.ready.then(() => this.sortAndRefresh());
    if (this.document.readyState !== 'complete') {
      win.addEventListener('load', () => this.sortAndRefresh(), { once: true });
    }
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    let lastHeight = this.document.body.offsetHeight;
    new ResizeObserver(() => {
      const h = this.document.body.offsetHeight;
      if (Math.abs(h - lastHeight) < 2) return;
      lastHeight = h;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => this.sortAndRefresh(), 150);
    }).observe(this.document.body);

    this.api = { gsap, ScrollTrigger, SplitText, lenis, reducedMotion };

    // Diretivas aplicam os estados iniciais em microtasks logo após este resolve;
    // a classe entra no próximo frame, antes da pintura, desligando o failsafe CSS.
    // Os gatilhos são então reordenados pela posição na página: quem está abaixo de
    // uma seção com pin precisa ser calculado depois dela.
    win.requestAnimationFrame(() => {
      html.classList.add('anim-ready');
      this.sortAndRefresh();
    });
    return this.api;
  }
}
