import { Component, computed, input } from '@angular/core';
import { ArtTone } from '../models';

interface Palette { bg: [string, string]; food: string[] }

const PALETTES: Record<ArtTone, Palette> = {
  south: { bg: ['#ead7a8', '#c99a4b'], food: ['#f3ebd6', '#b4502c', '#6b8e4e', '#e2b94b'] },
  north: { bg: ['#e6b997', '#b4502c'], food: ['#c9722f', '#8c3b1c', '#e9c46a', '#f5e6c8'] },
  meals: { bg: ['#d3dfc6', '#5f8a5b'], food: ['#f7f1de', '#d9a441', '#3f6b3a', '#b4502c'] },
  biryani: { bg: ['#edce90', '#c28a2b'], food: ['#e9c46a', '#f6e7b8', '#8c3b1c', '#4f7a3a'] },
  snacks: { bg: ['#ebbd90', '#c4622d'], food: ['#d08a2e', '#9c4a1e', '#6b8e4e', '#f2d9a0'] },
  dessert: { bg: ['#f1d6c4', '#c97a5a'], food: ['#e9b44c', '#f7e3c2', '#a8472b', '#7a4a2a'] },
  beverage: { bg: ['#d8e6d2', '#4e7d5b'], food: ['#f2e3a6', '#e58b5a', '#8fbf8a', '#f7f1de'] },
  wedding: { bg: ['#ecc9a4', '#8f3e22'], food: ['#e9b44c', '#b4502c', '#f3e3c0', '#3e6b4a'] },
  corporate: { bg: ['#cad9ce', '#2f5a42'], food: ['#f3ebd6', '#c9992f', '#b4502c', '#6b8e4e'] },
  buffet: { bg: ['#e8d5ab', '#6e5b2e'], food: ['#b4502c', '#c9992f', '#3e6b4a', '#f3ebd6'] },
};

let uid = 0;

/** Illustrated plate. Shows a real photo instead when `src` is given. */
@Component({
  selector: 'app-food-art',
  template: `
    @if (src()) {
      <img
        [src]="src()"
        [attr.srcset]="srcset()"
        [attr.sizes]="srcset() ? sizes() : null"
        [attr.width]="width()"
        [attr.height]="height()"
        [alt]="alt()"
        loading="lazy"
        decoding="async"
      />
    } @else {
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" [attr.aria-label]="alt()">
        <defs>
          <linearGradient [attr.id]="gid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" [attr.stop-color]="palette().bg[0]" />
            <stop offset="1" [attr.stop-color]="palette().bg[1]" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" [attr.fill]="'url(#' + gid + ')'" />
        <ellipse cx="204" cy="262" rx="120" ry="12" fill="#000" opacity="0.14" />
        <circle cx="200" cy="150" r="112" fill="#fbf7ec" />
        <circle cx="200" cy="150" r="112" fill="none" stroke="#c9992f" stroke-width="5" />
        <circle cx="200" cy="150" r="90" fill="none" stroke="#c9992f" stroke-width="1.5" opacity="0.6" />
        @for (b of blobs(); track $index) {
          <circle [attr.cx]="b.x" [attr.cy]="b.y" [attr.r]="b.r" [attr.fill]="b.fill" />
          <circle [attr.cx]="b.x - b.r * 0.3" [attr.cy]="b.y - b.r * 0.3" [attr.r]="b.r * 0.28" fill="#fff" opacity="0.22" />
        }
        @for (d of dots(); track $index) {
          <circle [attr.cx]="d.x" [attr.cy]="d.y" r="3" [attr.fill]="d.fill" />
        }
      </svg>
    }
  `,
  styles: `
    :host { display: block; width: 100%; height: 100%; }
    svg, img { width: 100%; height: 100%; object-fit: cover; }
  `,
})
export class FoodArt {
  readonly tone = input<ArtTone>('south');
  readonly seed = input(1);
  readonly src = input<string | undefined>(undefined);
  readonly alt = input('Illustration of a plated dish');
  readonly width = input(1200);
  readonly height = input(900);
  readonly sizes = input('(max-width: 640px) 92vw, (max-width: 960px) 48vw, 600px');

  protected readonly gid = `fa-${uid++}`;
  protected readonly palette = computed(() => PALETTES[this.tone()]);
  protected readonly srcset = computed(() => {
    const src = this.src();
    if (!src || !src.endsWith('.webp')) return null;
    return `${src.replace(/\.webp$/, '-800.webp')} 800w, ${src} 1200w`;
  });

  private rnd(n: number): number {
    const x = Math.sin(this.seed() * 97.13 + n * 13.37) * 10000;
    return x - Math.floor(x);
  }

  protected readonly blobs = computed(() => {
    const food = this.palette().food;
    const offset = this.rnd(0) * 360;
    const ring = Array.from({ length: 5 }, (_, i) => {
      const a = ((offset + i * 72) * Math.PI) / 180;
      return { x: 200 + Math.cos(a) * 54, y: 150 + Math.sin(a) * 54, r: 17 + this.rnd(i + 1) * 9, fill: food[(i + 1) % food.length] };
    });
    return [{ x: 200, y: 150, r: 30, fill: food[0] }, ...ring, { x: 200, y: 150, r: 14, fill: food[3] }];
  });

  protected readonly dots = computed(() => {
    const food = this.palette().food;
    return Array.from({ length: 9 }, (_, i) => {
      const a = this.rnd(i + 10) * Math.PI * 2;
      const d = 20 + this.rnd(i + 20) * 70;
      return { x: 200 + Math.cos(a) * d, y: 150 + Math.sin(a) * d, fill: food[i % food.length] };
    });
  });
}
