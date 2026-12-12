import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../components/cta-band/cta-band';
import { DishCard } from '../../components/dish-card/dish-card';
import { PageHeader } from '../../shared/components/page-header';
import { DISHES, MENU_CATEGORIES } from '../../data/menu.data';
import { PHOTO_CREDITS } from '../../data/photo-credits';
import { MenuCategoryId } from '../../shared/models';

@Component({
  selector: 'app-menu-page',
  imports: [RouterLink, PageHeader, DishCard, CtaBand],
  template: `
    <app-page-header title="The menu" lead="A showcase of what our kitchens cook. Final menus are planned with you and priced after we know your guest count." />

    <section class="section">
      <div class="container">
        <h2 class="sr-only">Dishes</h2>
        <div class="filters">
          <div class="chips" role="group" aria-label="Menu categories">
            <button type="button" class="chip" [attr.aria-pressed]="category() === 'all'" (click)="category.set('all')">All</button>
            @for (c of categories; track c.id) {
              <button type="button" class="chip" [attr.aria-pressed]="category() === c.id" (click)="category.set(c.id)">{{ c.label }}</button>
            }
          </div>
          <div class="chips" role="group" aria-label="Diet">
            <button type="button" class="chip" [attr.aria-pressed]="diet() === 'all'" (click)="diet.set('all')">Any diet</button>
            <button type="button" class="chip" [attr.aria-pressed]="diet() === 'veg'" (click)="diet.set('veg')">Vegetarian</button>
            <button type="button" class="chip" [attr.aria-pressed]="diet() === 'non-veg'" (click)="diet.set('non-veg')">Non-vegetarian</button>
          </div>
        </div>

        <p class="count" aria-live="polite">Showing {{ visible().length }} {{ visible().length === 1 ? 'dish' : 'dishes' }}</p>

        @if (visible().length) {
          <div class="grid grid--3">
            @for (d of visible(); track d.name; let i = $index) { <app-dish-card [dish]="d" [seed]="i + 1" /> }
          </div>
        } @else {
          <p class="empty">No dishes match these filters. Try another category or choose Any diet.</p>
        }

        <p class="note">Looking for something not listed? <a routerLink="/contact">Tell us</a>. We cook custom menus, regional specialities and family recipes.</p>

        <details class="credits">
          <summary>Photo credits</summary>
          <p>Some dish photographs are licensed from Wikimedia Commons. Images are cropped and resized for this site.</p>
          <ul>
            @for (c of credits; track c.dish) {
              <li>
                {{ c.dish }} — {{ c.artist }} ·
                @if (c.licenseUrl) {
                  <a [href]="c.licenseUrl" target="_blank" rel="noopener">{{ c.license }}</a>
                } @else {
                  {{ c.license }}
                }
                · <a [href]="c.source" target="_blank" rel="noopener">source</a>
              </li>
            }
          </ul>
        </details>
      </div>
    </section>

    <app-cta-band title="Build your menu with us." />
  `,
  styles: `
    .filters { display: grid; gap: 1rem; margin-bottom: 1.5rem; }
    .count { color: var(--muted); margin-bottom: 1.25rem; }
    .empty { padding: 2rem; border: 1.5px dashed var(--line); border-radius: 18px; }
    .note { margin: 2.5rem 0 0; max-width: none; color: var(--muted); }
    .note a { color: var(--terracotta-2); font-weight: 600; }
    .credits { margin-top: 2rem; padding-top: 1rem; border-top: 1px solid var(--line); color: var(--muted); font-size: 0.9rem; }
    .credits summary { cursor: pointer; font-weight: 600; color: var(--ink); }
    .credits p { margin: 0.75rem 0 0; }
    .credits ul { display: grid; gap: 0.35rem; margin: 0.75rem 0 0; padding-left: 1.1rem; }
    .credits a { color: var(--terracotta-2); }
  `,
})
export class MenuPage {
  protected readonly categories = MENU_CATEGORIES;
  protected readonly credits = PHOTO_CREDITS;
  protected readonly category = signal<MenuCategoryId | 'all'>('all');
  protected readonly diet = signal<'all' | 'veg' | 'non-veg'>('all');
  protected readonly visible = computed(() =>
    DISHES.filter((d) => (this.category() === 'all' || d.category === this.category()) && (this.diet() === 'all' || d.diet === this.diet())),
  );
}
