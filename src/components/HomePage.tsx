import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  Instagram,
  Facebook,
  ShieldCheck,
  Sparkles,
  Zap,
  BadgePercent,
  ChevronRight,
} from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { STORE_CONFIG } from '../config/store';
import { AppView, CategoryId, Product } from '../types/store';
import { buildWhatsAppUrl } from '../utils/commerce';
import { getStoredProducts } from '../utils/productStore';
import { ProductCard } from './ProductCard';
import { SafeImage } from './SafeImage';
import { SetupCarousel } from './SetupCarousel';

interface HomePageProps {
  onNavigate: (view: AppView) => void;
  onAddToCart: (product: Product) => void;
}

type HomeCollectionTab = 'featured' | 'smartphones' | 'laptops' | 'audio' | 'power';

const COLLECTION_TABS: { id: HomeCollectionTab; label: string; categories?: CategoryId[] }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'smartphones', label: 'Smartphones', categories: ['smartphones'] },
  { id: 'laptops', label: 'Laptops', categories: ['laptops', 'accessories'] },
  { id: 'audio', label: 'Audio', categories: ['audio', 'speakers'] },
  { id: 'power', label: 'Power & Watches', categories: ['power-banks', 'chargers-cables', 'smartwatches'] },
];

const TRUST_BRANDS = [
  'APPLE',
  'SAMSUNG',
  'SONY',
  'JBL',
  'ANKER',
  'DELL',
  'ORAIMO',
  'BOSE',
  'GOOGLE PIXEL',
  'LOGITECH',
];

export function HomePage({ onNavigate, onAddToCart }: HomePageProps) {
  const [collectionTab, setCollectionTab] = useState<HomeCollectionTab>('featured');
  const allProducts = getStoredProducts();

  const activeTabDef = COLLECTION_TABS.find((t) => t.id === collectionTab) ?? COLLECTION_TABS[0];
  const visibleCollection =
    collectionTab === 'featured'
      ? allProducts.filter((p) => p.featured).slice(0, 6)
      : allProducts.filter((p) => activeTabDef.categories?.includes(p.category)).slice(0, 6);

  const contactWhatsappUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappNumber,
    "Hello DIMS GADGETS, I would like information about your available gadgets."
  );

  const benefits = [
    {
      index: '01',
      icon: ShieldCheck,
      title: 'Smart Authenticity',
      tag: '100% Genuine',
      description:
        'Zero clones or gray-market units. Every iPhone, Samsung, MacBook, and audio accessory is factory sealed with verified IMEI & serial checks.',
    },
    {
      index: '02',
      icon: Sparkles,
      title: 'Curated Excellence',
      tag: 'Hand-Selected',
      description:
        'We test real-world Nigerian power reliability, battery endurance, and thermal resilience before listing any hardware model.',
    },
    {
      index: '03',
      icon: BadgePercent,
      title: 'Direct Naira Value',
      tag: 'Honest Pricing',
      description:
        'Competitive transparent Nigerian Naira (₦) pricing across flagship releases and everyday charging essentials without hidden foreign FX margins.',
    },
    {
      index: '04',
      icon: Zap,
      title: 'Fast WhatsApp Concierge',
      tag: 'Express Dispatch',
      description:
        'Build your bag online and chat directly with our Lagos store team on WhatsApp for same-day door delivery across Lagos and swift nationwide waybill.',
    },
  ];

  return (
    <div id="home" className="space-y-0">
      {/* Above-the-Fold Interactive Flagship Setup Showcase */}
      <SetupCarousel onNavigate={onNavigate} onAddToCart={onAddToCart} />

      {/* Brand Trust Strip */}
      <section className="bg-[#FFF8F2] border-y border-[#FF7900]/15 py-4 sm:py-5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E06500] shrink-0">
              Authorized Flagship Hardware
            </span>

            {/* Brand Names Row */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-2 text-xs font-mono font-bold tracking-widest text-neutral-700">
              {TRUST_BRANDS.map((brand) => (
                <span
                  key={brand}
                  className="hover:text-[#FF7900] transition-colors duration-200 cursor-default"
                >
                  {brand}
                </span>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3 text-[11px] text-neutral-600 font-medium shrink-0">
              <span>Lagos Express</span>
              <span aria-hidden="true" className="text-[#FF7900]/50">·</span>
              <span>Verified Warranty</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="bg-[#F7F7F9] py-16 sm:py-24 border-b border-black/[0.06] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E06500] mb-2">
                Browse Categories
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A] [text-wrap:balance]">
                Built for Every Part of Your Setup
              </h2>
              <p className="mt-2 text-sm sm:text-base text-neutral-600 max-w-xl">
                Explore curated hardware tiers engineered for seamless performance, audio fidelity, and all-day mobile power.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'all' })}
              className="group text-xs sm:text-sm font-bold text-white bg-[#0B0B0E] hover:bg-[#FF7900] inline-flex items-center gap-2 transition-all self-start sm:self-auto whitespace-nowrap px-5 py-2.5 rounded-xl shadow-sm"
            >
              <span>Explore All Hardware</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {CATEGORIES.map((category, index) => {
              const categoryProductCount = allProducts.filter((p) => p.category === category.id).length;
              return (
                <motion.button
                  key={category.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate({ page: 'shop', category: category.id })}
                  className="group text-left bg-white rounded-2xl overflow-hidden border border-black/[0.08] hover:border-[#FF7900] shadow-[0_6px_24px_-10px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_40px_-14px_rgba(255,121,0,0.22)] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7900] flex flex-col justify-between"
                >
                  <div className="aspect-[4/3] w-full bg-[#F1F1F5] overflow-hidden relative border-b border-black/[0.05]">
                    <SafeImage
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />

                    {/* Subtle Matte Black Model Counter */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[#0B0B0E]/85 backdrop-blur-md text-[10px] font-mono font-bold text-white tracking-wide border border-white/10">
                      {categoryProductCount} {categoryProductCount === 1 ? 'Model' : 'Models'}
                    </div>

                    {/* Gradient Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#FF7900]/80 via-[#FF7900]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3.5">
                      <span className="text-[11px] font-bold text-white flex items-center gap-1">
                        <span>Browse Collection</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between bg-white transition-colors duration-300">
                    <div>
                      <h3 className="font-display text-sm sm:text-base font-bold text-[#0A0A0A] group-hover:text-[#FF7900] transition-colors">
                        {category.name}
                      </h3>
                      <p className="mt-1 text-xs text-neutral-500 line-clamp-1">
                        {category.subtitle}
                      </p>
                    </div>

                    <div className="mt-3.5 pt-3 border-t border-black/[0.06] flex items-center justify-between text-[11px] font-semibold text-neutral-500 group-hover:text-[#FF7900] transition-colors">
                      <span>View Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Tabbed Collection Grid */}
      <section className="bg-white py-16 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E06500] mb-2">
                Curated Hardware
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A] [text-wrap:balance]">
                Shop Premium Hardware Tiers
              </h2>
              <p className="mt-2 text-sm sm:text-base text-neutral-600 max-w-xl">
                Browse tested flagship smartphones, high-wattage GaN chargers, noise-canceling acoustics, and professional laptops.
              </p>
            </div>

            {/* Segmented Orange & White Pill Tab Switcher */}
            <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#FFF7F0] border border-[#FF7900]/20 overflow-x-auto max-w-full lg:shrink-0">
              {COLLECTION_TABS.map((tab) => {
                const isActive = collectionTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCollectionTab(tab.id)}
                    className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                      isActive ? 'text-white' : 'text-neutral-700 hover:text-[#FF7900]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="home-collection-tab-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF5500] shadow-[0_4px_12px_rgba(255,121,0,0.3)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={collectionTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            >
              {visibleCollection.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewProduct={(id) => onNavigate({ page: 'product', productId: id })}
                  onAddToCart={onAddToCart}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-14 flex justify-center">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate({ page: 'shop', category: 'all' })}
              className="h-12 px-8 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF5500] hover:from-[#FFA040] hover:to-[#FF6600] text-white text-sm font-bold inline-flex items-center gap-2.5 transition-all shadow-[0_12px_28px_-6px_rgba(255,121,0,0.45)] whitespace-nowrap"
            >
              <span>Explore Complete Store Catalog ({allProducts.length} Items)</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Special Offers Banner - Radiant Orange Showcase */}
      <section className="bg-gradient-to-br from-[#FF8500] via-[#FF7300] to-[#E65100] text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/15 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#FFA74D]/25 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="rounded-3xl bg-white/12 border border-white/25 p-8 sm:p-12 lg:p-16 backdrop-blur-xl shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4">
                <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#FFF1E0]">
                  Limited Seasonal Markdowns
                </p>

                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance] leading-tight">
                  Seasonal Savings on Flagships, Audio &amp; GaN Power
                </h2>

                <p className="text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
                  Save up to 35% on authentic iPhone 16 Pro, Galaxy S25 Ultra, JBL portable acoustics, Anker 100W GaN desktop chargers, and Apple Silicon MacBooks.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/95 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    Instant Price Discounts
                  </span>
                  <span className="text-white/50 hidden sm:inline">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    Sealed Box with Warranty
                  </span>
                  <span className="text-white/50 hidden sm:inline">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    Same-Day Lagos Dispatch
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col lg:items-end gap-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onNavigate({ page: 'shop', category: 'all', dealsOnly: true })}
                  className="h-14 px-8 rounded-xl bg-white hover:bg-[#FFF5EB] text-[#E05E00] text-sm font-extrabold inline-flex items-center justify-center gap-2.5 transition-all shadow-[0_14px_30px_rgba(0,0,0,0.16)] whitespace-nowrap"
                >
                  <span>Explore All {allProducts.filter((p) => p.discountPrice).length} Deals</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
                <p className="text-[11px] text-white/85 font-mono">
                  *Deals valid while allocated stock lasts
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Warm Ivory & White Feature Pillars */}
      <section className="bg-[#FFF8F2] py-20 sm:py-28 border-b border-[#FF7900]/15 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E06500] mb-2">
              The DIMS GADGETS Standard
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A] [text-wrap:balance]">
              Built on Authenticity, Value, and Direct Support
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-neutral-600">
              Why thousands of Lagos creators, professionals, and students trust DIMS GADGETS for their everyday tech upgrades.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <motion.div
                  key={benefit.index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6 }}
                  className="p-7 rounded-2xl bg-white text-[#0A0A0A] border border-[#FF7900]/20 shadow-[0_12px_30px_-12px_rgba(255,121,0,0.14)] hover:border-[#FF7900] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#FFF3E6] border border-[#FF7900]/25 flex items-center justify-center text-[#FF7900]">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#E06500]">
                        {benefit.tag}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#FF7900]/70 tabular-nums">
                      {benefit.index}
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#0A0A0A]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-black/[0.06] flex items-center gap-2 text-xs font-semibold text-neutral-700">
                    <CheckCircle2 className="w-4 h-4 text-[#FF7900]" />
                    <span>DIMS Verified Promise</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact & Concierge Lounge */}
      <section id="contact" className="bg-white py-18 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl bg-gradient-to-br from-[#FFF7F0] via-white to-[#FFF1E5] text-[#0A0A0A] p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-xl border-2 border-[#FF7900]/30 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF7900]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="lg:col-span-7 space-y-5 relative z-10">
              <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#E06500]">
                Direct Store Concierge
              </p>

              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A] [text-wrap:balance]">
                Need Advice Before Ordering? Talk Directly With Our Team.
              </h2>

              <p className="text-sm sm:text-base text-neutral-600 max-w-xl leading-relaxed">
                Check real-time stock, verify IMEI warranty, compare configurations, or arrange same-day Lagos dispatch directly via WhatsApp or quick phone call.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href={contactWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-6 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF5500] hover:from-[#FFA040] hover:to-[#FF6600] text-white text-sm font-bold inline-flex items-center gap-2.5 transition-all shadow-[0_8px_20px_rgba(255,121,0,0.35)] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp · {STORE_CONFIG.displayPhone}</span>
                </a>
                <a
                  href={`tel:+${STORE_CONFIG.whatsappNumber}`}
                  className="h-12 px-5 rounded-xl bg-[#0B0B0E] hover:bg-[#FF7900] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap tabular-nums shadow-sm"
                >
                  <Phone className="w-4 h-4 text-[#FF9020]" />
                  <span>Call {STORE_CONFIG.displayPhone}</span>
                </a>
                <a
                  href={STORE_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow on Instagram"
                  className="h-12 px-4 rounded-xl bg-white hover:bg-[#FFF5EB] border border-black/10 hover:border-[#FF7900]/40 text-[#0A0A0A] text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#FF7900]" />
                  <span>Instagram</span>
                </a>
                <a
                  href={STORE_CONFIG.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow on Facebook"
                  className="h-12 px-4 rounded-xl bg-white hover:bg-[#FFF5EB] border border-black/10 hover:border-[#FF7900]/40 text-[#0A0A0A] text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <Facebook className="w-4 h-4 text-[#FF7900]" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-4 bg-white border border-black/[0.08] rounded-2xl p-6 sm:p-7 shadow-md relative z-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FFF3E6] border border-[#FF7900]/25 flex items-center justify-center text-[#FF7900] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-500">Phone &amp; WhatsApp</p>
                  <a
                    href={`tel:+${STORE_CONFIG.whatsappNumber}`}
                    className="mt-1 block text-base font-bold text-[#0A0A0A] hover:text-[#FF7900] transition-colors tabular-nums"
                  >
                    {STORE_CONFIG.displayPhone}
                  </a>
                  <p className="text-[11px] text-neutral-500 mt-0.5">Instant response for order confirmations</p>
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.06] flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FFF3E6] border border-[#FF7900]/25 flex items-center justify-center text-[#FF7900] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-500">Store Dispatch Center</p>
                  <p className="mt-1 text-sm font-semibold text-[#0A0A0A]">
                    {STORE_CONFIG.location}
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">Nationwide Nigerian delivery via tracked waybill</p>
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.06] flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FFF3E6] border border-[#FF7900]/25 flex items-center justify-center text-[#FF7900] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-500">Operating Hours</p>
                  <p className="mt-1 text-sm font-semibold text-[#0A0A0A]">
                    {STORE_CONFIG.openingHours}
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">WhatsApp orders accepted 24/7</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
