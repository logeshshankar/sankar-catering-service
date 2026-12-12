export interface PhotoCredit {
  /** Dish this photograph belongs to. */
  dish: string;
  /** Photographer or uploader credited by the source. */
  artist: string;
  license: string;
  licenseUrl?: string;
  /** Wikimedia Commons file page. */
  source: string;
}

/**
 * Attribution for dish photographs sourced from Wikimedia Commons.
 * Pexels photographs are free to use without attribution.
 */
export const PHOTO_CREDITS: PhotoCredit[] = [
  {
    dish: 'Naan and kulcha basket',
    artist: 'Radhika41',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File%3AButter_naan_and_butter_chicken.jpg',
  },
  {
    dish: 'Kootu and poriyal platter',
    artist: 'Sanjay Acharya',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'http://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File%3ACabbage_kootu.jpg',
  },
  {
    dish: 'Sambar, rasam and curd rice course',
    artist: 'Sudharshan Shanmugasundaram',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File%3ACurd_Rice.jpg',
  },
  {
    dish: 'Mutton kuzhambu meals',
    artist: 'Aashita Kawatra',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File%3ASouth_Indian_non-veg_Meals.jpg',
  },
  {
    dish: 'Mutton biryani',
    artist: 'Miansari66',
    license: 'CC0',
    licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
    source: 'https://commons.wikimedia.org/wiki/File%3AMutton_Biryani..JPG',
  },
  {
    dish: 'Ambur-style star biryani',
    artist: 'pelican',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    source: 'https://commons.wikimedia.org/wiki/File%3AChicken_biryani_3.jpg',
  },
  {
    dish: 'Vegetable dum biryani',
    artist: 'Daniele Pugliesi',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File%3AMixed_vegetable_biryani_(side).JPG',
  },
  {
    dish: 'Paneer tikka skewers',
    artist: 'Sonja Pauen -Stanhopea',
    license: 'CC BY 2.0 de',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/de/deed.en',
    source: 'https://commons.wikimedia.org/wiki/File%3APanir_Tikka_Indian_cheese_grilled.jpg',
  },
  {
    dish: 'Mini bonda and chutneys',
    artist: 'Kavaljeet Singh',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File%3AMysore_Bonda_and_Dosa_served_with_two_Chutneys_in_Banana_leaves.jpg',
  },
  {
    dish: 'Cut mirchi bajji',
    artist: 'Bhaskaranaidu',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File%3AAndhra_famous_mirchi_bajji.JPG',
  },
  {
    dish: 'Chaat counter',
    artist: 'Nitin Badhwar from Dubai, UAE',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    source: 'https://commons.wikimedia.org/wiki/File%3ABhalla_Papri_Chaat_with_saunth_chutney.jpg',
  },
  {
    dish: 'Elaneer payasam',
    artist: 'Miansari66',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File%3AKheer_Special.JPG',
  },
  {
    dish: 'Rava kesari',
    artist: 'Babithajcosta',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File%3AEasy_Rava_Kesari.JPG',
  },
  {
    dish: 'Carrot halwa',
    artist: 'rovingI',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    source: 'https://commons.wikimedia.org/wiki/File%3AGajar_Halwa_(Carrot_fudge).jpg',
  },
  {
    dish: 'Rose milk',
    artist: 'Thamizhpparithi Maari',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File%3ARose_Milk.jpg',
  },
  {
    dish: 'Nannari sarbath',
    artist: 'Sajida begum',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File%3ANannari_sherbat.jpg',
  },
  {
    dish: 'Mint lime cooler',
    artist: 'Bernard Gagnon',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File%3AMint_lemonade.jpg',
  },
];
