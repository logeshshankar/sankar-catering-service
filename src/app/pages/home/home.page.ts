import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../components/cta-band/cta-band';
import { DishCard } from '../../components/dish-card/dish-card';
import { ServiceCard } from '../../components/service-card/service-card';
import { FoodArt } from '../../shared/components/food-art';
import { Icon } from '../../shared/components/icon';
import { SectionHeading } from '../../shared/components/section-heading';
import { GALLERY } from '../../data/gallery.data';
import { DISHES } from '../../data/menu.data';
import { SERVICES } from '../../data/services.data';
import { TESTIMONIALS } from '../../data/testimonials.data';
import type { IconName } from '../../data/icons.data';

const BOWL_COLORS = ['#b4502c', '#e2b94b', '#4f7a3a', '#8c3b1c', '#e9c46a', '#6b8e4e'];

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, SectionHeading, ServiceCard, DishCard, FoodArt, Icon, CtaBand],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {
  protected readonly services = SERVICES.slice(0, 4);
  protected readonly dishes = DISHES.filter((d) => d.featured).slice(0, 4);
  protected readonly gallery = GALLERY.filter((g) => [1, 3, 5, 9, 10, 2].includes(g.id));
  protected readonly testimonials = TESTIMONIALS;
  protected readonly bowls = BOWL_COLORS.map((fill, i) => {
    const a = ((i * 60 - 90) * Math.PI) / 180;
    return { x: 260 + Math.cos(a) * 160, y: 260 + Math.sin(a) * 160, fill, i };
  });
  protected readonly reasons: { icon: IconName; title: string; text: string }[] = [
    { icon: 'leaf', title: 'Cooked fresh on the day', text: 'Vegetables, masalas and batters are prepared the morning of your event, never reheated from the day before.' },
    { icon: 'chef-hat', title: 'Cooks, not just caterers', text: 'Every menu is led by a head cook who tastes each dish before it leaves the kitchen.' },
    { icon: 'truck', title: 'On time, every time', text: 'Insulated transport, an agreed arrival time and a crew that sets up before guests do.' },
    { icon: 'users', title: 'Sized to your guest list', text: 'From a 20-person pooja lunch to a 1,000-guest reception, planned portion by portion.' },
  ];
}
