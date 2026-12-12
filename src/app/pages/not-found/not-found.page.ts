import { Component, inject, OnDestroy } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../components/cta-band/cta-band';
import { PageHeader } from '../../shared/components/page-header';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, PageHeader, CtaBand],
  template: `
    <app-page-header title="Page not found" lead="The page you were looking for has moved, or it never existed." />

    <section class="section">
      <div class="container">
        <p>Try one of these instead:</p>
        <div class="btn-row">
          <a routerLink="/" class="btn btn--primary">Home</a>
          <a routerLink="/menu" class="btn btn--dark">Menu</a>
          <a routerLink="/contact" class="btn btn--ghost" style="color: var(--forest)">Contact us</a>
        </div>
      </div>
    </section>

    <app-cta-band title="Let us help you find what you need." />
  `,
})
export class NotFoundPage implements OnDestroy {
  private readonly meta = inject(Meta);

  constructor() {
    this.meta.updateTag({ name: 'robots', content: 'noindex' });
  }

  ngOnDestroy(): void {
    this.meta.removeTag('name="robots"');
  }
}
