import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Plus,
} from 'lucide-react';
import { HERO_IMAGE } from '../data/products';
import { STORE_CONFIG } from '../config/store';
import { AppView, Product } from '../types/store';
import { buildWhatsAppUrl, formatNaira, getEffectivePrice } from '../utils/commerce';
import { getStoredProducts } from '../utils/productStore';
import { SafeImage } from './SafeImage';

interface HotspotPoint {
  productId: string;
  xPercent: number;
  yPercent: number;
  align?: 'left' | 'right';
}

interface SetupDefinition {
  id: string;
  code: string;
  label: string;
  title: string;
  subtitle: string;
  stageMode: 'single' | 'triptych';
  stageImage: string;
  stageAlt: string;
  hotspots: [HotspotPoint, HotspotPoint, HotspotPoint];
}

const CURATED_SETUPS: SetupDefinition[] = [
  {
    id: 'flagship-carry',
    code: 'SETUP 01',
    label: 'Flagship Carry',
    title: 'The Everyday Pro Kit',
    subtitle: 'M3 Pro workstation power paired with titanium iPhone 16 Pro and spatial ANC earbuds.',
    stageMode: 'single',
    stageImage: HERO_IMAGE,
    stageAlt: 'MacBook Pro laptop, iPhone 16 Pro, and wireless earbuds on dark studio surface',
    hotspots: [
      { productId: 'macbook-pro-14-m3', xPercent: 34, yPercent: 52, align: 'right' },
      { productId: 'iphone-16-pro-256', xPercent: 72, yPercent: 37, align: 'left' },
      { productId: 'airpods-pro-2-usbc', xPercent: 86, yPercent: 64, align: 'left' },
    ],
  },
  {
    id: 'studio-desk',
    code: 'SETUP 02',
    label: 'Studio Desk',
    title: 'Executive Workstation',
    subtitle: 'Ergonomic MX Master 3S & 7-in-1 hub paired with 140W Anker fast power and OLED ultrabook.',
    stageMode: 'single',
    stageImage: '/src/assets/images/prod_accessories_kit_1795721741685.jpg',
    stageAlt: 'USB-C multiport hub, wireless ergonomic mouse, and desk workstation setup',
    hotspots: [
      { productId: 'logitech-mx-hub-kit', xPercent: 32, yPercent: 54, align: 'right' },
      { productId: 'anker-737-powercore', xPercent: 75, yPercent: 52, align: 'left' },
      { productId: 'dell-xps-13-oled', xPercent: 61, yPercent: 16, align: 'left' },
    ],
  },
  {
    id: 'power-and-sound',
    code: 'SETUP 03',
    label: 'Power & Sound',
    title: 'Weekend Audio & Charge',
    subtitle: 'Galaxy S24 Ultra flagship paired with waterproof JBL Pro sound and 65W GaN fast charging.',
    stageMode: 'triptych',
    stageImage: '/src/assets/images/prod_bluetooth_speaker_1795721739782.jpg',
    stageAlt: 'Galaxy S24 Ultra, JBL Charge 5 speaker, and Anker 65W GaN charger trio',
    hotspots: [
      { productId: 'samsung-s24-ultra-512', xPercent: 18, yPercent: 50, align: 'right' },
      { productId: 'jbl-charge-5-pro', xPercent: 50, yPercent: 48, align: 'right' },
      { productId: 'anker-gan-65w-kit', xPercent: 82, yPercent: 52, align: 'left' },
    ],
  },
];

interface SetupCarouselProps {
  onNavigate: (view: AppView) => void;
  onAddToCart: (product: Product) => void;
}

export function SetupCarousel({ onNavigate, onAddToCart }: SetupCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeSpotIndex, setActiveSpotIndex] = useState<number>(0);
  const [addedItemId, setAddedItemId] = useState<string | null>(null);
  const [addedSetupId, setAddedSetupId] = useState<string | null>(null);

  const currentSetup = CURATED_SETUPS[activeIndex];
  const allProducts = getStoredProducts();
  const setupProducts = currentSetup.hotspots
    .map((spot) => allProducts.find((p) => p.id === spot.productId))
    .filter((p): p is Product => Boolean(p));

  const bundleTotal = setupProducts.reduce((sum, p) => sum + getEffectivePrice(p), 0);
  const bundleSavings = setupProducts.reduce(
    (sum, p) => sum + Math.max(0, p.price - getEffectivePrice(p)),
    0
  );

  const whatsappUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappNumber,
    `Hello DIMS GADGETS, I would like to order the "${currentSetup.title}" bundle (${formatNaira(bundleTotal)}).`
  );

  const switchSetup = (nextIndex: number) => {
    setActiveIndex(nextIndex);
    setActiveSpotIndex(0);
  };

  const handlePrev = () => {
    switchSetup((activeIndex - 1 + CURATED_SETUPS.length) % CURATED_SETUPS.length);
  };

  const handleNext = () => {
    switchSetup((activeIndex + 1) % CURATED_SETUPS.length);
  };

  const handleAddSingle = (product: Product) => {
    onAddToCart(product);
    setAddedItemId(product.id);
    window.setTimeout(() => setAddedItemId((curr) => (curr === product.id ? null : curr)), 1200);
  };

  const handleAddFullSetup = () => {
    setupProducts.forEach((product) => onAddToCart(product));
    setAddedSetupId(currentSetup.id);
    window.setTimeout(() => setAddedSetupId((curr) => (curr === currentSetup.id ? null : curr)), 1600);
  };

  if (setupProducts.length === 0) return null;

  return (
    <section
      aria-label="Interactive flagship gadget showcase"
      className="relative bg-white text-[#0A0A0A] overflow-hidden border-b border-[#FF7900]/15"
    >
      {/* Uploaded 3D Orange & White Cube Wallpaper (Prominent & Crisp) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/assets/aistudio/image_bb8a2813.png"
          alt=""
          className="w-full h-full object-cover object-center contrast-105 saturate-115"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-white/15 to-white/45" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,121,0,0.12),_transparent_65%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        {/* Crisp Frosted White & Orange Command Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 bg-white/85 backdrop-blur-md border border-[#FF7900]/25 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-[0_20px_50px_-15px_rgba(255,121,0,0.22)] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide">
              <span className="font-mono font-extrabold uppercase tracking-[0.16em] text-[#FF7900]">
                {STORE_CONFIG.brandName}
              </span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">{STORE_CONFIG.tagline}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0A0A0A] leading-tight [text-wrap:balance]">
              TECHNOLOGY THAT <span className="bg-gradient-to-r from-[#FF8500] to-[#FF4500] bg-clip-text text-transparent">MOVES YOU.</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 font-medium leading-relaxed">
              Discover authentic smartphones, laptops, audio gear, and fast charging systems with same-day Lagos dispatch &amp; nationwide Nigerian delivery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onNavigate({ page: 'shop', category: 'all' })}
              className="h-11 sm:h-12 px-6 sm:px-7 rounded-xl bg-gradient-to-r from-[#FF7900] via-[#FF7000] to-[#FF4A00] hover:from-[#E56B00] hover:to-[#E03D00] text-white text-xs sm:text-sm font-extrabold tracking-wide inline-flex items-center gap-2 transition-all shadow-[0_10px_28px_-6px_rgba(255,121,0,0.5)] whitespace-nowrap"
            >
              <span>EXPLORE ALL GADGETS</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </motion.button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 sm:h-12 px-5 sm:px-6 rounded-xl bg-white hover:bg-[#FFF5EB] border border-black/15 hover:border-[#FF7900] text-[#0A0A0A] hover:text-[#FF7900] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all whitespace-nowrap tabular-nums shadow-2xs"
            >
              <MessageCircle className="w-4 h-4 text-[#FF7900]" />
              <span>WhatsApp Store</span>
            </a>
          </div>
        </motion.div>

        {/* White & Orange Split Interactive Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl sm:rounded-3xl bg-white border border-black/[0.08] shadow-[0_28px_70px_-20px_rgba(17,17,17,0.16)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Interactive Stage (Warm Pearl White Frame) */}
          <div className="lg:col-span-7 bg-[#FBF9F7] text-[#0A0A0A] p-5 sm:p-8 flex flex-col justify-between gap-5 border-b lg:border-b-0 lg:border-r border-[#FF7900]/12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E06500]">
                  <span className="font-mono">{currentSetup.code}</span>
                  <span aria-hidden="true" className="text-neutral-300">·</span>
                  <span className="text-neutral-500 font-semibold">{currentSetup.label}</span>
                </div>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#0A0A0A]">
                  {currentSetup.title}
                </h2>
              </div>

              {/* Setup Switcher */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 p-1 rounded-full bg-white border border-black/[0.08] shadow-2xs">
                  {CURATED_SETUPS.map((setup, index) => (
                    <button
                      key={setup.id}
                      type="button"
                      onClick={() => switchSetup(index)}
                      aria-label={`Select ${setup.title}`}
                      className={`relative px-3 py-1 rounded-full text-xs font-bold transition-colors whitespace-nowrap ${
                        index === activeIndex
                          ? 'text-white'
                          : 'text-neutral-600 hover:text-[#FF7900]'
                      }`}
                    >
                      {index === activeIndex && (
                        <motion.span
                          layoutId="hero-setup-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF7900] to-[#FF5500] shadow-xs"
                        />
                      )}
                      <span className="relative z-10 font-mono">0{index + 1}</span>
                    </button>
                  ))}
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={handlePrev}
                  aria-label="Previous setup"
                  className="w-9 h-9 rounded-full bg-white border border-black/12 hover:border-[#FF7900] hover:text-[#FF7900] text-[#0A0A0A] inline-flex items-center justify-center transition-all shadow-2xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={handleNext}
                  aria-label="Next setup"
                  className="w-9 h-9 rounded-full bg-white border border-black/12 hover:border-[#FF7900] hover:text-[#FF7900] text-[#0A0A0A] inline-flex items-center justify-center transition-all shadow-2xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            {/* Interactive Hotspot Image Stage */}
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-white border border-black/10 shadow-md">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSetup.id}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.015 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full h-full"
                >
                  {currentSetup.stageMode === 'single' ? (
                    <SafeImage
                      src={currentSetup.stageImage}
                      alt={currentSetup.stageAlt}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full grid grid-cols-3 bg-[#F6F6F8] divide-x divide-black/10">
                      {setupProducts.map((prod) => (
                        <div key={prod.id} className="relative h-full overflow-hidden">
                          <SafeImage
                            src={prod.images[0]}
                            alt={prod.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Bottom scrim for prompt readability */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
                  />

                  {/* Interactive Numbered Hotspots (subtle black accent on inactive rings!) */}
                  {currentSetup.hotspots.map((spot, idx) => {
                    const product = setupProducts[idx];
                    if (!product) return null;
                    const isSpotActive = activeSpotIndex === idx;

                    return (
                      <div
                        key={`${currentSetup.id}-spot-${product.id}`}
                        style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                      >
                        {isSpotActive && (
                          <span
                            aria-hidden="true"
                            className="absolute -inset-2 rounded-full bg-[#FF7900] animate-ping opacity-55 pointer-events-none"
                          />
                        )}

                        <motion.button
                          type="button"
                          onMouseEnter={() => setActiveSpotIndex(idx)}
                          onFocus={() => setActiveSpotIndex(idx)}
                          onClick={() => setActiveSpotIndex(idx)}
                          whileHover={{ scale: 1.15 }}
                          whileTap={{ scale: 0.94 }}
                          aria-label={`Inspect hotspot ${idx + 1}: ${product.name}`}
                          data-testid={`hero-hotspot-${idx + 1}`}
                          className={`relative w-8 h-8 rounded-full font-mono text-xs font-black inline-flex items-center justify-center transition-all shadow-lg border-2 ${
                            isSpotActive
                              ? 'bg-[#FF7900] text-white border-white scale-110 ring-4 ring-[#FF7900]/40'
                              : 'bg-[#0B0B0E]/90 text-white border-white/95 hover:bg-[#FF7900]'
                          }`}
                        >
                          {idx + 1}
                        </motion.button>

                        {/* Clean White Glass Floating Hotspot Callout */}
                        <AnimatePresence>
                          {isSpotActive && (
                            <motion.button
                              type="button"
                              onClick={() =>
                                onNavigate({ page: 'product', productId: product.id })
                              }
                              initial={{ opacity: 0, y: 6, scale: 0.94 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 6, scale: 0.94 }}
                              transition={{ duration: 0.16 }}
                              className={`hidden sm:flex items-center gap-2.5 absolute top-1/2 -translate-y-1/2 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-xl border border-[#FF7900]/30 shadow-xl whitespace-nowrap text-left hover:border-[#FF7900] ${
                                spot.align === 'left' ? 'right-11' : 'left-11'
                              }`}
                            >
                              <div className="w-9 h-8 rounded-lg bg-neutral-100 overflow-hidden shrink-0 border border-black/8">
                                <SafeImage src={product.images[0]} alt={product.name} />
                              </div>
                              <div>
                                <p className="text-xs font-bold text-[#0A0A0A] leading-tight">
                                  {product.name}
                                </p>
                                <p className="font-mono text-xs font-extrabold text-[#FF7900] tabular-nums">
                                  {formatNaira(getEffectivePrice(product))}
                                </p>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-[#FF7900] shrink-0" />
                            </motion.button>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}

                  <div className="absolute bottom-3 left-0 right-0 text-center pointer-events-none">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.18em] text-[#0A0A0A] shadow-sm">
                      Tap a hotspot to inspect device
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-neutral-600">
              <p className="line-clamp-1 font-medium">{currentSetup.subtitle}</p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'shop', category: 'all' })}
                className="font-bold text-[#0A0A0A] hover:text-[#FF7900] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors self-start sm:self-auto"
              >
                <span>View Full Catalog</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FF7900]" />
              </button>
            </div>
          </div>

          {/* Right Commerce Rail ("In this setup") */}
          <div className="lg:col-span-5 bg-white p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-black/[0.08]">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-display font-extrabold text-[#0A0A0A]">
                    In this setup
                  </span>
                  <span aria-hidden="true" className="text-neutral-300">·</span>
                  <span className="text-xs font-bold text-[#FF7900]">
                    Curated Bundle
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-neutral-500 tabular-nums">
                  {setupProducts.length} devices
                </span>
              </div>

              <div className="divide-y divide-black/[0.06] mt-1">
                {setupProducts.map((product, idx) => {
                  const isAdded = addedItemId === product.id;
                  const isHighlighted = activeSpotIndex === idx;

                  return (
                    <div
                      key={product.id}
                      onMouseEnter={() => setActiveSpotIndex(idx)}
                      className={`py-3.5 px-3 -mx-2 rounded-xl flex items-center gap-3.5 transition-all duration-200 ${
                        isHighlighted
                          ? 'bg-[#FFF6EE] ring-1 ring-[#FF7900]/30'
                          : 'bg-transparent hover:bg-neutral-50'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveSpotIndex(idx)}
                        aria-label={`Highlight item ${idx + 1}`}
                        className={`w-6 h-6 rounded-full font-mono text-[11px] font-black inline-flex items-center justify-center shrink-0 tabular-nums transition-all ${
                          isHighlighted
                            ? 'bg-[#FF7900] text-white shadow-xs'
                            : 'bg-neutral-100 text-neutral-700 hover:bg-[#FF7900] hover:text-white'
                        }`}
                      >
                        {idx + 1}
                      </button>

                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'product', productId: product.id })}
                        className="w-16 h-14 rounded-xl bg-neutral-50 border border-black/[0.07] overflow-hidden shrink-0"
                      >
                        <SafeImage src={product.images[0]} alt={product.name} />
                      </button>

                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#E06500]">
                          {product.brand}
                        </p>
                        <button
                          type="button"
                          onClick={() => onNavigate({ page: 'product', productId: product.id })}
                          className="font-display text-sm font-bold text-[#0A0A0A] hover:text-[#FF7900] transition-colors truncate block max-w-full text-left"
                        >
                          {product.name}
                        </button>
                        <p className="mt-0.5 font-mono text-xs font-extrabold text-[#0A0A0A] tabular-nums">
                          {formatNaira(getEffectivePrice(product))}
                        </p>
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleAddSingle(product)}
                        aria-label={`Quick add ${product.name} to cart`}
                        className={`w-9 h-9 rounded-xl border inline-flex items-center justify-center shrink-0 transition-all ${
                          isAdded
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-white border-black/15 text-[#0A0A0A] hover:border-[#FF7900] hover:bg-[#FF7900] hover:text-white'
                        }`}
                      >
                        {isAdded ? <Check className="w-4 h-4 stroke-[3]" /> : <Plus className="w-4 h-4" />}
                      </motion.button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Warm Orange & White Complete Setup Checkout Box */}
            <div className="pt-4 mt-3 border-t border-black/[0.08] space-y-3.5">
              <div className="p-4 rounded-xl bg-[#FFF6EE] border border-[#FF7900]/25 flex items-end justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-[#0A0A0A]">Complete Setup Bundle</p>
                  {bundleSavings > 0 ? (
                    <span className="inline-block mt-0.5 text-[11px] font-mono font-bold text-[#E06500] tabular-nums">
                      Save {formatNaira(bundleSavings)} on bundle
                    </span>
                  ) : (
                    <p className="text-[11px] text-neutral-500">All 3 curated devices included</p>
                  )}
                </div>
                <div className="text-right">
                  <span className="block font-mono text-xl font-extrabold text-[#0A0A0A] tabular-nums tracking-tight">
                    {formatNaira(bundleTotal)}
                  </span>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddFullSetup}
                data-testid="add-full-setup"
                className={`w-full h-13 px-5 rounded-xl text-sm font-extrabold inline-flex items-center justify-between transition-all shadow-md ${
                  addedSetupId === currentSetup.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gradient-to-r from-[#FF7900] to-[#FF5500] hover:from-[#E56B00] hover:to-[#E04B00] text-white shadow-[0_8px_22px_-4px_rgba(255,121,0,0.45)]'
                }`}
              >
                <span>
                  {addedSetupId === currentSetup.id
                    ? 'Full Setup Added to Bag!'
                    : 'Add Full Setup to Bag'}
                </span>
                {addedSetupId === currentSetup.id ? (
                  <Check className="w-5 h-5 stroke-[3]" />
                ) : (
                  <ArrowRight className="w-5 h-5" />
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
