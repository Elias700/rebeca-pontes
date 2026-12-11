import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BgShiftDirective, DrawSvgDirective, ParallaxDirective, RevealDirective } from '../../core/animations';

interface Step {
  readonly title: string;
  readonly text: string;
}

const STEPS: readonly Step[] = [
  { title: 'Avaliação', text: 'Conversa, exame clínico e, quando necessário, a indicação de exames complementares.' },
  { title: 'Planejamento', text: 'Com os exames em mãos, você conhece as opções de tratamento e tira suas dúvidas.' },
  { title: 'Tratamento', text: 'As etapas seguem o plano combinado, com consultas periódicas.' },
  {
    title: 'Acompanhamento e contenção',
    text: 'Depois do tratamento, a contenção e os retornos ajudam a manter a posição dos dentes.',
  },
];

@Component({
  selector: 'app-first-visit',
  imports: [NgOptimizedImage, RevealDirective, ParallaxDirective, DrawSvgDirective, BgShiftDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="como-funciona"
      class="visit section theme-light"
      aria-labelledby="como-funciona-title"
      appBgShift="light"
    >
      <div class="container visit__grid">
        <div class="visit__media" data-parallax-wrap>
          <div class="visit__circle" appReveal="mask">
            <div class="visit__img" appParallax="ctn-up" [parallaxStrength]="0.5">
              <img
                ngSrc="consultorio"
                fill
                sizes="(min-width: 992px) 36vw, 80vw"
                alt="Drª. Rebeca Pontes sorrindo em um consultório, de blusa magenta"
              />
            </div>
          </div>
          <svg class="visit__orbit" viewBox="0 0 200 200" aria-hidden="true" appDrawSvg [drawScrub]="true">
            <circle cx="100" cy="100" r="99" vector-effect="non-scaling-stroke" />
          </svg>
        </div>

        <div>
          <div class="section-head">
            <h2 id="como-funciona-title" appReveal="chars">Da avaliação <em>à contenção</em></h2>
            <p class="lead" appReveal="lines">Você entende cada etapa antes de começar.</p>
          </div>

          <ol role="list" class="visit__steps">
            @for (s of steps; track s.title; let i = $index) {
              <li class="visit__step">
                <span class="visit__rule" appReveal="line" aria-hidden="true"></span>
                <span class="visit__n" appReveal="fade" aria-hidden="true">{{ (i + 1).toString().padStart(2, '0') }}</span>
                <div appReveal="fade" [revealDelay]="0.1">
                  <h3>{{ s.title }}</h3>
                  <p>{{ s.text }}</p>
                </div>
              </li>
            }
          </ol>
        </div>
      </div>
    </section>
  `,
  styles: `
    @use 'mixins' as *;

    .visit__grid {
      display: grid;
      gap: var(--space-xl);
      align-items: start;

      @include from($bp-lg) {
        grid-template-columns: 0.9fr 1fr;
      }
    }

    .visit__media {
      position: relative;
      width: min(100%, 30rem);
      margin-inline: auto;
      aspect-ratio: 1;

      @include from($bp-lg) {
        position: sticky;
        top: calc(var(--header-h) + var(--space-l));
      }
    }

    .visit__circle {
      position: absolute;
      inset: 0;
      overflow: hidden;
      border-radius: 50%;
      background: radial-gradient(circle at 50% 70%, var(--color-tint-strong), var(--color-tint) 70%);
    }

    .visit__img {
      position: absolute;
      inset: -8% -2% -14%;

      img {
        object-fit: cover;
        object-position: 50% 0;
      }
    }

    .visit__orbit {
      position: absolute;
      inset: -4%;
      width: 108%;
      height: 108%;
      fill: none;
      stroke: var(--color-brand);
      stroke-width: 1;
      opacity: 0.5;
      transform: rotate(-90deg);
      pointer-events: none;
    }

    .visit__steps {
      display: grid;
    }

    .visit__step {
      position: relative;
      display: grid;
      grid-template-columns: 3.5rem 1fr;
      gap: var(--space-s);
      padding-block: var(--space-l);

      h3 {
        margin-bottom: var(--space-2xs);
        color: var(--color-brand);
      }
      p {
        color: var(--color-muted);
      }
    }

    .visit__rule {
      position: absolute;
      inset: 0 0 auto;
      height: 1px;
      background: var(--color-line);
    }

    .visit__n {
      font-family: var(--font-display);
      font-size: 1.75rem;
      font-style: italic;
      line-height: 1.1;
      color: var(--color-brand);
    }
  `,
})
export class FirstVisitComponent {
  protected readonly steps = STEPS;
}
