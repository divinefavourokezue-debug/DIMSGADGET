import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Search, ShoppingBag, X, Phone, Sparkles } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { AppView, CategoryId } from '../types/store';

interface NavbarProps {
  currentView: AppView;
  cartCount: number;
  onNavigate: (view: AppView) => void;
  onJumpContact: () => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
}

export function Navbar({
  currentView,
  cartCount,
  onNavigate,
  onJumpContact,
  onOpenSearch,
  onOpenCart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = currentView.page === 'home';
  const isShopAll =
    currentView.page === 'shop' &&
    (!currentView.category || currentView.category === 'all') &&
    !currentView.dealsOnly;
  const isCategory = (cat: CategoryId) =>
    currentView.page === 'shop' && currentView.category === cat && !currentView.dealsOnly;
  const isDeals = currentView.page === 'shop' && Boolean(currentView.dealsOnly);

  const handleLinkAction = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  const navLinks = [
    { label: 'Home', active: isHome, onClick: () => onNavigate({ page: 'home' }) },
    { label: 'Shop All', active: isShopAll, onClick: () => onNavigate({ page: 'shop', category: 'all' }) },
    { label: 'Smartphones', active: isCategory('smartphones'), onClick: () => onNavigate({ page: 'shop', category: 'smartphones' }) },
    { label: 'Laptops', active: isCategory('laptops'), onClick: () => onNavigate({ page: 'shop', category: 'laptops' }) },
    { label: 'Accessories', active: isCategory('accessories'), onClick: () => onNavigate({ page: 'shop', category: 'accessories' }) },
    { label: 'Deals', active: isDeals, onClick: () => onNavigate({ page: 'shop', category: 'all', dealsOnly: true }) },
    { label: 'Contact', active: false, onClick: onJumpContact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-[#FF7900]/15 shadow-[0_6px_28px_-8px_rgba(255,121,0,0.08)]">
      {/* Top Dominant Orange Brand Utility Strip */}
      <div className="bg-gradient-to-r from-[#FF8500] via-[#FF7900] to-[#F25500] text-white text-xs font-semibold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 truncate tracking-wide">
            <span className="truncate font-semibold text-white">
              {STORE_CONFIG.valuePillars.join('  |  ')}
            </span>
            <span aria-hidden="true" className="text-white/55 hidden sm:inline">·</span>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'admin' })}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/18 hover:bg-[#0B0B0E] text-white border border-white/25 hover:border-[#0B0B0E] font-bold text-[10px] uppercase tracking-wider transition-all"
            >
              <Sparkles className="w-3 h-3" />
              <span>Admin Upload</span>
            </button>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'admin' })}
              className="sm:hidden text-[10px] font-bold text-white underline uppercase tracking-wider"
            >
              Admin Upload
            </button>
            <a
              href={`tel:+${STORE_CONFIG.whatsappNumber}`}
              className="inline-flex items-center gap-1.5 hover:underline underline-offset-2 transition-colors tabular-nums whitespace-nowrap text-white font-mono text-[11px]"
            >
              <Phone className="w-3 h-3 text-white" />
              <span>{STORE_CONFIG.displayPhone}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkAction(() => onNavigate({ page: 'home' }));
          }}
          aria-label="DIMS GADGETS Home"
          className="group inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7900]"
        >
          <img
            src={STORE_CONFIG.logoUrl}
            alt="DIMS GADGETS"
            className="h-12 sm:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-1.5 p-1 rounded-full bg-[#FFF7F0] border border-[#FF7900]/15"
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={link.onClick}
              className={`relative px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors duration-150 rounded-full ${
                link.active
                  ? 'text-white'
                  : 'text-neutral-700 hover:text-[#FF7900]'
              }`}
            >
              {link.active && (
                <motion.span
                  layoutId="navbar-active-pill"
                  transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#0B0B0E] shadow-sm"
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </button>
          ))}
        </nav>

        {/* Zone 3: Search & Cart controls + mobile menu toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            onClick={onOpenSearch}
            aria-label="Search products"
            className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-white hover:bg-[#FFF5EB] text-neutral-800 hover:text-[#FF7900] transition-colors border border-black/10 hover:border-[#FF7900]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7900]"
          >
            <Search className="w-4.5 h-4.5" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenCart}
            aria-label={`Open shopping cart (${cartCount} ${cartCount === 1 ? 'item' : 'items'})`}
            data-testid="cart-button"
            className="group h-10 px-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF5500] hover:from-[#E56B00] hover:to-[#E04B00] text-white text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap shrink-0 shadow-[0_6px_18px_-4px_rgba(255,121,0,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0E]"
          >
            <ShoppingBag className="w-4 h-4 text-white" />
            <span className="hidden sm:inline">Bag</span>
            <motion.span
              key={cartCount}
              initial={{ scale: 0.7, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 22 }}
              className="tabular-nums px-1.5 py-0.2 rounded-full bg-white text-[#FF7900] text-xs font-extrabold"
              data-testid="cart-count"
            >
              {cartCount}
            </motion.span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-xl bg-[#FFF5EB] text-[#0B0B0E] hover:text-[#FF7900] transition-colors border border-[#FF7900]/20"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="lg:hidden overflow-hidden border-t border-black/10 bg-white text-[#0A0A0A] shadow-xl"
          >
            <div className="px-4 py-4 space-y-1">
              {[
                { label: 'Home', action: () => onNavigate({ page: 'home' }) },
                { label: 'Shop All', action: () => onNavigate({ page: 'shop', category: 'all' }) },
                { label: 'Smartphones', action: () => onNavigate({ page: 'shop', category: 'smartphones' }) },
                { label: 'Laptops', action: () => onNavigate({ page: 'shop', category: 'laptops' }) },
                { label: 'Accessories', action: () => onNavigate({ page: 'shop', category: 'accessories' }) },
                { label: 'Deals', action: () => onNavigate({ page: 'shop', category: 'all', dealsOnly: true }) },
                { label: 'Contact', action: onJumpContact },
                { label: 'Admin Upload (Temporary)', action: () => onNavigate({ page: 'admin' }) },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkAction(item.action)}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold text-[#0A0A0A] hover:text-[#FF7900] hover:bg-[#FFF5EB] transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <p className="pt-3 px-3 text-xs font-semibold text-neutral-500 border-t border-black/10">
                {STORE_CONFIG.brandName} · {STORE_CONFIG.tagline}
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
