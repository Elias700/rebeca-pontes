import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BgShiftDirective, MagneticDirective, RevealDirective } from '../../core/animations';
import { SITE, WHATSAPP, bookingLink, professionalId } from '../../core/data/site-content';
import { IconComponent } from '../../shared/icon/icon.component';

type Field = 'name' | 'phone' | 'treatment' | 'period' | 'consent';

/**
 * Formulário LGPD-friendly: só nome, telefone, tratamento de interesse e melhor
 * horário (sem histórico clínico). Não há backend: com número, abre o WhatsApp com a
 * mensagem pronta; sem número, copia a mensagem e abre a DM do Instagram (que não
 * aceita texto pré-preenchido). Nada é armazenado no site.
 */
@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RouterLink, RevealDirective, BgShiftDirective, MagneticDirective, IconComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly document = inject(DOCUMENT);

  protected readonly site = SITE;
  protected readonly whatsapp = WHATSAPP;
  protected readonly booking = bookingLink();
  protected readonly id = professionalId();
  protected readonly treatments = SITE.treatments.map((t) => t.name);
  protected readonly periods = ['Manhã', 'Tarde', 'Sem preferência'];
  protected readonly submitted = signal(false);
  protected readonly status = signal<'idle' | 'whatsapp' | 'copied' | 'manual'>('idle');
  protected readonly message = signal('');

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    phone: ['', [Validators.required, Validators.pattern(/^[\d\s()+-]{10,20}$/)]],
    treatment: ['', [Validators.maxLength(80)]],
    period: ['Sem preferência'],
    consent: [false, [Validators.requiredTrue]],
  });

  protected invalid(field: Field): boolean {
    const c = this.form.controls[field];
    return c.invalid && (c.touched || this.submitted());
  }

  protected submit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const first = this.document.querySelector<HTMLElement>('.contact-form [aria-invalid="true"]');
      first?.focus();
      return;
    }
    const v = this.form.getRawValue();
    const lines = [
      WHATSAPP.messages.general,
      `Nome: ${v.name.trim()}`,
      `Telefone: ${v.phone.trim()}`,
      v.treatment ? `Tratamento de interesse: ${v.treatment.trim()}` : null,
      `Melhor horário: ${v.period}`,
    ].filter(Boolean);
    const message = lines.join('\n');

    this.message.set(message);
    const { href, channel } = bookingLink('general', message);
    const win = this.document.defaultView;
    if (channel === 'whatsapp') {
      this.status.set('whatsapp');
    } else {
      // A cópia precisa começar dentro do clique, antes de a nova aba tirar o foco.
      const copy = win?.navigator.clipboard?.writeText(message) ?? Promise.reject(new Error('clipboard'));
      copy.then(
        () => this.status.set('copied'),
        () => this.status.set('manual'),
      );
    }
    win?.open(href, '_blank', 'noopener');
  }
}
