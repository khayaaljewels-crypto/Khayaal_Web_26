import { Link, useLocation } from 'react-router-dom';
import { useStorefrontCategories } from '@/hooks/useStorefrontCategories';

export function CategoryNavigationLinks({ onNavigate }) {
  const { pathname } = useLocation();
  const categories = useStorefrontCategories();

  return categories.map((category) => {
    const isActive = pathname === `/collections/${category.slug}`;
    return (
      <div key={category.slug} className="shrink-0">
        <Link
          to={`/collections/${category.slug}`}
          aria-current={isActive ? 'page' : undefined}
          onClick={onNavigate}
          className={`flex h-9 items-center justify-center rounded-full border bg-bg px-3 text-[9px] font-medium uppercase leading-none tracking-[0.12em] transition-colors duration-200 ease-out sm:px-3.5 sm:text-[10px] ${
            isActive
              ? 'border-gold bg-gold/10 text-gold'
              : 'border-border text-brown hover:border-gold hover:bg-beige/50 hover:text-gold'
          } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold`}
        >
          {category.name}
        </Link>
      </div>
    );
  });
}

export default function CategoryNavigation({ hidden = false }) {
  return (
    <section className={`relative z-40 h-15 border-b border-border bg-bg ${hidden ? 'invisible' : ''}`}>
      <div className="h-full w-full px-3 sm:px-5 lg:px-8 2xl:px-12">
        <nav
          aria-label="Jewellery categories"
          className="no-scrollbar flex h-full w-full touch-pan-x flex-nowrap items-center justify-start gap-2 overflow-x-auto overscroll-x-contain whitespace-nowrap lg:justify-between"
        >
          <CategoryNavigationLinks />
        </nav>
      </div>
    </section>
  );
}
