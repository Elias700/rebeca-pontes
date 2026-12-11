import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BgShiftDirective, RevealDirective } from '../../core/animations';
import { SITE, bookingLink } from '../../core/data/site-content';
import { IconComponent } from '../../shared/icon/icon.component';

/**
 * Estrutura pronta. Os tratamentos vêm de SITE.treatments (TODO: confirmar com a Drª. Rebeca).
 * Enquanto a lista estiver vazia, mostra uma mensagem neutra (sem inventar serviços).
 */
@Component({
  selector: 'app-treatments',
  imports: [RevealDirective, BgShiftDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="tratamentos" class="treatments section theme-tint" aria-labelledby="tratamentos-title" appBgShift="light">
      <div class="container">
        <div class="section-head">
          <h2 id="tratamentos-title" appReveal="chars">Cuidado para <em>cada fase</em> do seu sorriso</h2>
          <p class="lead" appReveal="lines">
            Cada tratamento é indicado depois de uma avaliação cuidadosa, de acordo com a sua necessidade e com o que
            faz sentido para você.
          </p>
        </div>

        @if (treatments.length) {
          <ol role="list" class="treatments__list">
            @for (t of treatments; track t.name; let i = $index) {
              <li class="treatments__item" appReveal="fade" [revealIndex]="i % 3">
                <span class="treatments__n" aria-hidden="true">{{ (i + 1).toString().padStart(2, '0') }}</span>
                <h3>{{ t.name }}</h3>
                <p>{{ t.description }}</p>
              </li>
            }
          </ol>
        } @else {
          <div class="treatments__empty" appReveal="fade">
            <app-icon name="tooth" />
            <p>
              Os tratamentos são indicados depois da avaliação, de acordo com a necessidade de cada pessoa. Se tiver uma dúvida específica, fale com a gente.
            </p>
            <a class="btn btn--ghost" [href]="booking.href" target="_blank" rel="noopener">
              Tirar dúvidas <span class="visually-hidden">(abre em nova aba)</span>
            </a>
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    @use 'mixins' as *;

    .treatments__list {
      display: grid;
      border-top: 1px solid var(--color-line);

      @include from($bp-md) {
        grid-template-columns: repeat(2, 1fr);
        column-gap: var(--space-xl);
      }
      @include from($bp-xl) {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    .treatments__item {
      display: grid;
      gap: var(--space-xs);
      align-content: start;
      padding-block: var(--space-l);
      border-bottom: 1px solid var(--color-line);

      h3 {
        color: var(--color-brand);
      }
      p {
        color: var(--color-muted);
      }
    }

    .treatments__n {
      @include label;
      color: var(--color-brand);
    }

    .treatments__empty {
      display: grid;
      justify-items: start;
      gap: var(--space-m);
      max-width: 40rem;
      padding: var(--space-l);
      border: 1px solid var(--color-line);
      border-radius: var(--radius-m);
      background: var(--color-bg);

      app-icon {
        font-size: 2.25rem;
        color: var(--color-brand);
      }
    }
  `,
})
export class TreatmentsComponent {
  protected readonly treatments = SITE.treatments;
  protected readonly booking = bookingLink();
}
