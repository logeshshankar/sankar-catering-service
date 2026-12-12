import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../shared/components/icon';
import { AnalyticsService } from '../../core/services/analytics.service';
import { TiltDirective } from '../../shared/directives/tilt.directive';
import { ServiceItem } from '../../shared/models';

@Component({
  selector: 'app-service-card',
  imports: [RouterLink, Icon, TiltDirective],
  template: `
    <article class="card" appTilt>
      <span class="card__icon"><app-icon [name]="service().icon" [size]="26" /></span>
      <h3>{{ service().title }}</h3>
      <p>{{ service().summary }}</p>
      <a [routerLink]="['/contact']" [queryParams]="{ event: service().eventType }" class="card__link"
        (click)="analytics.event('service_enquiry', { service: service().slug })">
        Ask about {{ service().eventType.toLowerCase() }} menus
        <app-icon name="arrow-right" [size]="18" />
      </a>
    </article>
  `,
  styles: `
    .card { height: 100%; display: flex; flex-direction: column; background: var(--paper); border: 1.5px solid var(--line); border-radius: 22px 22px 22px 4px; padding: 1.75rem; transition: border-color 0.25s, transform 0.25s var(--ease); }
    .card:hover { border-color: var(--terracotta); transform: translateY(-4px); }
    .card__icon { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50% 50% 50% 6px; background: var(--forest); color: var(--gold-soft); margin-bottom: 1.1rem; }
    p { color: var(--muted); flex: 1; }
    .card__link { display: inline-flex; align-items: center; gap: 0.4rem; color: var(--terracotta-2); font-weight: 600; text-decoration: none; }
    .card__link:hover { text-decoration: underline; }
  `,
})
export class ServiceCard {
  readonly service = input.required<ServiceItem>();
  protected readonly analytics = inject(AnalyticsService);
}
