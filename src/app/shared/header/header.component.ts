import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ScrollAnimationService } from '../../core/animations';
import { MagneticDirective } from '../../core/animations';
import { SITE, bookingLink } from '../../core/data/site-content';
import { IconComponent } from '../icon/icon.component';
import { LogoComponent } from '../logo/logo.component';

@Component({
  selector: 'app-header',
  imports: [LogoComponent, IconComponent, MagneticDirective],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'onKeydown($event)',
  },
})
export class HeaderComponent {
  private readonly anim = inject(ScrollAnimationService);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly host: HTMLElement = inject(ElementRef<HTMLElement>).nativeElement;
  private readonly toggleBtn = viewChild.required<ElementRef<HTMLButtonElement>>('menuToggle');
  private readonly menuEl = viewChild.required<ElementRef<HTMLElement>>('menu');

  protected readonly site = SITE;
  protected readonly nav = [...SITE.nav, { id: 'contato', label: 'Contato' }];
  protected readonly booking = bookingLink();
  protected readonly menuOpen = signal(false);
  protected readonly dark = computed(() => this.anim.headerTheme() === 'dark' && !this.menuOpen());
  protected readonly scrolled = this.anim.scrolled;

  protected go(event: MouseEvent, id: string): void {
    const onHome = this.router.url.split('#')[0].split('?')[0] === '/';
    if (!onHome || event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    const wasOpen = this.menuOpen();
    this.close(false);
    // Espera o menu soltar o scroll antes de rolar.
    setTimeout(() => this.anim.scrollToSection(id), wasOpen ? 60 : 0);
  }

  protected toggle(): void {
    if (this.menuOpen()) {
      this.close(true);
    } else {
      this.menuOpen.set(true);
      this.anim.lockScroll();
      setTimeout(() => this.menuEl().nativeElement.querySelector<HTMLElement>('a')?.focus(), 50);
    }
  }

  private close(restoreFocus: boolean): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.anim.unlockScroll();
    if (restoreFocus) this.toggleBtn().nativeElement.focus();
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (!this.menuOpen()) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close(true);
      return;
    }
    if (event.key !== 'Tab') return;
    // Foco preso entre o botão do menu e os itens do menu.
    const focusables = [
      this.toggleBtn().nativeElement,
      ...Array.from(this.menuEl().nativeElement.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')),
    ];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = this.document.activeElement as HTMLElement | null;
    if (!active || !this.host.contains(active)) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
