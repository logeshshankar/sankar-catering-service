import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  template: `
    <section class="ph">
      <div class="container ph__inner">
        <h1>{{ title() }}</h1>
        <p class="ph__lead">{{ lead() }}</p>
      </div>
      <svg class="ph__arch" viewBox="0 0 200 260" aria-hidden="true">
        <path d="M10 260V100a90 90 0 0 1 180 0v160" fill="none" stroke="#c9992f" stroke-width="2" />
        <path d="M34 260V104a66 66 0 0 1 132 0v156" fill="none" stroke="#c9992f" stroke-width="1.25" opacity="0.6" />
        <path d="M58 260V108a42 42 0 0 1 84 0v152" fill="none" stroke="#c9992f" stroke-width="1" opacity="0.4" />
      </svg>
    </section>
  `,
  styles: `
    .ph { position: relative; overflow: hidden; background: var(--forest); color: var(--cream); padding-block: clamp(3.5rem, 9vw, 6.5rem) clamp(3rem, 7vw, 5rem); }
    .ph__inner { position: relative; z-index: 1; }
    h1 { font-size: clamp(2.4rem, 5.5vw, 4.2rem); margin-bottom: 0.3em; }
    .ph__lead { font-size: 1.2rem; color: rgba(246, 238, 220, 0.82); margin: 0; }
    .ph__arch { position: absolute; right: max(2rem, 6vw); bottom: 0; height: 100%; width: auto; opacity: 0.9; display: none; }
    @media (min-width: 760px) { .ph__arch { display: block; } }
  `,
})
export class PageHeader {
  readonly title = input.required<string>();
  readonly lead = input<string>('');
}
