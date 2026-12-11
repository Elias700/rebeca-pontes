import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SeoService } from '../../core/seo/seo.service';
import { AboutComponent } from '../../sections/about/about.component';
import { ContactComponent } from '../../sections/contact/contact.component';
import { DetailsComponent } from '../../sections/details/details.component';
import { FaqComponent } from '../../sections/faq/faq.component';
import { FirstVisitComponent } from '../../sections/first-visit/first-visit.component';
import { HeroComponent } from '../../sections/hero/hero.component';
import { LocationComponent } from '../../sections/location/location.component';
import { TestimonialsComponent } from '../../sections/testimonials/testimonials.component';
import { TreatmentsComponent } from '../../sections/treatments/treatments.component';

@Component({
  selector: 'app-home-page',
  imports: [
    HeroComponent,
    AboutComponent,
    DetailsComponent,
    TreatmentsComponent,
    FirstVisitComponent,
    TestimonialsComponent,
    LocationComponent,
    FaqComponent,
    ContactComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-about />
    <app-details />
    <app-treatments />
    <app-first-visit />
    <app-testimonials />
    <app-location />
    <app-faq />
    <app-contact />
  `,
})
export class HomePage {
  constructor() {
    inject(SeoService).apply({
      path: '/',
      title: 'Drª. Rebeca Pontes | Dentista e Ortodontia em Salvador',
      description:
        'Ortodontia e odontologia com a Drª. Rebeca Pontes (CRO-BA 30.684), no Helbor Cosmopolitan, Alphaville, Salvador. Transformando autoestima através do sorriso.',
      jsonLd: true,
    });
  }
}
