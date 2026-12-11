import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BgShiftDirective, RevealDirective } from '../../core/animations';
import { SITE, WHATSAPP, bookingLink, professionalId } from '../../core/data/site-content';
import { IconComponent } from '../icon/icon.component';
import { LogoComponent } from '../logo/logo.component';

@Component({
  selector: 'app-footer',
  imports: [LogoComponent, IconComponent, RouterLink, RevealDirective, BgShiftDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer" appBgShift="dark">
      <div class="container footer__grid">
        <div class="footer__brand">
          <app-logo class="footer__logo" />
          <p class="footer__slogan display">Transformando autoestima através do <em>sorriso!</em></p>
        </div>

        <div class="footer__col">
          <h2 class="label">Endereço</h2>
          <address>
            @for (line of site.address.lines; track line) {
              {{ line }}<br />
            }
          </address>
          <a class="link link--underlined" [href]="site.address.mapsUrl" target="_blank" rel="noopener">
            Como chegar <span class="visually-hidden">(abre o Google Maps em nova aba)</span>
          </a>
        </div>

        <div class="footer__col">
          <h2 class="label">Contato</h2>
          <ul role="list" class="footer__list">
            @if (whatsapp.number) {
              <li>
                <a class="link" [href]="booking.href" target="_blank" rel="noopener">
                  <app-icon name="whatsapp" /> {{ whatsapp.display || 'WhatsApp' }}
                </a>
              </li>
            }
            @if (site.contact.email) {
              <li>
                <a class="link" [href]="'mailto:' + site.contact.email"><app-icon name="mail" /> {{ site.contact.email }}</a>
              </li>
            }
            <li>
              <a class="link" [href]="site.contact.instagram.url" target="_blank" rel="noopener">
                <app-icon name="instagram" /> {{ site.contact.instagram.handle }}
                <span class="visually-hidden">(abre em nova aba)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="container">
        <span class="rule" appReveal="line"></span>
        <div class="footer__legal">
          <p class="footer__id">
            {{ id }}
          </p>
          <p class="footer__meta">
            © {{ year }} {{ site.name }} ·
            <a class="link" routerLink="/politica-de-privacidade">Política de privacidade</a>
          </p>
        </div>
      </div>
    </footer>
  `,
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly site = SITE;
  protected readonly whatsapp = WHATSAPP;
  protected readonly booking = bookingLink();
  protected readonly id = professionalId();
  protected readonly year = new Date().getFullYear();
}
