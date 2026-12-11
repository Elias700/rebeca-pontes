import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { inject } from '@angular/core';
import { BgShiftDirective, ImageZoomDirective, RevealDirective } from '../../core/animations';
import { SITE } from '../../core/data/site-content';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-location',
  imports: [RevealDirective, BgShiftDirective, ImageZoomDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="localizacao" class="location section theme-dark" aria-labelledby="localizacao-title" appBgShift="dark">
      <div class="container location__grid">
        <div class="location__text">
          <h2 id="localizacao-title" appReveal="chars">Alphaville, <em>Salvador</em></h2>

          <address class="location__address" appReveal="fade">
            <app-icon name="pin" />
            <span>
              @for (line of site.address.lines; track line) {
                {{ line }}<br />
              }
            </span>
          </address>

          @if (site.openingHours.length) {
            <div class="location__hours" appReveal="fade">
              <app-icon name="clock" />
              <ul role="list">
                @for (h of site.openingHours; track h.label) {
                  <li>{{ h.label }}: {{ h.opens }} às {{ h.closes }}</li>
                }
              </ul>
            </div>
          }

          <div class="location__actions" appReveal="fade">
            <a class="btn btn--light" [href]="site.address.mapsUrl" target="_blank" rel="noopener">
              <app-icon name="route" /> Como chegar
              <span class="visually-hidden">(abre o Google Maps em nova aba)</span>
            </a>
            <a class="btn btn--ghost-light" [href]="site.address.wazeUrl" target="_blank" rel="noopener">
              Abrir no Waze <span class="visually-hidden">(abre em nova aba)</span>
            </a>
          </div>
        </div>

        <div class="location__map-wrap">
          <div class="location__map" appImageZoom [zoomFrom]="0.85" [zoomTo]="1" zoomOrigin="50% 50%" zoomStart="top bottom" zoomEnd="top 35%">
            @defer (on viewport) {
              <iframe
                [src]="embedUrl"
                title="Mapa do consultório da Drª. Rebeca Pontes no Helbor Cosmopolitan, em Alphaville, Salvador"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen
              ></iframe>
            } @placeholder {
              <a class="location__placeholder" [href]="site.address.mapsUrl" target="_blank" rel="noopener">
                <app-icon name="pin" />
                <span>Ver no mapa</span>
                <span class="visually-hidden">(abre o Google Maps em nova aba)</span>
              </a>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    @use 'mixins' as *;

    .location__grid {
      display: grid;
      gap: var(--space-xl);
      align-items: center;

      @include from($bp-lg) {
        grid-template-columns: 1fr 1.1fr;
      }
    }

    .location__text {
      display: grid;
      gap: var(--space-m);
      justify-items: start;

      h2 em {
        color: var(--color-accent-light);
      }
    }

    .location__address,
    .location__hours {
      display: flex;
      gap: var(--space-s);
      font-style: normal;
      font-size: 1.125rem;
      line-height: 1.6;

      app-icon {
        margin-top: 0.2em;
        color: var(--color-accent-light);
      }
    }

    .location__actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-s);
      margin-top: var(--space-s);
    }

    .location__map {
      position: relative;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      border-radius: var(--radius-m);
      background: var(--color-brand-darker);

      @include until($bp-md) {
        aspect-ratio: 1;
      }

      iframe {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        border: 0;
        filter: sepia(0.25) saturate(0.85);
      }
    }

    .location__placeholder {
      position: absolute;
      inset: 0;
      display: grid;
      place-content: center;
      justify-items: center;
      gap: var(--space-xs);
      color: var(--color-on-dark);
      text-decoration: none;
      @include label;
      color: var(--color-accent-light);

      app-icon {
        font-size: 2.5rem;
      }
    }
  `,
})
export class LocationComponent {
  protected readonly site = SITE;
  // URL fixa do Google Maps (constante do próprio site, não vem do usuário).
  protected readonly embedUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(SITE.address.embedUrl);
}
