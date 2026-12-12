import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../components/cta-band/cta-band';
import { FoodArt } from '../../shared/components/food-art';
import { Icon } from '../../shared/components/icon';
import { PageHeader } from '../../shared/components/page-header';
import { SectionHeading } from '../../shared/components/section-heading';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { TiltDirective } from '../../shared/directives/tilt.directive';
import type { IconName } from '../../data/icons.data';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, PageHeader, SectionHeading, FoodArt, Icon, CtaBand, TiltDirective, RevealDirective],
  template: `
    <app-page-header title="Our story" lead="Regional recipes, small-batch masalas and a crew that treats your guests like family." />

    <section class="section">
      <div class="container two">
        <div class="img arch" appTilt [tiltMax]="6" appReveal><app-food-art tone="south" [seed]="12" src="images/south-indian-breakfast.webp" alt="A South Indian breakfast of idli, dosa and filter coffee" /></div>
        <div appReveal [revealDelay]="120">
          <h2>How Sankar started</h2>
          <p>Sankar began in a home kitchen, cooking for relatives at festivals and weddings. Word spread from one family function to the next, and the kitchen grew without changing its habits: cook in small batches, taste everything, serve it hot.</p>
          <p>Today a team of cooks, servers and planners handles events of every size. The recipes still come from the regions our cooks grew up in, from Chettinad to Hyderabad to Kerala.</p>
        </div>
      </div>
    </section>

    <section class="section section--paper">
      <div class="container philosophy">
        <h2>Our philosophy</h2>
        <p class="big">Food at a celebration is how guests remember being welcomed. We cook so that every plate says: we were expecting you.</p>
        <p>That means generous portions, honest ingredients and no shortcuts hidden behind garnish. It also means listening first. Before we write a menu we ask who is coming, what they eat and what the day means to the family.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <app-section-heading title="What we stand by" />
        <div class="grid grid--4">
          @for (v of values; track v.title; let i = $index) {
            <div class="value" appTilt [tiltMax]="5" [tiltGlare]="0.16" appReveal [revealDelay]="i * 70">
              <app-icon [name]="v.icon" [size]="30" />
              <h3>{{ v.title }}</h3>
              <p>{{ v.text }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="section section--forest">
      <div class="container two">
        <div>
          <h2>Fresh ingredients, from market to table</h2>
          <p>Good catering is mostly good shopping. We buy vegetables, herbs and dairy from trusted local suppliers and grind our spice blends in-house.</p>
          <ol class="steps">
            @for (s of steps; track s.title) {
              <li><strong>{{ s.title }}</strong><span>{{ s.text }}</span></li>
            }
          </ol>
        </div>
        <div class="img arch" appTilt [tiltMax]="6" appReveal><app-food-art tone="meals" [seed]="21" src="images/north-indian-spread.webp" alt="A spread of freshly cooked curries, rice and breads" /></div>
      </div>
    </section>

    <section class="section">
      <div class="container two">
        <div class="img arch" appTilt [tiltMax]="6" appReveal><app-food-art tone="corporate" [seed]="8" src="images/wedding-buffet.webp" alt="Buffet stations set up for a large event" /></div>
        <div>
          <h2>Quality and service you can count on</h2>
          <ul class="checks">
            @for (c of promises; track c) {
              <li><app-icon name="check" [size]="20" />{{ c }}</li>
            }
          </ul>
          <a routerLink="/services" class="btn btn--dark">See what we cater</a>
        </div>
      </div>
    </section>

    <app-cta-band title="Let us cook for your next celebration." />
  `,
  styles: `
    .two { display: grid; gap: 2.5rem; align-items: center; }
    .img { aspect-ratio: 4 / 5; max-width: 400px; width: 100%; margin-inline: auto; }
    @media (min-width: 900px) { .two { grid-template-columns: 1fr 1fr; gap: 5rem; } }
    .philosophy { max-width: 820px; }
    .big { font-family: var(--font-display); font-size: clamp(1.5rem, 3vw, 2.1rem); line-height: 1.25; color: var(--forest); max-width: none; border-left: 4px solid var(--gold); padding-left: 1.25rem; }
    .value { padding: 1.5rem; background: var(--paper); border: 1.5px solid var(--line); border-radius: 22px; }
    .value app-icon { color: var(--terracotta); margin-bottom: 0.9rem; }
    .value p { margin: 0; color: var(--muted); }
    .steps { margin: 1.5rem 0 0; padding: 0; list-style: none; counter-reset: s; display: grid; gap: 1rem; }
    .steps li { counter-increment: s; display: grid; grid-template-columns: 2.2rem 1fr; column-gap: 0.9rem; }
    .steps li::before { content: counter(s); grid-row: span 2; display: grid; place-items: center; width: 2.2rem; height: 2.2rem; border-radius: 50%; background: var(--gold); color: var(--forest); font-weight: 700; }
    .steps span { color: rgba(246, 238, 220, 0.8); }
    .checks { display: grid; gap: 0.9rem; margin-bottom: 2rem; }
    .checks li { display: flex; gap: 0.75rem; align-items: flex-start; }
    .checks app-icon { color: var(--forest); background: var(--gold-soft); border-radius: 50%; padding: 3px; margin-top: 0.2rem; }
  `,
})
export class AboutPage {
  protected readonly values: { icon: IconName; title: string; text: string }[] = [
    { icon: 'heart', title: 'Hospitality first', text: 'Guests are served like family, with warmth, patience and second helpings offered without asking.' },
    { icon: 'leaf', title: 'Honest ingredients', text: 'Fresh produce, real ghee, no artificial colour. What you taste is what went in.' },
    { icon: 'flame', title: 'Tradition, cooked properly', text: 'Slow methods where they matter: dum, tempering, hand-ground masalas.' },
    { icon: 'clock', title: 'Respect for your day', text: 'We arrive early, serve on time and leave your venue cleaner than we found it.' },
  ];
  protected readonly steps = [
    { title: 'Market', text: 'Produce is bought the day before or the morning of your event.' },
    { title: 'Kitchen', text: 'Cut, ground and cooked in small batches by our own cooks.' },
    { title: 'Table', text: 'Transported in insulated containers and finished at your venue.' },
  ];
  protected readonly promises = [
    'A tasting session for weddings and large events',
    'A named event captain who stays with you through the day',
    'Clear diet labels: vegetarian, non-vegetarian and allergen notes',
    'Hygiene-trained staff in uniform, with gloves and hair covers',
    'A written menu and quote before you commit to anything',
  ];
}
