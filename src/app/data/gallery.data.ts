import { GalleryItem } from '../shared/models';

export const GALLERY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'food', label: 'Food' },
  { id: 'wedding', label: 'Wedding events' },
  { id: 'buffet', label: 'Buffets' },
  { id: 'corporate', label: 'Corporate events' },
  { id: 'traditional', label: 'Traditional food' },
] as const;

/**
 * Sample entries drawn with built-in artwork. To use real photos, drop them in /public/images
 * and add e.g. image: 'images/biryani-dum.jpg' to an entry.
 */
export const GALLERY: GalleryItem[] = [
  { id: 1, title: 'Ghee roast dosa counter', category: 'food', tone: 'south', image: 'images/ghee-roast-dosa.webp', caption: 'Dosas made to order, one at a time.' },
  { id: 2, title: 'Biryani dum seal', category: 'food', tone: 'biryani', image: 'images/chicken-biryani.webp', caption: 'The pot is opened at the table.' },
  { id: 3, title: 'Mandap-side lunch', category: 'wedding', tone: 'wedding', image: 'images/wedding-feast.webp', caption: 'A full lunch served on banana leaf.' },
  { id: 4, title: 'Reception buffet line', category: 'wedding', tone: 'buffet', image: 'images/wedding-buffet.webp', caption: 'Eight stations, no queues.' },
  { id: 5, title: 'Banana-leaf sadhya', category: 'traditional', tone: 'meals', image: 'images/hero-thali.webp', caption: 'Served in the traditional order.' },
  { id: 6, title: 'Pongal pots', category: 'traditional', tone: 'south', image: 'images/pongal-pots.webp', caption: 'Festival pongal cooked on open flame.' },
  { id: 7, title: 'Working lunch boxes', category: 'corporate', tone: 'corporate', image: 'images/corporate-lunch.webp', caption: 'Labelled for diet, packed hot.' },
  { id: 8, title: 'Conference tea break', category: 'corporate', tone: 'beverage', image: 'images/filter-coffee.webp', caption: 'Filter coffee and snacks, on the hour.' },
  { id: 9, title: 'Live dosa station', category: 'buffet', tone: 'south', image: 'images/south-indian-breakfast.webp', caption: 'The most popular station at any event.' },
  { id: 10, title: 'Dessert table', category: 'buffet', tone: 'dessert', image: 'images/gulab-jamun.webp', caption: 'Payasam, halwa and warm jamun.' },
  { id: 11, title: 'Starter platters', category: 'food', tone: 'snacks', image: 'images/chicken-65.webp', caption: 'Chicken 65, tikka and bonda.' },
  { id: 12, title: 'Engagement welcome drinks', category: 'wedding', tone: 'beverage', image: 'images/welcome-drinks.webp', caption: 'Rose milk and nannari at the entrance.' },
  { id: 13, title: 'Chaat counter', category: 'buffet', tone: 'snacks', image: 'images/north-indian-spread.webp', caption: 'Assembled in front of guests.' },
  { id: 14, title: 'Annual day dinner', category: 'corporate', tone: 'north', image: 'images/paneer-butter-masala.webp', caption: 'North Indian spread for 400.' },
  { id: 15, title: 'Temple festival annadanam', category: 'traditional', tone: 'meals', image: 'images/wedding-feast.webp', caption: 'Community meal cooked in bulk, served with care.' },
];
