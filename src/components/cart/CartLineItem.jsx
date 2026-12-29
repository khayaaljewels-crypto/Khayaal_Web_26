import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineMinus, HiOutlinePlus, HiOutlineTrash, HiOutlineBookmark, HiOutlineArrowUturnLeft } from 'react-icons/hi2';
import { formatPrice } from '@/utils/format';
import { getItemPrice } from '@/context/CartContext';
import ImageWithFallback from '@/components/ui/ImageWithFallback';

export default function CartLineItem({ item, mode = 'cart', onQtyChange, onRemove, onSaveForLater, onMoveToCart }) {
  const price = getItemPrice(item);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -40, transition: { duration: 0.3 } }}
      className="flex gap-3 border-b border-border py-5 last:border-b-0 xs:py-6 sm:gap-6"
    >
      <Link to={`/product/${item.product.slug}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-beige xs:h-24 xs:w-24 sm:h-32 sm:w-32">
        <ImageWithFallback src={item.product.images[0]} alt={item.product.name} loading="lazy" width={160} height={160} className="h-full w-full object-cover" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link to={`/product/${item.product.slug}`}>
              <p className="line-clamp-2 font-heading text-sm text-brown sm:text-base">{item.product.name}</p>
            </Link>
            <p className="mt-1 font-medium text-brown">{formatPrice(price)}</p>
          </div>
          <button
            onClick={() => onRemove(item.key)}
            aria-label="Remove item"
            className="flex h-11 w-11 -mr-2 -mt-2 items-center justify-center text-text/40 transition-colors hover:text-red-500"
          >
            <HiOutlineTrash />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 sm:justify-between">
          {mode === 'cart' ? (
            <div className="flex items-center rounded-full border border-border">
              <button
                onClick={() => onQtyChange(item.key, item.quantity - 1)}
                className="flex h-10 w-10 items-center justify-center text-brown"
                aria-label="Decrease quantity"
              >
                <HiOutlineMinus className="text-xs" />
              </button>
              <span className="w-8 text-center text-sm">{item.quantity}</span>
              <button
                onClick={() => onQtyChange(item.key, item.quantity + 1)}
                className="flex h-10 w-10 items-center justify-center text-brown"
                aria-label="Increase quantity"
              >
                <HiOutlinePlus className="text-xs" />
              </button>
            </div>
          ) : (
            <span className="text-xs text-text/50">Qty: {item.quantity}</span>
          )}

          {mode === 'cart' && onSaveForLater && (
            <button
              onClick={() => onSaveForLater(item.key)}
              className="flex min-h-10 items-center gap-1.5 text-xs font-medium text-text/50 hover:text-gold sm:ml-auto"
            >
              <HiOutlineBookmark /> Save for Later
            </button>
          )}
          {mode === 'saved' && onMoveToCart && (
            <button
              onClick={() => onMoveToCart(item.key)}
              className="flex items-center gap-1.5 text-xs font-medium text-gold hover:underline"
            >
              <HiOutlineArrowUturnLeft /> Move to Cart
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
