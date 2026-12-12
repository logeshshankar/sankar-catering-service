import type { IconName } from '../data/icons.data';

export type ArtTone = 'south' | 'north' | 'meals' | 'biryani' | 'snacks' | 'dessert' | 'beverage' | 'wedding' | 'corporate' | 'buffet';

export type MenuCategoryId = 'south-indian' | 'north-indian' | 'traditional-meals' | 'biryani' | 'snacks' | 'desserts' | 'beverages';
export type GalleryCategoryId = 'food' | 'wedding' | 'buffet' | 'corporate' | 'traditional';
export type Diet = 'veg' | 'non-veg';

export interface ServiceItem {
  slug: string;
  title: string;
  eventType: string;
  icon: IconName;
  summary: string;
  includes: string[];
  tone: ArtTone;
  /** Optional photo in /public/images; the illustrated plate is used when absent. */
  image?: string;
}

export interface MenuCategory { id: MenuCategoryId; label: string; tone: ArtTone }

export interface Dish {
  name: string;
  category: MenuCategoryId;
  description: string;
  diet: Diet;
  featured?: boolean;
  /** Optional photo, e.g. 'images/ghee-podi-idli.jpg' placed in /public/images */
  image?: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  caption: string;
  category: GalleryCategoryId;
  tone: ArtTone;
  image?: string;
}

export interface Testimonial { quote: string; name: string; event: string }
