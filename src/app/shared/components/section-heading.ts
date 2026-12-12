import { Component, input } from '@angular/core';
import { RevealDirective } from '../directives/reveal.directive';

@Component({
  selector: 'app-section-heading',
  imports: [RevealDirective],
  template: `
    <header appReveal [class.center]="center()">
      <h2>{{ title() }}</h2>
      @if (lead()) {
        <p class="lead">{{ lead() }}</p>
      }
    </header>
  `,
  styles: `
    header { margin-bottom: clamp(1.75rem, 4vw, 3rem); }
    header.center { text-align: center; }
    header.center p { margin-inline: auto; }
    h2 { margin-bottom: 0.4em; }
    p { margin-bottom: 0; }
  `,
})
export class SectionHeading {
  readonly title = input.required<string>();
  readonly lead = input<string>('');
  readonly center = input(false);
}
