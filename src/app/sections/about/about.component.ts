import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BgShiftDirective, ParallaxDirective, RevealDirective } from '../../core/animations';
import { SITE, bookingLink } from '../../core/data/site-content';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-about',
  imports: [NgOptimizedImage, RevealDirective, ParallaxDirective, BgShiftDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="sobre" class="about section theme-dark" aria-labelledby="sobre-title" appBgShift="dark">
      <div class="container about__grid">
        <figure class="about__media" data-parallax-wrap>
          <div class="about__frame" appReveal="slide">
            <div class="about__img" appParallax="img" [parallaxStrength]="0.6">
              <img
                ngSrc="sobre"
                fill
                sizes="(min-width: 992px) 40vw, 92vw"
                alt="Retrato da Drª. Rebeca Pontes sorrindo, de blazer branco"
              />
            </div>
          </div>
        </figure>

        <div class="about__text">
          <h2 id="sobre-title" appReveal="chars">O sorriso <em>no lugar</em></h2>
          <p class="lead" appReveal="lines">
            A Drª. Rebeca Pontes é cirurgiã-dentista formada pela UFBA e atende no Helbor Cosmopolitan, em Alphaville,
            Salvador.
          </p>

          @if (site.professional.education.length) {
            <ul role="list" class="about__list" appReveal="fade">
              @for (item of site.professional.education; track item) {
                <li>{{ item }}</li>
              }
            </ul>
          }

          <p class="about__id" appReveal="fade">
            <span>{{ site.professional.name }}</span>
            <span>{{ site.professional.jobTitle }}</span>
            <span>CRO-BA {{ site.professional.cro }}</span>
          </p>

          <div appReveal="fade">
            <a class="btn btn--light" [href]="booking.href" target="_blank" rel="noopener">
              Agende sua avaliação <app-icon name="arrow-up-right" />
              <span class="visually-hidden">(abre em nova aba)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    @use 'mixins' as *;

    .about__grid {
      display: grid;
      gap: var(--space-xl);
      align-items: center;

      @include from($bp-lg) {
        grid-template-columns: 0.85fr 1fr;
      }
    }

    .about__media {
      width: min(100%, 32rem);
      margin-inline: auto;
    }

    .about__frame {
      position: relative;
      aspect-ratio: 4 / 5;
      overflow: hidden;
      border-radius: var(--radius-arch);
      background: var(--color-brand-darker);
    }

    .about__img {
      position: absolute;
      inset: -12% 0;

      img {
        object-fit: cover;
        object-position: 50% 30%;
      }
    }

    .about__text {
      display: grid;
      gap: var(--space-m);
      justify-items: start;

      h2 em {
        color: var(--color-accent-light);
      }
      p {
        max-width: 36rem;
      }
    }

    .about__list {
      display: grid;
      gap: 0.4rem;
      padding-left: 1.1rem;
    }

    .about__id {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem 1.25rem;
      padding-block: var(--space-s);
      border-block: 1px solid var(--color-line);
      @include label;
      font-size: 0.6875rem;
      color: var(--color-accent-light);
    }
  `,
})
export class AboutComponent {
  protected readonly site = SITE;
  protected readonly booking = bookingLink();
}
