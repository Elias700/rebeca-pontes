import { ChangeDetectionStrategy, Component } from '@angular/core';

/** TODO: marca tipográfica provisória. Trocar pela logo oficial da Drª. Rebeca quando existir. */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="name">Rebeca Pontes</span> <span class="tag">Odontologia</span>`,
  styles: `
    @use 'mixins' as *;

    :host {
      display: inline-grid;
      gap: 0.25em;
      font-size: 1.375rem;
    }
    .name {
      font-family: var(--font-display);
      font-weight: 500;
      line-height: 1;
    }
    .tag {
      @include label;
      font-size: 0.5625rem;
      letter-spacing: 0.32em;
    }
  `,
})
export class LogoComponent {}
