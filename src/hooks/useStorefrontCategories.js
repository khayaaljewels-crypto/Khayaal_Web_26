import { useMemo } from 'react';
import { useCategories } from '@/context/CategoriesContext';
import { STOREFRONT_CATEGORIES } from '@/data/storefrontCategories';

// Categories shown in the top navigation, driven by the admin panel.
//
// The public /categories endpoint only returns visible (not hidden) categories,
// already sorted by the administrator's display order. We combine it with the
// curated list in data/storefrontCategories.js so nothing changes visually for
// existing categories:
//
//   1. Curated categories that still exist keep their curated label and order.
//   2. Categories created later in the admin panel are appended in admin order.
//   3. Curated entries that no longer exist (deleted or hidden in the admin)
//      are dropped — they would only link to an empty page.
//
// While categories are loading, or if the request fails / returns nothing, the
// curated list is shown unchanged so the navigation is never empty.
export function useStorefrontCategories() {
  const { categories } = useCategories();

  return useMemo(() => {
    if (!categories?.length) return STOREFRONT_CATEGORIES;

    const live = new Map(categories.map((category) => [category.slug, category]));
    const curated = STOREFRONT_CATEGORIES.filter((category) => live.has(category.slug));
    const curatedSlugs = new Set(STOREFRONT_CATEGORIES.map((category) => category.slug));
    const added = categories
      .filter((category) => !curatedSlugs.has(category.slug))
      .map((category) => ({ name: category.name, slug: category.slug }));

    const merged = [...curated, ...added];
    return merged.length ? merged : STOREFRONT_CATEGORIES;
  }, [categories]);
}
