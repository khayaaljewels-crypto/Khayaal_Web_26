// Curated labels and order for the top category navigation, and the fallback
// shown while categories load or if the API is unreachable. The navigation is
// otherwise driven by the admin panel — see hooks/useStorefrontCategories.js:
// categories created there are appended automatically, and entries below that
// no longer exist (or are hidden) in the admin are not shown.
export const STOREFRONT_CATEGORIES = [
  { name: 'Necklace Sets', slug: 'necklace-sets' },
  { name: 'Long Sets', slug: 'long-sets' },
  { name: 'AD Necklace', slug: 'ad-necklace' },
  { name: 'Bridal Sets', slug: 'bridal-sets' },
  { name: 'Festive Wear', slug: 'festive-wear' },
  { name: 'Wedding / Party Wear', slug: 'wedding-party-wear' },
  { name: 'Minimal', slug: 'minimal' },
  { name: 'Bangles', slug: 'bangles' },
  { name: 'Earrings', slug: 'earrings' },
  { name: 'Maang Tikka', slug: 'maang-tikka' },
  { name: 'Hip Belts', slug: 'hip-belts' },
  { name: 'Nose Rings', slug: 'nose-rings' },
  { name: 'Anklets', slug: 'anklets' },
];
