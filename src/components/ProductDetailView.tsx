import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Sparkles,
  Share2,
} from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { STORE_CONFIG } from '../config/store';
import { AppView, Product } from '../types/store';
import {
  buildSingleProductWhatsAppMessage,
  buildWhatsAppUrl,
  formatNaira,
  getDiscountPercentage,
  getEffectivePrice,
} from '../utils/commerce';
import { getStoredProducts } from '../utils/productStore';
import { ProductCard } from './ProductCard';
import { SafeImage } from './SafeImage';

interface ProductDetailViewProps {
  productId: string;
  onNavigate: (view: AppView) => void;
  onAddToCart: (product: Product, selectedColor?: string, quantity?: number) => void;
}

export function ProductDetailView({
  productId,
  onNavigate,
  onAddToCart,
}: ProductDetailViewProps) {
  const allProducts = getStoredProducts();
  const product = allProducts.find((p) => p.id === productId);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] ?? 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState('');
  const [addedConfirm, setAddedConfirm] = useState(false);
  const [showMessagePreview, setShowMessagePreview] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImageIndex(0);
      setSelectedColor(product.colors[0] ?? 'Standard');
      setQuantity(1);
      setAddedConfirm(false);
      setShowMessagePreview(false);
      setCopiedLink(false);
    }
  }, [productId, product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-[#0A0A0A]">Product not found</h1>
        <p className="mt-2 text-sm text-neutral-500">
          The product you selected is unavailable or has been moved.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'shop', category: 'all' })}
          className="mt-6 h-11 px-6 rounded-xl bg-[#0A0A0A] text-white text-sm font-bold hover:bg-[#FF7900] transition-colors"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const categoryInfo = CATEGORIES.find((c) => c.id === product.category);
  const effectivePrice = getEffectivePrice(product);
  const discountPct = getDiscountPercentage(product.price, product.discountPrice);
  const isOutOfStock = product.availability === 'Out of Stock';

  const whatsappMessage = buildSingleProductWhatsAppMessage({
    customerName,
    productName: product.name,
    selectedColor,
    quantity,
    unitPrice: effectivePrice,
  });
  const whatsappUrl = buildWhatsAppUrl(STORE_CONFIG.whatsappNumber, whatsappMessage);

  const relatedProducts = allProducts.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.brand === product.brand)
  ).slice(0, 3);

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    onAddToCart(product, selectedColor, quantity);
    setAddedConfirm(true);
    window.setTimeout(() => setAddedConfirm(false), 1800);
  };

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // noop
    }
  };

  return (
    <div className="bg-[#FAF9F7] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center justify-between text-xs font-semibold text-neutral-500">
          <div className="flex items-center gap-2 overflow-x-auto py-1">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'all' })}
              className="inline-flex items-center gap-1.5 text-[#0A0A0A] hover:text-[#FF7900] font-bold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Catalog</span>
            </button>
            <span aria-hidden="true" className="text-neutral-300">/</span>
            {categoryInfo && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: categoryInfo.id })}
                  className="hover:text-[#FF7900] transition-colors"
                >
                  {categoryInfo.name}
                </button>
                <span aria-hidden="true" className="text-neutral-300">/</span>
              </>
            )}
            <span className="text-neutral-400 truncate max-w-xs">{product.name}</span>
          </div>

          <button
            type="button"
            onClick={handleCopyShare}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-black/10 hover:border-[#FF7900] text-xs font-semibold text-neutral-700 transition-colors shadow-sm"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
          </button>
        </nav>

        {/* Hero Product Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            <div className="aspect-[4/3] w-full rounded-3xl bg-gradient-to-b from-[#FBFBFC] via-[#F4F4F6] to-[#ECECEF] border border-black/[0.08] overflow-hidden relative shadow-lg">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${product.id}-img-${selectedImageIndex}`}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full p-4 sm:p-6 flex items-center justify-center"
                >
                  <SafeImage
                    src={product.images[selectedImageIndex] ?? product.images[0]}
                    alt={product.name}
                    loading="eager"
                    className="w-full h-full object-contain filter drop-shadow-[0_16px_28px_rgba(0,0,0,0.12)]"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Floating Discount Pill */}
              {discountPct !== null && (
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#FF7900] to-[#FF5500] text-white text-xs font-mono font-extrabold shadow-md tracking-tight">
                  SAVE {discountPct}% OFF
                </div>
              )}

              {/* Availability Badge */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-black/[0.08] text-[11px] font-bold shadow-sm">
                {isOutOfStock ? (
                  <span className="text-red-700 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Out of Stock
                  </span>
                ) : (
                  <span className="text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {product.availability}
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Switcher */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, index) => (
                  <button
                    key={`${product.id}-thumb-${index}`}
                    type="button"
                    onClick={() => setSelectedImageIndex(index)}
                    aria-label={`View image ${index + 1} of ${product.name}`}
                    className={`aspect-[4/3] rounded-2xl overflow-hidden bg-white border-2 p-1.5 transition-all shadow-sm ${
                      selectedImageIndex === index
                        ? 'border-[#FF7900] ring-2 ring-[#FF7900]/20 scale-102'
                        : 'border-transparent hover:border-black/20 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SafeImage src={img} alt={`${product.name} view ${index + 1}`} className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}

            {/* Trust highlights under gallery */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-2xl bg-white border border-black/[0.06] text-center shadow-xs">
                <ShieldCheck className="w-4 h-4 text-[#FF7900] mx-auto mb-1" />
                <p className="text-[11px] font-bold text-[#0A0A0A]">100% Genuine</p>
                <p className="text-[10px] text-neutral-400">Direct Importer</p>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-black/[0.06] text-center shadow-xs">
                <Truck className="w-4 h-4 text-[#FF7900] mx-auto mb-1" />
                <p className="text-[11px] font-bold text-[#0A0A0A]">Fast Lagos Dispatch</p>
                <p className="text-[10px] text-neutral-400">Same-Day / Next-Day</p>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-black/[0.06] text-center shadow-xs">
                <Sparkles className="w-4 h-4 text-[#FF7900] mx-auto mb-1" />
                <p className="text-[11px] font-bold text-[#0A0A0A]">Store Warranty</p>
                <p className="text-[10px] text-neutral-400">Verified Quality</p>
              </div>
            </div>
          </div>

          {/* Right Purchase Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#E06500] uppercase tracking-wider">
                <span>{product.brand}</span>
                <span aria-hidden="true" className="text-neutral-300">·</span>
                <span>{categoryInfo?.name ?? product.category}</span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A] [text-wrap:balance]">
                {product.name}
              </h1>

              <p className="text-sm text-neutral-600 leading-relaxed pt-1">
                {product.description}
              </p>
            </div>

            {/* Price Module */}
            <div className="p-5 rounded-2xl bg-white border border-black/[0.08] shadow-sm flex items-baseline justify-between flex-wrap gap-4">
              <div>
                <p className="text-xs font-semibold text-neutral-400 mb-1">Official Nigerian Price (₦)</p>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#0A0A0A] tracking-tight tabular-nums">
                    {formatNaira(effectivePrice)}
                  </span>
                  {discountPct !== null && (
                    <span className="font-mono text-base text-neutral-400 line-through tabular-nums">
                      {formatNaira(product.price)}
                    </span>
                  )}
                </div>
              </div>

              {discountPct !== null && (
                <div className="text-right">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FF7900]/15 text-[#E06500] font-mono text-xs font-extrabold">
                    Save {discountPct}% Today
                  </span>
                </div>
              )}
            </div>

            {/* Color Selector */}
            {product.colors.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-[#0A0A0A]">
                  Color Finish: <span className="font-semibold text-[#FF7900]">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((color) => (
                    <motion.button
                      key={color}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedColor(color)}
                      className={`h-10 px-4 rounded-xl text-xs font-bold border transition-all ${
                        selectedColor === color
                          ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-md ring-2 ring-[#FF7900]/30'
                          : 'bg-white text-neutral-800 border-black/12 hover:border-[#FF7900] shadow-2xs'
                      }`}
                    >
                      {color}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="inline-flex items-center justify-between sm:justify-start border border-black/12 rounded-xl h-12 px-3 bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#0A0A0A] hover:bg-neutral-100 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span
                    data-testid="pdp-quantity"
                    className="w-12 text-center font-mono text-sm font-bold tabular-nums text-[#0A0A0A]"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#0A0A0A] hover:bg-neutral-100 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <motion.button
                  type="button"
                  whileTap={isOutOfStock ? undefined : { scale: 0.97 }}
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  data-testid="pdp-add-to-cart"
                  className={`flex-1 h-12 px-6 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2.5 transition-all shadow-md whitespace-nowrap ${
                    isOutOfStock
                      ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                      : addedConfirm
                        ? 'bg-emerald-600 text-white shadow-[0_4px_16px_rgba(16,185,129,0.35)]'
                        : 'bg-[#0B0B0E] hover:bg-neutral-900 text-white'
                  }`}
                >
                  {addedConfirm ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Your Shopping Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-[#FF7900]" />
                      <span>Add to Bag · {formatNaira(effectivePrice * quantity)}</span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            {/* Direct Instant WhatsApp Concierge Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#FFF7F0] via-white to-[#FFF2E5] border border-[#FF7900]/25 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#25D366] text-white flex items-center justify-center">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <h2 className="font-display text-sm font-bold text-[#0A0A0A]">
                    Instant WhatsApp Checkout
                  </h2>
                </div>
                <span className="font-mono text-xs font-bold text-[#E06500] tabular-nums">
                  Total: {formatNaira(effectivePrice * quantity)}
                </span>
              </div>

              <div>
                <label
                  htmlFor="pdp-customer-name"
                  className="block text-xs font-semibold text-neutral-600 mb-1.5"
                >
                  Customer Name (optional)
                </label>
                <input
                  id="pdp-customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name for WhatsApp invoice"
                  className="w-full h-10 px-3.5 rounded-xl bg-white border border-black/12 text-sm text-[#0A0A0A] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#FF7900]/20 focus:border-[#FF7900]"
                />
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="pdp-whatsapp-order"
                className="w-full h-12 px-6 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF5500] hover:from-[#FFA040] hover:to-[#FF6600] text-white text-sm font-bold inline-flex items-center justify-center gap-2.5 transition-all shadow-[0_4px_16px_rgba(255,121,0,0.35)]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm Order on WhatsApp</span>
              </a>

              <div>
                <button
                  type="button"
                  onClick={() => setShowMessagePreview((prev) => !prev)}
                  aria-expanded={showMessagePreview}
                  className="text-xs font-semibold text-neutral-500 hover:text-[#FF7900] underline underline-offset-4"
                >
                  {showMessagePreview ? 'Hide message preview' : 'Preview message to store'}
                </button>
                <AnimatePresence initial={false}>
                  {showMessagePreview && (
                    <motion.pre
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="mt-2.5 p-3.5 rounded-xl bg-white border border-black/10 text-xs font-mono text-neutral-700 whitespace-pre-wrap leading-relaxed overflow-hidden shadow-inner"
                    >
                      {whatsappMessage}
                    </motion.pre>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Technical Specifications */}
            <div className="pt-2">
              <h2 className="font-display text-base font-bold text-[#0A0A0A] mb-3">
                Technical Specifications &amp; Features
              </h2>
              <div className="rounded-2xl border border-black/[0.08] bg-white overflow-hidden shadow-2xs divide-y divide-black/[0.06]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3 px-4 grid grid-cols-3 gap-4 text-xs sm:text-sm hover:bg-neutral-50/70 transition-colors"
                  >
                    <dt className="text-neutral-500 font-medium">{spec.label}</dt>
                    <dd className="col-span-2 text-[#0A0A0A] font-bold tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Gadgets */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 pt-14 border-t border-black/[0.08]">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF7900]">
                  Complementary Gear
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#0A0A0A]">
                  Related Gadgets You May Like
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'shop', category: product.category })}
                className="text-xs font-bold text-[#0A0A0A] hover:text-[#FF7900] transition-colors inline-flex items-center gap-1"
              >
                <span>View More in {categoryInfo?.name}</span>
                <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {relatedProducts.map((related) => (
                <ProductCard
                  key={related.id}
                  product={related}
                  onViewProduct={(id) => onNavigate({ page: 'product', productId: id })}
                  onAddToCart={(p) => onAddToCart(p)}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
