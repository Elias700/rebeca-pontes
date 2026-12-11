import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WHATSAPP, bookingLink } from '../../core/data/site-content';
import { IconComponent } from '../icon/icon.component';

/** Botão flutuante do WhatsApp. Só aparece quando WHATSAPP.number estiver preenchido. */
@Component({
  selector: 'app-whatsapp-fab',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (enabled) {
      <a class="fab" [href]="href" target="_blank" rel="noopener">
        <app-icon name="whatsapp" />
        <span class="visually-hidden">Conversar no WhatsApp (abre em nova aba)</span>
      </a>
    }
  `,
  styles: `
    .fab {
      position: fixed;
      right: max(1rem, env(safe-area-inset-right));
      bottom: max(1rem, env(safe-area-inset-bottom));
      z-index: 90;
      display: grid;
      place-items: center;
      width: 3.5rem;
      height: 3.5rem;
      border-radius: 50%;
      background: var(--color-brand);
      color: var(--color-on-dark);
      font-size: 1.6rem;
      box-shadow: 0 10px 30px -10px color-mix(in srgb, var(--color-ink) 50%, transparent);
      transition: transform var(--dur-m) var(--ease-out);
    }
    @media (hover: hover) {
      .fab:hover {
        transform: scale(1.06);
      }
    }
  `,
})
export class WhatsappFabComponent {
  protected readonly enabled = !!WHATSAPP.number;
  protected readonly href = bookingLink().href;
}
