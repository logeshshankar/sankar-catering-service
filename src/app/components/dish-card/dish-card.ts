import { Component, computed, input } from '@angular/core';
import { FoodArt } from '../../shared/components/food-art';
import { TiltDirective } from '../../shared/directives/tilt.directive';
import { MENU_CATEGORIES } from '../../data/menu.data';
import { Dish } from '../../shared/models';

@Component({
  selector: 'app-dish-card',
  imports: [FoodArt, TiltDirective],
  template: `
    <article class="dish" appTilt>
      <div class="dish__img"><app-food-art [tone]="tone()" [seed]="seed()" [src]="dish().image" [alt]="dish().name" /></div>
      <div class="dish__body">
        <h3>
          <span class="diet" [class.nv]="dish().diet === 'non-veg'" aria-hidden="true">{{ dish().diet === 'veg' ? 'V' : 'N' }}</span>
          {{ dish().name }}
        </h3>
        <p>{{ dish().description }}</p>
        <span class="sr-only">{{ dish().diet === 'veg' ? 'Vegetarian' : 'Non-vegetarian' }}</span>
      </div>
    </article>
  `,
  styles: `
    .dish { height: 100%; background: var(--paper); border-radius: 22px; overflow: hidden; border: 1.5px solid var(--line); }
    .dish__img { aspect-ratio: 4 / 3; }
    .dish__body { padding: 1.2rem 1.4rem 1.5rem; }
    h3 { font-size: 1.3rem; display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.35em; }
    p { margin: 0; color: var(--muted); font-size: 0.98rem; }
    .diet {
      flex: none; display: grid; place-items: center; width: 20px; height: 20px;
      border: 2px solid #2f7d3b; border-radius: 4px; color: #2f7d3b;
      font: 700 0.7rem/1 var(--font-body); letter-spacing: 0;
    }
    .diet.nv { border-color: #9c2f1c; color: #9c2f1c; }
  `,
})
export class DishCard {
  readonly dish = input.required<Dish>();
  readonly seed = input(1);
  protected readonly tone = computed(() => MENU_CATEGORIES.find((c) => c.id === this.dish().category)?.tone ?? 'south');
}
