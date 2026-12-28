import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Reveal from '@/components/animations/Reveal';
import ProductCard from '@/components/cards/ProductCard';
import QuickViewModal from '@/components/shop/QuickViewModal';
import FilterSidebar from '@/components/shop/FilterSidebar';
import MobileFilterDrawer from '@/components/shop/MobileFilterDrawer';
import ActiveFilterChips from '@/components/shop/ActiveFilterChips';
import ShopToolbar from '@/components/shop/ShopToolbar';
import ProductGridSkeleton from '@/components/shop/ProductGridSkeleton';
import EmptyState from '@/components/shop/EmptyState';
import LoadMoreControl from '@/components/shop/LoadMoreControl';
import { useProductFilters } from '@/hooks/useProductFilters';

const HEADINGS = {
  new: { eyebrow: 'Just Landed', title: 'New Arrivals' },
  bestsellers: { eyebrow: 'Most Loved', title: 'Best Sellers' },
  default: { eyebrow: 'The Full Collection', title: 'Shop All Jewellery' },
};

export default function Shop() {
  const [searchParams] = useSearchParams();
  const { slug: collectionSlug } = useParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const filterParam = searchParams.get('filter');
  const categoryParam = searchParams.get('category') ?? collectionSlug;
  const occasionParam = searchParams.get('occasion');
  const searchParam = searchParams.get('search');

  const baseParams = useMemo(() => {
    if (filterParam === 'new') return { isNewArrival: true };
    if (filterParam === 'bestsellers') return { isBestSeller: true };
    return {};
  }, [filterParam]);

  const filtersApi = useProductFilters(baseParams, { pageSize: 12 });
  const { patchFilters } = filtersApi;

  // The URL is the source of truth for category / occasion / search. Always
  // apply it — including "no param" — so leaving /collections/minimal for /shop
  // clears the category instead of leaving a stale filter active. (Sidebar
  // changes made on the page do not touch the URL, so they are unaffected.)
  useEffect(() => {
    patchFilters({
      categories: categoryParam ? [categoryParam] : [],
      occasions: occasionParam ? [occasionParam] : [],
      search: searchParam ?? '',
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryParam, occasionParam, searchParam]);

  const heading = HEADINGS[filterParam] ?? HEADINGS.default;
  const catalogEmpty = filtersApi.total === 0 && filtersApi.activeChips.length === 0;

  return (
    <div className="bg-bg pb-16 pt-7 sm:pt-9 lg:pt-10">
      <div className="container-luxury">
        <Reveal>
          <p className="eyebrow">{heading.eyebrow}</p>
          <h1 className="mt-3 font-heading text-3xl text-brown sm:text-4xl">{heading.title}</h1>
        </Reveal>

        <div className="mt-7 flex flex-col gap-7 lg:flex-row lg:gap-9">
          <FilterSidebar filtersApi={filtersApi} />

          <div className="min-w-0 flex-1">
            <ShopToolbar
              filtersApi={filtersApi}
              total={filtersApi.total}
              onOpenMobileFilters={() => setMobileFiltersOpen(true)}
            />

            <ActiveFilterChips
              chips={filtersApi.activeChips}
              onRemove={filtersApi.removeChip}
              onClearAll={filtersApi.clearAll}
            />

            <div className="mt-6">
              {filtersApi.error ? (
                <p className="py-16 text-center text-sm text-red-600">{filtersApi.error}</p>
              ) : filtersApi.loading && filtersApi.visibleItems.length === 0 ? (
                <ProductGridSkeleton view={filtersApi.view} count={filtersApi.view === 'grid' ? 8 : 4} />
              ) : filtersApi.total === 0 ? (
                <EmptyState onClearAll={filtersApi.clearAll} catalogEmpty={catalogEmpty} />
              ) : (
                <>
                  <motion.div
                    layout
                    className={
                      filtersApi.view === 'grid'
                        ? 'grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-3 lg:gap-x-6'
                        : 'flex flex-col gap-5'
                    }
                  >
                    {filtersApi.visibleItems.map((product, i) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        index={i}
                        view={filtersApi.view}
                        prioritizeImage={filtersApi.view === 'grid'}
                        onQuickView={setQuickViewProduct}
                      />
                    ))}
                  </motion.div>

                  <LoadMoreControl pagination={filtersApi} />
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <MobileFilterDrawer
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        filtersApi={filtersApi}
        resultCount={filtersApi.total}
      />

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
