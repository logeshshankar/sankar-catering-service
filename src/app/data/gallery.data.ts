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
  { id: 1, title: 'Ghee roast dosa counter', category: 'food', tone: 'south', caption: 'Dosas made to order, one at a time.' },
  { id: 2, title: 'Biryani dum seal', category: 'food', tone: 'biryani', caption: 'The pot is opened at the table.' },
  { id: 3, title: 'Mandap-side lunch', category: 'wedding', tone: 'wedding', caption: 'A full lunch served on banana leaf.' },
  { id: 4, title: 'Reception buffet line', category: 'wedding', tone: 'buffet', caption: 'Eight stations, no queues.' },
  { id: 5, title: 'Banana-leaf sadhya', category: 'traditional', tone: 'meals', caption: 'Served in the traditional order.' },
  { id: 6, title: 'Pongal pots', category: 'traditional', tone: 'south', caption: 'Festival pongal cooked on open flame.' },
  { id: 7, title: 'Working lunch boxes', category: 'corporate', tone: 'corporate', caption: 'Labelled for diet, packed hot.' },
  { id: 8, title: 'Conference tea break', category: 'corporate', tone: 'beverage', caption: 'Filter coffee and snacks, on the hour.' },
  { id: 9, title: 'Live dosa station', category: 'buffet', tone: 'south', caption: 'The most popular station at any event.' },
  { id: 10, title: 'Dessert table', category: 'buffet', tone: 'dessert', caption: 'Payasam, halwa and warm jamun.' },
  { id: 11, title: 'Starter platters', category: 'food', tone: 'snacks', caption: 'Chicken 65, tikka and bonda.' },
  { id: 12, title: 'Engagement welcome drinks', category: 'wedding', tone: 'beverage', caption: 'Rose milk and nannari at the entrance.' },
  { id: 13, title: 'Chaat counter', category: 'buffet', tone: 'snacks', caption: 'Assembled in front of guests.' },
  { id: 14, title: 'Annual day dinner', category: 'corporate', tone: 'north', caption: 'North Indian spread for 400.' },
  { id: 15, title: 'Temple festival annadanam', category: 'traditional', tone: 'meals', caption: 'Community meal cooked in bulk, served with care.' },
];
