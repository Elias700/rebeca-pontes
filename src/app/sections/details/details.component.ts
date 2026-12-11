import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BgShiftDirective, HorizontalScrollDirective, ParallaxDirective, RevealDirective } from '../../core/animations';

interface Value {
  readonly title: string;
  readonly text: string;
}

const VALUES: readonly Value[] = [
  { title: 'Escuta', text: 'A consulta começa pelo que você percebe no seu sorriso e pelo que espera do tratamento.' },
  { title: 'Planejamento', text: 'Cada caso é estudado antes de começar, com as etapas explicadas para você.' },
  { title: 'Clareza', text: 'Você conhece as opções, os cuidados e os limites de cada uma antes de decidir.' },
  { title: 'Acompanhamento', text: 'Consultas periódicas durante o tratamento e atenção à fase de contenção.' },
];

@Component({
  selector: 'app-details',
  imports: [NgOptimizedImage, HorizontalScrollDirective, RevealDirective, ParallaxDirective, BgShiftDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="detalhes" class="details theme-light" aria-labelledby="detalhes-title" appBgShift="light" appHorizontalScroll>
      <div class="details__track" data-h-track>
        <header class="details__intro">
          <h2 id="detalhes-title" appReveal="chars">Um passo <em>de cada vez</em></h2>
          <p class="lead" appReveal="lines">
            O cuidado com o sorriso acontece por etapas, e você participa de todas elas.
          </p>
        </header>

        @for (v of values; track v.title; let i = $index) {
          <article class="details__card" data-h-item [attr.aria-labelledby]="'valor-' + i">
            <span class="details__letter display" aria-hidden="true">{{ i + 1 }}</span>
            <span class="details__line" aria-hidden="true"></span>
            <h3 [id]="'valor-' + i">{{ v.title }}</h3>
            <p>{{ v.text }}</p>
          </article>
          @if (i === 1) {
            <figure class="details__photo" data-h-item data-parallax-wrap>
              <div class="details__photo-img" appParallax="img" [parallaxStrength]="0.5">
                <img
                  ngSrc="escovas"
                  fill
                  sizes="(min-width: 992px) 36vw, 92vw"
                  alt="Drª. Rebeca Pontes de uniforme azul, segurando três escovas de dentes"
                />
              </div>
            </figure>
          }
        }
      </div>
    </section>
  `,
  styles: `
    @use 'mixins' as *;

    // Layout em linha só com .is-horizontal (adicionada pela diretiva ≥992px).
    .details {
      overflow: clip;
      padding-block: var(--space-section);

      &.is-horizontal {
        padding-block: 0;
      }
    }

    .details__track {
      display: grid;
      gap: var(--space-l);
      width: min(100% - 2 * var(--gutter), var(--container));
      margin-inline: auto;

      @include from($bp-md) {
        grid-template-columns: 1fr 1fr;
      }
      @include from($bp-lg) {
        grid-template-columns: repeat(3, 1fr);
      }

      .is-horizontal & {
        display: flex;
        align-items: center;
        gap: clamp(2rem, 4vw, 5rem);
        width: 100%;
        height: 100svh;
        padding: calc(var(--header-h) + 1rem) var(--gutter) 2rem max(var(--gutter), (100vw - var(--container)) / 2);
        will-change: transform;
      }
    }

    .details__intro {
      display: grid;
      gap: var(--space-m);
      align-content: center;

      @include from($bp-md) {
        grid-column: 1 / -1;
      }
      .is-horizontal & {
        flex: 0 0 min(34rem, 40vw);
      }

      h2 em {
        color: var(--color-brand);
      }
    }

    .details__card {
      position: relative;
      display: grid;
      align-content: start;
      gap: var(--space-s);
      padding: var(--space-l) var(--space-m);
      border: 1px solid var(--color-line);
      border-radius: var(--radius-arch);
      background: var(--color-bg);
      text-align: center;
      justify-items: center;

      .is-horizontal & {
        flex: 0 0 clamp(18rem, 24vw, 22rem);
        min-height: min(30rem, 62svh);
        align-content: center;
      }

      h3 {
        color: var(--color-brand);
      }
      p {
        color: var(--color-muted);
        max-width: 22rem;
      }
    }

    .details__letter {
      font-size: clamp(5rem, 3rem + 6vw, 8rem);
      font-style: italic;
      line-height: 0.9;
      color: var(--color-brand);
    }

    .details__line {
      width: 2.5rem;
      height: 1px;
      background: var(--color-brand);
    }

    .details__photo {
      position: relative;
      aspect-ratio: 4 / 5;
      overflow: hidden;
      border-radius: var(--radius-m);

      .is-horizontal & {
        flex: 0 0 auto;
        height: min(36rem, 72svh);
      }
    }

    .details__photo-img {
      position: absolute;
      inset: -8% 0;

      img {
        object-fit: cover;
      }
    }
  `,
})
export class DetailsComponent {
  protected readonly values = VALUES;
}
