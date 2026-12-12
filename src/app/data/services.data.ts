import { ServiceItem } from '../shared/models';

export const SERVICES: ServiceItem[] = [
  {
    slug: 'wedding', title: 'Wedding catering', eventType: 'Wedding', icon: 'heart', tone: 'wedding', image: 'images/wedding-feast.webp',
    summary: 'Menus for every meal of the wedding, from the muhurtham breakfast to the reception dinner.',
    includes: ['Muhurtham breakfast and lunch', 'Reception dinner with live counters', 'Banana-leaf or buffet service', 'Dedicated captain and serving crew'],
  },
  {
    slug: 'corporate', title: 'Corporate catering', eventType: 'Corporate event', icon: 'briefcase', tone: 'corporate', image: 'images/corporate-lunch.webp',
    summary: 'Working lunches, conferences and annual days, delivered hot and on schedule.',
    includes: ['Boxed meals and buffet formats', 'Tea, coffee and snack breaks', 'Every dish labelled for diet', 'Set-up and clear-up by our team'],
  },
  {
    slug: 'birthday', title: 'Birthday catering', eventType: 'Birthday', icon: 'cake', tone: 'snacks', image: 'images/chicken-65.webp',
    summary: 'First birthdays to milestone years, with plates the children will actually finish.',
    includes: ['Kids’ menu on request', 'Snacks and desserts for cake time', 'Live chaat or dosa counters', 'Guest counts from 25 to 500'],
  },
  {
    slug: 'engagement', title: 'Engagement catering', eventType: 'Engagement', icon: 'sparkles', tone: 'dessert', image: 'images/welcome-drinks.webp',
    summary: 'A relaxed, generous meal for the day two families come together.',
    includes: ['Welcome drinks and starters', 'Regional dishes from both families', 'Plated or buffet service', 'Sweet boxes for guests to take home'],
  },
  {
    slug: 'family', title: 'Family gatherings', eventType: 'Family gathering', icon: 'users', tone: 'meals', image: 'images/south-indian-breakfast.webp',
    summary: 'Home-style food for reunions and festivals, so nobody is stuck in the kitchen.',
    includes: ['Home-style recipes', 'Guest counts from 20', 'Delivery or full service at your venue', 'Packed to carry leftovers home'],
  },
  {
    slug: 'housewarming', title: 'Housewarming', eventType: 'Housewarming', icon: 'home', tone: 'south', image: 'images/pongal-pots.webp',
    summary: 'Griha pravesam menus timed around the pooja, finished with a full vegetarian lunch.',
    includes: ['Pooja-day breakfast', 'Traditional vegetarian lunch', 'Prasadam and sweets', 'Serving staff for the day'],
  },
  {
    slug: 'outdoor', title: 'Outdoor catering', eventType: 'Outdoor event', icon: 'sun', tone: 'buffet', image: 'images/wedding-buffet.webp',
    summary: 'Gardens, terraces, farmhouses and beachfronts. We bring the kitchen to you.',
    includes: ['Mobile kitchen and live counters', 'Covered serving stations', 'Warmers and chilled drink service', 'Power and water plan agreed beforehand'],
  },
  {
    slug: 'traditional', title: 'Traditional celebrations', eventType: 'Traditional celebration', icon: 'flame', tone: 'meals', image: 'images/hero-thali.webp',
    summary: 'Pongal, Diwali, Navaratri and temple festivals, cooked the way the occasion calls for.',
    includes: ['Festival-specific menus', 'Prasadam-style preparation', 'Bulk cooking for community meals', 'Banana-leaf service'],
  },
];

export const EVENT_TYPES: string[] = [...SERVICES.map((s) => s.eventType), 'Other'];
