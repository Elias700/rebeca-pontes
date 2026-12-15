import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BgShiftDirective, RevealDirective } from '../../core/animations';
import { BookingTopic, SITE, Treatment, bookingLink } from '../../core/data/site-content';
import { IconComponent } from '../../shared/icon/icon.component';

type TreatmentArea = 'Ortodontia' | 'Ortopedia facial' | 'Clínica';
type TreatmentGlyph = 'brackets' | 'aligner' | 'retainer' | 'growth' | 'care' | 'shine';

interface TreatmentCard extends Treatment {
  readonly area: TreatmentArea;
  readonly glyph: TreatmentGlyph;
  /** Para quem costuma ser indicado (texto curto, sem promessa de resultado). */
  readonly points: readonly string[];
  readonly topic: BookingTopic;
}

/**
 * TODO: conteúdo PROVISÓRIO, a confirmar com a Drª. Rebeca (AGENTS.md, seção 6 → Serviços).
 * Fica só nesta seção de propósito: não alimenta o JSON-LD (`availableService`) nem o formulário de contato.
 * Quando os serviços forem confirmados, mova a lista final para SITE.treatments e apague esta constante.
 * Texto revisado conforme o CFO: sem marcas, sem preço, sem promessa de resultado ou de prazo.
 */
const PLACEHOLDER_TREATMENTS: readonly TreatmentCard[] = [
  {
    area: 'Ortodontia',
    glyph: 'brackets',
    name: 'Aparelho fixo',
    description:
      'Corrige a posição dos dentes e a forma como eles se encaixam, com ajustes periódicos ao longo do tratamento.',
    points: ['Dentes desalinhados ou apinhados', 'Mordida que não encaixa bem', 'Adolescentes e adultos'],
    topic: 'orthodontics',
  },
  {
    area: 'Ortodontia',
    glyph: 'aligner',
    name: 'Alinhadores transparentes',
    description:
      'Placas transparentes e removíveis, trocadas em etapas planejadas. Exigem uso disciplinado durante a maior parte do dia.',
    points: ['Quem prefere um aparelho discreto', 'Rotina que permite o uso diário', 'Indicação após avaliação'],
    topic: 'orthodontics',
  },
  {
    area: 'Ortopedia facial',
    glyph: 'growth',
    name: 'Ortopedia facial infantil',
    description:
      'Acompanha e orienta o crescimento dos ossos da face e da arcada enquanto a criança ainda está em desenvolvimento.',
    points: ['Avaliação a partir dos 7 anos', 'Respiração e hábitos orais', 'Acompanhamento do crescimento'],
    topic: 'children',
  },
  {
    area: 'Ortodontia',
    glyph: 'retainer',
    name: 'Contenção',
    description:
      'Fase final do tratamento ortodôntico: ajuda a manter os dentes na posição planejada, com retornos periódicos.',
    points: ['Contenção fixa ou removível', 'Tempo de uso definido caso a caso', 'Revisões de acompanhamento'],
    topic: 'orthodontics',
  },
  {
    area: 'Clínica',
    glyph: 'care',
    name: 'Clínica geral e prevenção',
    description:
      'Consultas de rotina, limpeza e orientação de higiene para cuidar da saúde da boca antes, durante e depois de qualquer tratamento.',
    points: ['Check-up e limpeza', 'Orientação de higiene', 'Cuidado durante o uso de aparelho'],
    topic: 'general',
  },
  {
    area: 'Clínica',
    glyph: 'shine',
    name: 'Clareamento dental',
    description:
      'Indicado depois de uma avaliação da saúde dos dentes e da gengiva, com acompanhamento profissional em todas as etapas.',
    points: ['Avaliação prévia obrigatória', 'Técnica definida para cada caso', 'Orientações de cuidado'],
    topic: 'general',
  },
];

const AREAS: readonly TreatmentArea[] = ['Ortodontia', 'Ortopedia facial', 'Clínica'];

@Component({
  selector: 'app-treatments',
  imports: [RevealDirective, BgShiftDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="tratamentos" class="treatments section theme-tint" aria-labelledby="tratamentos-title" appBgShift="light">
      <div class="container">
        <div class="treatments__head">
          <div class="section-head">
            <p class="treatments__eyebrow" appReveal="fade">Tratamentos</p>
            <h2 id="tratamentos-title" appReveal="chars">Cuidado para <em>cada fase</em> do seu sorriso</h2>
            <p class="lead" appReveal="lines">
              Cada tratamento é indicado depois de uma avaliação cuidadosa, de acordo com a sua necessidade e com o que
              faz sentido para você.
            </p>
          </div>

          <ul role="list" class="treatments__areas" appReveal="fade" [revealDelay]="0.15">
            @for (a of areas; track a) {
              <li>{{ a }}</li>
            }
          </ul>
        </div>

        <ol role="list" class="treatments__grid">
          @for (t of cards; track t.name; let i = $index) {
            <li class="card" appReveal="fade" [revealIndex]="i % 3">
              <div class="card__top">
                <span class="card__glyph" aria-hidden="true">
                  <svg
                    viewBox="0 0 48 48"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    focusable="false"
                  >
                    @switch (t.glyph) {
                      @case ('brackets') {
                        <path d="M6 26c6-4 12-6 18-6s12 2 18 6" />
                        <rect x="9" y="19" width="6" height="6" rx="1.2" />
                        <rect x="21" y="16.5" width="6" height="6" rx="1.2" />
                        <rect x="33" y="19" width="6" height="6" rx="1.2" />
                        <path d="M12 30v6M24 28v8M36 30v6" opacity=".5" />
                      }
                      @case ('aligner') {
                        <path d="M8 22c0-5 7-9 16-9s16 4 16 9v4c0 5-7 9-16 9S8 31 8 26z" />
                        <path d="M13 22c0-3 5-5 11-5s11 2 11 5" opacity=".5" />
                        <path d="M18 18v5M24 17v6M30 18v5" opacity=".5" />
                      }
                      @case ('retainer') {
                        <path d="M8 30c0-9 7-16 16-16s16 7 16 16" />
                        <path d="M13 30c0-6 5-11 11-11s11 5 11 11" opacity=".5" />
                        <circle cx="8" cy="31" r="1.6" />
                        <circle cx="40" cy="31" r="1.6" />
                      }
                      @case ('growth') {
                        <path d="M10 38c2-10 7-18 14-22" />
                        <path d="M24 16c5-3 10-4 14-3-1 5-4 9-9 11" />
                        <path d="M18 24c-4-1-7-4-8-8 4-1 8 0 11 2" opacity=".5" />
                        <path d="M6 38h20" opacity=".5" />
                      }
                      @case ('care') {
                        <path
                          d="M17 9c-4 0-7 3-7 7.5 0 4 1.6 6.5 2.6 10.5 1 4.2 1.5 9 4 9 2.8 0 2.3-7.5 7.4-7.5s4.6 7.5 7.4 7.5c2.5 0 3-4.8 4-9 1-4 2.6-6.5 2.6-10.5C38 12 35 9 31 9c-3 0-4.4 1.8-7 1.8S20 9 17 9z"
                        />
                        <path d="M19 18.5h10M24 13.5v10" opacity=".5" />
                      }
                      @case ('shine') {
                        <path
                          d="M17 11c-4 0-7 3-7 7.5 0 4 1.6 6.5 2.6 10.5 1 4.2 1.5 9 4 9 2.8 0 2.3-7.5 7.4-7.5s4.6 7.5 7.4 7.5c2.5 0 3-4.8 4-9 1-4 2.6-6.5 2.6-10.5C38 14 35 11 31 11c-3 0-4.4 1.8-7 1.8S20 11 17 11z"
                        />
                        <path d="M40 4v6M37 7h6" opacity=".6" />
                        <path d="M17 18c1-2 2.5-2.6 4-2.6" opacity=".5" />
                      }
                    }
                  </svg>
                </span>
                <span class="card__area">{{ t.area }}</span>
              </div>

              <h3 class="card__title">{{ t.name }}</h3>
              <p class="card__text">{{ t.description }}</p>

              @if (t.points.length) {
                <ul role="list" class="card__points">
                  @for (p of t.points; track p) {
                    <li>{{ p }}</li>
                  }
                </ul>
              }

              <a class="card__link" [href]="links[t.topic]" target="_blank" rel="noopener">
                Agendar avaliação
                <span class="visually-hidden">para {{ t.name }} (abre em nova aba)</span>
                <app-icon name="arrow-up-right" />
              </a>
            </li>
          }
        </ol>

        <div class="treatments__cta" appReveal="fade">
          <app-icon name="tooth" />
          <p>
            <strong>Não sabe qual tratamento é o seu?</strong>
            Tudo começa pela avaliação. Nela você entende o que o seu sorriso precisa e conhece as opções antes de
            decidir.
          </p>
          <a class="btn" [href]="links.general" target="_blank" rel="noopener">
            Agendar avaliação <span class="visually-hidden">(abre em nova aba)</span>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    @use 'mixins' as *;

    .treatments__head {
      display: grid;
      gap: var(--space-m);
      margin-bottom: var(--space-xl);

      .section-head {
        margin-bottom: 0;
      }

      @include from($bp-lg) {
        grid-template-columns: 1fr auto;
        align-items: end;
        gap: var(--space-xl);
      }
    }

    .treatments__eyebrow {
      @include label;
      color: var(--color-brand);
    }

    .treatments__areas {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2xs);

      li {
        @include label;
        padding: 0.55rem 1rem;
        border: 1px solid var(--color-line);
        border-radius: 999px;
        color: var(--color-brand);
        letter-spacing: 0.16em;
      }
    }

    .treatments__grid {
      display: grid;
      gap: var(--space-s);

      @include from($bp-md) {
        grid-template-columns: repeat(2, 1fr);
        gap: var(--space-m);
      }
      @include from($bp-xl) {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    .card {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: var(--space-s);
      padding: var(--space-l) var(--space-m);
      border: 1px solid var(--color-line);
      border-radius: var(--radius-m);
      background: var(--color-bg);
      transition:
        transform var(--dur-s) var(--ease-out),
        border-color var(--dur-s) var(--ease-out),
        box-shadow var(--dur-s) var(--ease-out);

      @include from($bp-md) {
        padding: var(--space-l);
      }

      @include hover {
        transform: translateY(-4px);
        border-color: var(--color-brand);
        box-shadow: 0 1.5rem 3rem -2rem color-mix(in srgb, var(--color-brand-darker) 45%, transparent);

        .card__glyph {
          background: var(--color-brand);
          color: var(--color-on-dark);
        }
      }

      @include reduced-motion {
        transition: none;
        &:hover {
          transform: none;
        }
      }
    }

    .card__top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-s);
      margin-bottom: var(--space-2xs);
    }

    .card__glyph {
      display: grid;
      place-items: center;
      width: 4rem;
      height: 4rem;
      border-radius: 50%;
      background: var(--color-tint);
      color: var(--color-brand);
      transition:
        background-color var(--dur-s) var(--ease-out),
        color var(--dur-s) var(--ease-out);

      svg {
        width: 2.5rem;
        height: 2.5rem;
      }
    }

    .card__area {
      @include label;
      color: var(--color-muted);
      letter-spacing: 0.16em;
      text-align: right;
    }

    .card__title {
      color: var(--color-brand);
    }

    .card__text {
      color: var(--color-muted);
    }

    .card__points {
      display: grid;
      gap: 0.4rem;
      margin-top: auto;
      padding-top: var(--space-s);
      border-top: 1px solid var(--color-line);
      font-size: var(--fs-small);

      li {
        position: relative;
        padding-left: 1.25rem;

        &::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0.62em;
          width: 0.5rem;
          height: 1px;
          background: var(--color-brand);
        }
      }
    }

    .card__link {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      align-self: flex-start;
      min-height: 44px;
      color: var(--color-brand);
      font-weight: 500;
      text-decoration: underline;
      text-decoration-color: transparent;
      text-underline-offset: 0.3em;
      transition: text-decoration-color var(--dur-s) var(--ease-out);

      app-icon {
        transition: transform var(--dur-s) var(--ease-out);
      }

      @include hover {
        text-decoration-color: currentColor;

        app-icon {
          transform: translate(2px, -2px);
        }
      }
    }

    .treatments__cta {
      display: grid;
      gap: var(--space-m);
      align-items: center;
      margin-top: var(--space-xl);
      padding: var(--space-l) var(--space-m);
      border-radius: var(--radius-m);
      background: var(--color-brand-darker);
      color: var(--color-on-dark);

      app-icon {
        font-size: 2.25rem;
      }

      p {
        max-width: 40rem;
      }

      strong {
        display: block;
        margin-bottom: 0.25rem;
        font-family: var(--font-display);
        font-size: var(--fs-h3);
        font-weight: 500;
        line-height: 1.15;
      }

      .btn {
        --btn-bg: var(--color-on-dark);
        --btn-fg: var(--color-brand-darker);
        --btn-fill: var(--color-tint-strong);
        justify-self: start;
      }

      @include from($bp-lg) {
        grid-template-columns: auto 1fr auto;
        gap: var(--space-l);
        padding: var(--space-l);
      }
    }
  `,
})
export class TreatmentsComponent {
  /** Usa os serviços confirmados quando existirem; até lá, a lista provisória desta seção. */
  protected readonly cards: readonly TreatmentCard[] = SITE.treatments.length
    ? SITE.treatments.map((t) => ({ ...t, area: 'Clínica', glyph: 'care', points: [], topic: 'general' }))
    : PLACEHOLDER_TREATMENTS;

  protected readonly areas = AREAS;

  protected readonly links: Record<BookingTopic, string> = {
    general: bookingLink('general').href,
    orthodontics: bookingLink('orthodontics').href,
    children: bookingLink('children').href,
  };
}
