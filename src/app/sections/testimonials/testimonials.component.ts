import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BgShiftDirective, RevealDirective } from '../../core/animations';
import { TESTIMONIALS } from '../../core/data/testimonials';

/** Só renderiza com depoimentos reais e `enabled: true` em testimonials.ts. */
@Component({
  selector: 'app-testimonials',
  imports: [RevealDirective, BgShiftDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (data.enabled && data.items.length) {
      <section id="depoimentos" class="testimonials section theme-tint" aria-labelledby="depoimentos-title" appBgShift="light">
        <div class="container">
          <div class="section-head section-head--center">
            <h2 id="depoimentos-title" appReveal="chars">O que dizem <em>nossos pacientes</em></h2>
          </div>
          <ul role="list" class="testimonials__list">
            @for (t of data.items; track $index; let i = $index) {
              <li appReveal="fade" [revealIndex]="i % 3">
                <figure>
                  <blockquote>“{{ t.text }}”</blockquote>
                  <figcaption>{{ t.author }} · <span class="label">via {{ t.source }}</span></figcaption>
                </figure>
              </li>
            }
          </ul>
        </div>
      </section>
    }
  `,
  styles: `
    @use 'mixins' as *;
    .testimonials__list {
      display: grid;
      gap: var(--space-l);
      @include from($bp-md) {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    blockquote {
      font-family: var(--font-display);
      font-size: 1.5rem;
      line-height: 1.3;
      margin-bottom: var(--space-s);
    }
  `,
})
export class TestimonialsComponent {
  protected readonly data = TESTIMONIALS;
}
