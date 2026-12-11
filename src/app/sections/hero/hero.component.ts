import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  BgShiftDirective,
  DrawSvgDirective,
  ImageZoomDirective,
  MagneticDirective,
  RevealDirective,
  ScrollAnimationService,
} from '../../core/animations';
import { bookingLink, professionalId } from '../../core/data/site-content';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-hero',
  imports: [
    NgOptimizedImage,
    RevealDirective,
    ImageZoomDirective,
    DrawSvgDirective,
    MagneticDirective,
    BgShiftDirective,
    IconComponent,
  ],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  private readonly anim = inject(ScrollAnimationService);
  protected readonly id = professionalId();
  protected readonly booking = bookingLink();

  protected go(event: MouseEvent, id: string): void {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    this.anim.scrollToSection(id);
  }
}
