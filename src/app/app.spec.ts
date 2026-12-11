import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { ScrollAnimationService } from './core/animations';

/** Evita carregar GSAP/Lenis no ambiente de teste. */
const animationStub: Partial<ScrollAnimationService> = {
  ready: () => new Promise(() => undefined),
  headerTheme: signal('light'),
  scrolled: signal(false),
  scrollToSection: () => undefined,
  lockScroll: () => undefined,
  unlockScroll: () => undefined,
};

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), { provide: ScrollAnimationService, useValue: animationStub }],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the skip link', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.skip-link')?.textContent).toContain('Pular para o conteúdo');
  });
});
