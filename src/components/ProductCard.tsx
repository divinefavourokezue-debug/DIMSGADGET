import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { Product } from '../types/store';
import { formatNaira, getDiscountPercentage, getEffectivePrice } from '../utils/commerce';
import { SafeImage } from './SafeImage';
import { CATEGORIES } from '../data/products';

interface ProductCardProps {
  product: Product;
  onViewProduct: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onViewProduct, onAddToCart }: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const effectivePrice = getEffectivePrice(product);
  const discountPct = getDiscountPercentage(product.price, product.discountPrice);
  const categoryName =
    CATEGORIES.find((cat) => cat.id === product.category)?.name ?? product.category;
  const isOutOfStock = product.availability === 'Out of Stock';

  const handleQuickAdd = () => {
    if (isOutOfStock) return;
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <motion.article
      data-testid={`product-card-${product.id}`}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      className="group relative flex flex-col bg-white border border-black/[0.08] hover:border-[#FF7900]/70 rounded-2xl overflow-hidden shadow-[0_6px_22px_-10px_rgba(10,10,10,0.06)] hover:shadow-[0_22px_45px_-14px_rgba(255,121,0,0.2)] transition-all duration-300"
    >
      {/* Image Stage */}
      <div className="relative aspect-[4/3] w-full bg-gradient-to-b from-[#FBFBFD] via-[#F4F4F7] to-[#ECECF1] overflow-hidden border-b border-black/[0.06]">
        <button
          type="button"
          onClick={() => onViewProduct(product.id)}
          aria-label={`View ${product.name}`}
          className="relative w-full h-full block text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#FF7900]"
        >
          <SafeImage
            src={product.images[0]}
            alt={product.name}
            fallbackLabel={product.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />
        </button>

        {/* Orange Discount / New Arrival Tag */}
        {(discountPct !== null || product.isNewArrival) && (
          <div className="absolute top-3 left-3 pointer-events-none">
            <span className="inline-block px-2.5 py-1 rounded-lg bg-[#FF7900] text-white text-[10px] font-mono font-bold tracking-wider shadow-sm">
              {discountPct !== null ? `-${discountPct}% OFF` : 'NEW ARRIVAL'}
            </span>
          </div>
        )}

        {/* Small 2% Black Accent: Quick View Hover Pill */}
        <button
          type="button"
          onClick={() => onViewProduct(product.id)}
          aria-label={`Inspect ${product.name}`}
          className="opacity-0 group-hover:opacity-100 transition-all duration-200 absolute bottom-3 right-3 h-8 px-3 rounded-lg bg-[#0B0B0E]/90 backdrop-blur-md text-white hover:bg-[#FF7900] text-xs font-bold inline-flex items-center gap-1.5 shadow-md"
        >
          <span>Quick View</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-[0.12em] text-[#E06500] truncate">
            <span>{product.brand}</span>
            <span aria-hidden="true" className="text-neutral-300">·</span>
            <span className="text-neutral-500 font-semibold truncate">{categoryName}</span>
          </div>

          <span
            className={`font-semibold shrink-0 ${
              isOutOfStock ? 'text-red-600' : 'text-neutral-500'
            }`}
          >
            {product.availability}
          </span>
        </div>

        <h3 className="mt-2 font-display text-[15px] sm:text-base font-bold text-[#0A0A0A] leading-snug line-clamp-2">
          <button
            type="button"
            onClick={() => onViewProduct(product.id)}
            className="text-left hover:text-[#FF7900] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7900]"
          >
            {product.name}
          </button>
        </h3>

        {/* Pricing */}
        <div className="mt-3.5 pt-3 border-t border-black/[0.07] flex items-baseline justify-between gap-2 flex-wrap">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-base sm:text-lg font-extrabold text-[#0A0A0A] tabular-nums tracking-tight">
              {formatNaira(effectivePrice)}
            </span>
            {discountPct !== null && (
              <span className="font-mono text-xs text-neutral-400 line-through tabular-nums">
                {formatNaira(product.price)}
              </span>
            )}
          </div>

          {product.colors && product.colors.length > 0 && (
            <span className="text-[11px] font-medium text-neutral-400">
              {product.colors.length} {product.colors.length === 1 ? 'finish' : 'finishes'}
            </span>
          )}
        </div>

        {/* Actions: White/Orange Dominant */}
        <div className="mt-auto pt-4 grid grid-cols-2 gap-2.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => onViewProduct(product.id)}
            className="h-10 px-3 rounded-xl border border-black/15 text-xs font-bold text-[#0A0A0A] hover:border-[#FF7900] hover:text-[#FF7900] hover:bg-[#FFF7F0] transition-colors whitespace-nowrap"
          >
            View Details
          </motion.button>
          <motion.button
            type="button"
            whileTap={isOutOfStock ? undefined : { scale: 0.95 }}
            onClick={handleQuickAdd}
            disabled={isOutOfStock}
            aria-label={`Add ${product.name} to cart`}
            className={`h-10 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap shadow-xs ${
              isOutOfStock
                ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                : justAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gradient-to-r from-[#FF7900] to-[#FF5500] hover:from-[#E56B00] hover:to-[#E04B00] text-white shadow-[0_4px_14px_-3px_rgba(255,121,0,0.4)]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{isOutOfStock ? 'Sold Out' : 'Add to Bag'}</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
