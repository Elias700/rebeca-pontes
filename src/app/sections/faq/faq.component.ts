import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BgShiftDirective, RevealDirective } from '../../core/animations';
import { FAQ } from '../../core/data/site-content';
import { IconComponent } from '../../shared/icon/icon.component';

/**
 * Accordion acessível (botão com aria-expanded/aria-controls). O clone animava
 * `height`; aqui o painel abre direto e o conteúdo entra com fade/translate.
 * As respostas ficam no HTML do SSR (hidden só depois da hidratação não é usado:
 * o atributo hidden é o estado inicial, e o FAQPage do JSON-LD repete o texto).
 */
@Component({
  selector: 'app-faq',
  imports: [RevealDirective, BgShiftDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="duvidas" class="faq section theme-light" aria-labelledby="duvidas-title" appBgShift="light">
      <div class="container faq__grid">
        <div class="section-head">
          <h2 id="duvidas-title" appReveal="chars">Perguntas <em>que sempre</em> chegam até nós</h2>
        </div>

        <div class="faq__list">
          @for (item of faq; track item.question; let i = $index) {
            <div class="faq__item" [class.is-open]="open() === i" appReveal="fade" [revealIndex]="i">
              <h3>
                <button
                  type="button"
                  class="faq__q"
                  [id]="'faq-q-' + i"
                  [attr.aria-expanded]="open() === i"
                  [attr.aria-controls]="'faq-a-' + i"
                  (click)="toggle(i)"
                >
                  <span>{{ item.question }}</span>
                  <app-icon name="plus" class="faq__icon" />
                </button>
              </h3>
              <div class="faq__a" role="region" [id]="'faq-a-' + i" [attr.aria-labelledby]="'faq-q-' + i" [hidden]="open() !== i">
                <p>{{ item.answer }}</p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    @use 'mixins' as *;

    .faq__grid {
      display: grid;
      gap: var(--space-l);

      @include from($bp-lg) {
        grid-template-columns: 0.8fr 1fr;
        align-items: start;
      }
    }

    .faq__list {
      border-top: 1px solid var(--color-line);
    }

    .faq__item {
      border-bottom: 1px solid var(--color-line);
    }

    h3 {
      font-size: inherit;
    }

    .faq__q {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-m);
      width: 100%;
      min-height: 44px;
      padding: var(--space-m) 0;
      border: 0;
      background: none;
      color: var(--color-ink);
      text-align: left;
      font-family: var(--font-display);
      font-size: clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem);
      line-height: 1.2;
      transition: color var(--dur-m) var(--ease-out);

      @include hover {
        color: var(--color-brand);
      }
    }

    .faq__icon {
      font-size: 1.5rem;
      color: var(--color-brand);
      transition: transform var(--dur-m) var(--ease-in-out);

      .is-open & {
        transform: rotate(-135deg);
      }
    }

    .faq__a {
      padding-bottom: var(--space-m);
      max-width: 40rem;
      color: var(--color-muted);

      &:not([hidden]) p {
        animation: faq-in var(--dur-m) var(--ease-out);
      }
    }

    @keyframes faq-in {
      from {
        opacity: 0;
        transform: translateY(-0.75rem);
      }
    }
  `,
})
export class FaqComponent {
  protected readonly faq = FAQ;
  protected readonly open = signal<number | null>(0);

  protected toggle(i: number): void {
    this.open.update((current) => (current === i ? null : i));
  }
}
