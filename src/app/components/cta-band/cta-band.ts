import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../shared/components/icon';
import { EnquiryService } from '../../core/services/enquiry.service';

@Component({
  selector: 'app-cta-band',
  imports: [RouterLink, Icon],
  template: `
    <section class="cta">
      <div class="container cta__inner">
        <div>
          <h2>{{ title() }}</h2>
          <p>Tell us the date, the number of guests and the kind of food you have in mind. We reply with a menu and a quote.</p>
        </div>
        <div class="btn-row">
          <a routerLink="/contact" class="btn btn--gold">Plan your event</a>
          <a [href]="enquiry.whatsappHello()" target="_blank" rel="noopener" class="btn btn--ghost">
            <app-icon name="message-circle" [size]="20" /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .cta { background: var(--terracotta); color: var(--cream); padding-block: clamp(3rem, 7vw, 5rem); }
    .cta__inner { display: grid; gap: 2rem; align-items: center; }
    h2 { margin-bottom: 0.3em; }
    p { margin: 0; color: rgba(246, 238, 220, 0.9); }
    @media (min-width: 900px) { .cta__inner { grid-template-columns: 1.4fr 1fr; } .btn-row { justify-content: flex-end; } }
  `,
})
export class CtaBand {
  readonly title = input('Tell us about your event.');
  protected readonly enquiry = inject(EnquiryService);
}
