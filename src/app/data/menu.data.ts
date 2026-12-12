import { Dish, MenuCategory } from '../shared/models';

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'south-indian', label: 'South Indian', tone: 'south' },
  { id: 'north-indian', label: 'North Indian', tone: 'north' },
  { id: 'traditional-meals', label: 'Traditional meals', tone: 'meals' },
  { id: 'biryani', label: 'Biryani', tone: 'biryani' },
  { id: 'snacks', label: 'Snacks', tone: 'snacks' },
  { id: 'desserts', label: 'Desserts', tone: 'dessert' },
  { id: 'beverages', label: 'Beverages', tone: 'beverage' },
];

export const DISHES: Dish[] = [
  { name: 'Ghee podi idli', category: 'south-indian', diet: 'veg', featured: true, image: 'images/ghee-podi-idli.webp', description: 'Soft idlis tossed in gingelly-oil podi and finished with hot ghee.' },
  { name: 'Ghee roast dosa', category: 'south-indian', diet: 'veg', image: 'images/ghee-roast-dosa.webp', description: 'Paper-thin, lacquered with ghee, served with three chutneys and sambar.' },
  { name: 'Medu vada and sambar', category: 'south-indian', diet: 'veg', description: 'Crisp outside, fluffy within, with a drum-stick sambar.' },
  { name: 'Veg kothu parotta', category: 'south-indian', diet: 'veg', description: 'Flaky parotta chopped on the griddle with vegetables and salna.' },
  { name: 'Chettinad pepper chicken', category: 'south-indian', diet: 'non-veg', description: 'Dry-roasted spices, black pepper and curry leaf, cooked down until it clings.' },

  { name: 'Paneer butter masala', category: 'north-indian', diet: 'veg', featured: true, image: 'images/paneer-butter-masala.webp', description: 'Soft paneer in a tomato and cashew gravy with a swirl of cream.' },
  { name: 'Dal makhani', category: 'north-indian', diet: 'veg', description: 'Black lentils simmered overnight and finished with butter.' },
  { name: 'Saag paneer', category: 'north-indian', diet: 'veg', image: 'images/saag-paneer.webp', description: 'Spinach and paneer simmered with ginger, garlic and a little cream.' },
  { name: 'Malai kofta', category: 'north-indian', diet: 'veg', description: 'Paneer and potato dumplings in a mild saffron gravy.' },
  { name: 'Butter chicken', category: 'north-indian', diet: 'non-veg', description: 'Tandoor-charred chicken in a velvety tomato and butter sauce.' },
  { name: 'Naan and kulcha basket', category: 'north-indian', diet: 'veg', description: 'Butter naan, garlic naan and stuffed kulcha, baked to order.' },

  { name: 'Banana-leaf sadhya', category: 'traditional-meals', diet: 'veg', featured: true, image: 'images/wedding-feast.webp', description: 'More than twenty items served in order, from salt and pickle to payasam.' },
  { name: 'Kootu and poriyal platter', category: 'traditional-meals', diet: 'veg', description: 'Seasonal vegetables with coconut and lentils, the way they are cooked at home.' },
  { name: 'Sambar, rasam and curd rice course', category: 'traditional-meals', diet: 'veg', description: 'The classic closing sequence, each course tempered fresh.' },
  { name: 'Mutton kuzhambu meals', category: 'traditional-meals', diet: 'non-veg', description: 'Slow-cooked mutton gravy with rice, egg and a vegetable side.' },

  { name: 'Chicken dum biryani', category: 'biryani', diet: 'non-veg', featured: true, image: 'images/chicken-biryani.webp', description: 'Seeraga samba rice and marinated chicken, sealed and cooked on dum.' },
  { name: 'Mutton biryani', category: 'biryani', diet: 'non-veg', description: 'Bone-in mutton layered with fried onions, mint and saffron.' },
  { name: 'Ambur-style star biryani', category: 'biryani', diet: 'non-veg', description: 'Short-grain rice, a sharper chilli note and brinjal curry on the side.' },
  { name: 'Vegetable dum biryani', category: 'biryani', diet: 'veg', description: 'Garden vegetables and paneer in fragrant basmati, served with raita.' },

  { name: 'Chicken 65', category: 'snacks', diet: 'non-veg', featured: true, image: 'images/chicken-65.webp', description: 'Crisp, red and curry-leaf bright. Served hot from the counter.' },
  { name: 'Paneer tikka skewers', category: 'snacks', diet: 'veg', description: 'Charred in the tandoor with mint chutney.' },
  { name: 'Mini bonda and chutneys', category: 'snacks', diet: 'veg', description: 'Potato bonda bites with coconut and tomato chutney.' },
  { name: 'Cut mirchi bajji', category: 'snacks', diet: 'veg', description: 'Chilli fritters with onion and lemon, a rainy-day favourite.' },
  { name: 'Chaat counter', category: 'snacks', diet: 'veg', description: 'Pani puri, sev puri and bhel assembled in front of your guests.' },

  { name: 'Elaneer payasam', category: 'desserts', diet: 'veg', featured: true, description: 'Tender coconut and coconut milk, lightly sweetened and chilled.' },
  { name: 'Gulab jamun with saffron rabdi', category: 'desserts', diet: 'veg', image: 'images/gulab-jamun.webp', description: 'Warm jamun with a spoon of slow-reduced rabdi.' },
  { name: 'Rava kesari', category: 'desserts', diet: 'veg', description: 'Ghee-roasted semolina with cashew, raisin and a pinch of saffron.' },
  { name: 'Carrot halwa', category: 'desserts', diet: 'veg', description: 'Slow-cooked red carrots and milk, finished with almonds.' },

  { name: 'Jigarthanda', category: 'beverages', diet: 'veg', featured: true, image: 'images/welcome-drinks.webp', description: 'Madurai’s cold milk, almond gum and ice cream cooler.' },
  { name: 'Filter coffee', category: 'beverages', diet: 'veg', image: 'images/filter-coffee.webp', description: 'Decoction brewed strong, served frothy in a davara tumbler.' },
  { name: 'Rose milk', category: 'beverages', diet: 'veg', description: 'Chilled milk with rose syrup and basil seeds.' },
  { name: 'Nannari sarbath', category: 'beverages', diet: 'veg', description: 'Sarsaparilla root cooler with lemon. Ideal for outdoor events.' },
  { name: 'Mint lime cooler', category: 'beverages', diet: 'veg', description: 'Fresh mint, lime and a little black salt over ice.' },
];
