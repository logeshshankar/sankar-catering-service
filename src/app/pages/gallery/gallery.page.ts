import { Component, computed, signal } from '@angular/core';
import { CtaBand } from '../../components/cta-band/cta-band';
import { Lightbox } from '../../components/lightbox/lightbox';
import { FoodArt } from '../../shared/components/food-art';
import { PageHeader } from '../../shared/components/page-header';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { TiltDirective } from '../../shared/directives/tilt.directive';
import { GALLERY, GALLERY_FILTERS } from '../../data/gallery.data';

@Component({
  selector: 'app-gallery-page',
  imports: [PageHeader, FoodArt, Lightbox, CtaBand, TiltDirective, RevealDirective],
  template: `
    <app-page-header title="Gallery" lead="Plates, counters and tables from the events we have cooked for." />

    <section class="section">
      <div class="container">
        <div class="chips filters" role="group" aria-label="Gallery filters">
          @for (f of filters; track f.id) {
            <button type="button" class="chip" [attr.aria-pressed]="filter() === f.id" (click)="filter.set(f.id)">{{ f.label }}</button>
          }
        </div>

        <div class="tiles">
          @for (g of visible(); track g.id; let i = $index) {
            <button type="button" class="tile" appTilt [tiltMax]="7" appReveal [revealDelay]="(i % 9) * 45" (click)="open.set(i)" [attr.aria-label]="'Open ' + g.title">
              <app-food-art [tone]="g.tone" [seed]="g.id" [src]="g.image" [alt]="g.title" />
              <span class="tile__cap">{{ g.title }}</span>
            </button>
          }
        </div>
      </div>
    </section>

    <app-lightbox [items]="visible()" [(index)]="open" />
    <app-cta-band title="Want your event on this wall next?" />
  `,
  styles: `
    .filters { margin-bottom: 2rem; }
    .tiles { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); }
    .tile { position: relative; display: block; padding: 0; border: 0; border-radius: 20px; overflow: hidden; cursor: pointer; aspect-ratio: 4 / 3; background: var(--cream-2); transition: transform 0.3s var(--ease); }
    .tile:hover { transform: translateY(-4px); }
    .tile__cap { position: absolute; inset: auto 0 0 0; padding: 2.2rem 1rem 0.9rem; text-align: left; font-weight: 600; color: #fff; background: linear-gradient(transparent, rgba(20, 30, 22, 0.8)); }
  `,
})
export class GalleryPage {
  protected readonly filters = GALLERY_FILTERS;
  protected readonly filter = signal<string>('all');
  protected readonly open = signal<number | null>(null);
  protected readonly visible = computed(() => (this.filter() === 'all' ? GALLERY : GALLERY.filter((g) => g.category === this.filter())));
}
