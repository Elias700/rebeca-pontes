import type { CustomEase } from 'gsap/CustomEase';

/** Tempos do site de referência (docs/clone-analysis.md). */
export const DUR = { s: 0.4, m: 0.8, l: 1.2 } as const;
export const STAGGER = 0.1;
/** Abaixo disso, pins, scroll horizontal e parallax pesado viram reveals simples. */
export const DESKTOP_QUERY = '(min-width: 992px)';
export const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine) and (min-width: 992px)';

/** Curvas do clone, registradas com os mesmos nomes. */
export function registerEases(customEase: typeof CustomEase): void {
  customEase.create('Out', '0.25,1,0.5,1');
  customEase.create('In', '0.5,0,0.75,0');
  customEase.create('InOut', '0.75,0,0.25,1');
  customEase.create('Ease', '0.25,0.1,0.25,1');
  customEase.create('diveIn', '0.6,0,0,1');
  customEase.create('horScroll', '0.25,0,0.75,1');
  customEase.create('Write', '0.333,0,0.667,1');
}
