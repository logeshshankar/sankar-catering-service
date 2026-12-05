import { DOCUMENT } from '@angular/common';
import { Component, computed, effect, ElementRef, inject, input, model, viewChild } from '@angular/core';
import { FoodArt } from '../../shared/components/food-art';
import { Icon } from '../../shared/components/icon';
import { GalleryItem } from '../../shared/models';

@Component({
  selector: 'app-lightbox',
  imports: [FoodArt, Icon],
  host: { '(document:keydown)': 'onKey($event)' },
  template: `
    @if (current(); as item) {
      <div class="lb" role="dialog" aria-modal="true" [attr.aria-label]="item.title" (click)="close()">
        <figure class="lb__panel" (click)="$event.stopPropagation()">
          <div class="lb__img"><app-food-art [tone]="item.tone" [seed]="item.id" [src]="item.image" [alt]="item.title" /></div>
          <figcaption>
            <h3>{{ item.title }}</h3>
            <p>{{ item.caption }}</p>
          </figcaption>
        </figure>
        <button #closeBtn type="button" class="lb__btn lb__close" aria-label="Close" (click)="close(); $event.stopPropagation()"><app-icon name="x" /></button>
        <button type="button" class="lb__btn lb__prev" aria-label="Previous image" (click)="step(-1); $event.stopPropagation()"><app-icon name="chevron-left" [size]="28" /></button>
        <button type="button" class="lb__btn lb__next" aria-label="Next image" (click)="step(1); $event.stopPropagation()"><app-icon name="chevron-right" [size]="28" /></button>
      </div>
    }
  `,
  styles: `
    .lb { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; padding: 1.25rem; background: rgba(20, 30, 22, 0.88); animation: fade 0.2s ease-out; }
    .lb__panel { margin: 0; width: min(900px, 100%); background: var(--paper); border-radius: 22px; overflow: hidden; animation: pop 0.3s var(--ease); }
    .lb__img { aspect-ratio: 4 / 3; max-height: 68vh; width: 100%; }
    figcaption { padding: 1.1rem 1.5rem 1.4rem; }
    h3 { margin-bottom: 0.2em; }
    p { margin: 0; color: var(--muted); }
    .lb__btn { position: absolute; display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; border: 0; cursor: pointer; background: var(--cream); color: var(--forest); }
    .lb__btn:hover { background: var(--gold-soft); }
    .lb__close { top: 1rem; right: 1rem; }
    .lb__prev { left: 0.75rem; top: 50%; }
    .lb__next { right: 0.75rem; top: 50%; }
    @keyframes fade { from { opacity: 0; } }
    @keyframes pop { from { opacity: 0; transform: scale(0.96); } }
  `,
})
export class Lightbox {
  readonly items = input.required<GalleryItem[]>();
  /** Index of the open image, or null when closed. */
  readonly index = model<number | null>(null);

  private readonly doc = inject(DOCUMENT);
  private readonly closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');

  protected readonly current = computed(() => {
    const i = this.index();
    return i === null ? null : (this.items()[i] ?? null);
  });

  constructor() {
    effect(() => {
      const open = this.current() !== null;
      this.doc.body.style.overflow = open ? 'hidden' : '';
      if (open) queueMicrotask(() => this.closeBtn()?.nativeElement.focus());
    });
  }

  close(): void { this.index.set(null); }

  step(delta: number): void {
    const i = this.index();
    const n = this.items().length;
    if (i !== null && n) this.index.set((i + delta + n) % n);
  }

  onKey(e: KeyboardEvent): void {
    if (this.index() === null) return;
    if (e.key === 'Escape') this.close();
    else if (e.key === 'ArrowRight') this.step(1);
    else if (e.key === 'ArrowLeft') this.step(-1);
  }
}
