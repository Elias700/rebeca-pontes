import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'instagram'
  | 'mail'
  | 'whatsapp'
  | 'pin'
  | 'route'
  | 'clock'
  | 'arrow'
  | 'arrow-up-right'
  | 'plus'
  | 'tooth';

/** Ícones de linha fina (stroke 1.25). Decorativos (aria-hidden). */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'icon', 'aria-hidden': 'true' },
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.25"
      stroke-linecap="round"
      stroke-linejoin="round"
      focusable="false"
    >
      @switch (name()) {
        @case ('instagram') {
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r=".7" fill="currentColor" stroke="none" />
        }
        @case ('mail') {
          <rect x="3" y="5.5" width="18" height="13" rx="2" />
          <path d="m3.5 7 8.5 6.5L20.5 7" />
        }
        @case ('whatsapp') {
          <path d="M4 20l1.2-3.6A8.5 8.5 0 1 1 8 19.1L4 20z" />
          <path d="M9 8.6c.3 2.9 2.6 5.5 5.6 6.2l1.3-1.3-1.8-1-1 .8c-1-.4-2.1-1.5-2.6-2.6l.8-1-1-1.8L9 8.6z" />
        }
        @case ('pin') {
          <path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z" />
          <circle cx="12" cy="10" r="2.3" />
        }
        @case ('route') {
          <circle cx="6" cy="18" r="2" />
          <circle cx="18" cy="6" r="2" />
          <path d="M8 18h7.5a3 3 0 0 0 0-6h-7a3 3 0 0 1 0-6H16" />
        }
        @case ('clock') {
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        }
        @case ('arrow') {
          <path d="M4 12h15.5M14 6.5l5.5 5.5-5.5 5.5" />
        }
        @case ('arrow-up-right') {
          <path d="M7 17 17 7M8.5 7H17v8.5" />
        }
        @case ('plus') {
          <path d="M12 4.5v15M4.5 12h15" />
        }
        @case ('tooth') {
          <path
            d="M7.5 3.8c-2.4 0-4 1.9-4 4.6 0 2.4 1 3.9 1.6 6.3.6 2.5.9 5.5 2.4 5.5 1.7 0 1.4-4.6 4.5-4.6s2.8 4.6 4.5 4.6c1.5 0 1.8-3 2.4-5.5.6-2.4 1.6-3.9 1.6-6.3 0-2.7-1.6-4.6-4-4.6-1.9 0-2.7 1.1-4.5 1.1S9.4 3.8 7.5 3.8z"
          />
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      width: 1.25em;
      height: 1.25em;
      flex: none;
    }
    svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class IconComponent {
  readonly name = input.required<IconName>();
}
