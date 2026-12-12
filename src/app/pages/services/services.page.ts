import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../components/cta-band/cta-band';
import { FoodArt } from '../../shared/components/food-art';
import { Icon } from '../../shared/components/icon';
import { PageHeader } from '../../shared/components/page-header';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { TiltDirective } from '../../shared/directives/tilt.directive';
import { SERVICES } from '../../data/services.data';

@Component({
  selector: 'app-services-page',
  imports: [RouterLink, PageHeader, FoodArt, Icon, CtaBand, TiltDirective, RevealDirective],
  template: `
    <app-page-header title="Catering for every occasion" lead="Eight ways we cook, serve and set up. Every menu is built around your guests, your venue and your timing." />

    <section class="section">
      <div class="container list">
        @for (s of services; track s.slug; let i = $index) {
          <article class="row" [class.flip]="i % 2 === 1" [id]="s.slug" appReveal>
            <div class="row__img" appTilt [tiltMax]="6"><app-food-art [tone]="s.tone" [seed]="i + 40" [src]="s.image" [alt]="s.title" /></div>
            <div class="row__body">
              <span class="row__icon"><app-icon [name]="s.icon" [size]="26" /></span>
              <h2>{{ s.title }}</h2>
              <p>{{ s.summary }}</p>
              <ul>
                @for (inc of s.includes; track inc) {
                  <li><app-icon name="check" [size]="18" />{{ inc }}</li>
                }
              </ul>
              <a [routerLink]="['/contact']" [queryParams]="{ event: s.eventType }" class="btn btn--primary">Get a quote</a>
            </div>
          </article>
        }
      </div>
    </section>

    <app-cta-band title="Not sure which fits? Ask us." />
  `,
  styles: `
    .list { display: grid; gap: clamp(3rem, 7vw, 5rem); }
    .row { display: grid; gap: 1.75rem; align-items: center; scroll-margin-top: calc(var(--header-h) + 1rem); }
    .row__img { aspect-ratio: 4 / 3; border-radius: 28px 28px 28px 6px; overflow: hidden; }
    .row__icon { display: inline-grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--forest); color: var(--gold-soft); margin-bottom: 1rem; }
    h2 { font-size: clamp(1.8rem, 3.2vw, 2.4rem); }
    ul { display: grid; gap: 0.5rem; margin-bottom: 1.75rem; }
    li { display: flex; gap: 0.65rem; align-items: flex-start; }
    li app-icon { color: var(--terracotta); margin-top: 0.25rem; }
    @media (min-width: 860px) {
      .row { grid-template-columns: 1fr 1fr; gap: 4rem; }
      .row.flip .row__img { order: 2; border-radius: 28px 28px 6px 28px; }
    }
  `,
})
export class ServicesPage {
  protected readonly services = SERVICES;
}
