import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, X, Sparkles } from 'lucide-react';
import { AppView } from '../types/store';
import { filterAndSortProducts, formatNaira, getEffectivePrice } from '../utils/commerce';
import { getStoredProducts } from '../utils/productStore';
import { SafeImage } from './SafeImage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: AppView) => void;
}

const QUICK_SEARCH_CHIPS = ['iPhone 16', 'Galaxy S25', 'MacBook', 'JBL Speaker', 'Anker 100W', 'AirPods'];

export function SearchModal({ isOpen, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const matches = filterAndSortProducts(getStoredProducts(), { search: query }).slice(0, 6);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onNavigate({ page: 'shop', category: 'all', search: query });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search gadgets"
        >
          {/* Frosted Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-black/65 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="relative z-10 w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-black/10 overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="flex items-center gap-3 px-6 py-4 border-b border-black/[0.08] bg-neutral-50/50">
              <Search className="w-5 h-5 text-[#FF7900] shrink-0" />
              <label htmlFor="global-search-input" className="sr-only">
                Search DIMS GADGETS catalog
              </label>
              <input
                ref={inputRef}
                id="global-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search iPhone, MacBook, JBL, GaN chargers..."
                className="flex-1 text-base font-medium text-[#0A0A0A] placeholder:text-neutral-400 focus:outline-none bg-transparent"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear query"
                  className="p-1 text-neutral-400 hover:text-[#0A0A0A]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-neutral-500 hover:text-[#0A0A0A] hover:bg-neutral-200/60"
              >
                <X className="w-5 h-5" />
              </button>
            </form>

            {/* Quick Suggestions Chips */}
            <div className="px-6 py-2.5 bg-neutral-100/60 border-b border-black/[0.06] flex items-center gap-2 overflow-x-auto">
              <div className="flex items-center gap-1 text-[11px] font-bold text-neutral-400 uppercase tracking-wider shrink-0">
                <Sparkles className="w-3 h-3 text-[#FF7900]" />
                <span>Trending:</span>
              </div>
              {QUICK_SEARCH_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setQuery(chip)}
                  className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white hover:bg-[#FF7900] hover:text-white text-neutral-700 border border-black/[0.08] transition-colors shrink-0 shadow-2xs"
                >
                  {chip}
                </button>
              ))}
            </div>

            <div className="max-h-96 overflow-y-auto p-3">
              {matches.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm font-semibold text-neutral-800">
                    No gadgets matched &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-neutral-400">
                    Try searching by brand name, category, or model specifications.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-black/[0.06]">
                  {matches.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate({ page: 'product', productId: product.id });
                          onClose();
                        }}
                        className="w-full p-3 rounded-2xl hover:bg-neutral-100/70 flex items-center gap-4 text-left transition-colors group"
                      >
                        <div className="w-14 h-14 rounded-xl bg-neutral-100 p-1 overflow-hidden shrink-0 border border-black/[0.06] flex items-center justify-center">
                          <SafeImage src={product.images[0]} alt={product.name} className="w-full h-full object-contain" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] text-[#E06500] font-bold uppercase tracking-wider">
                            {product.brand}
                          </p>
                          <p className="font-display text-sm font-bold text-[#0A0A0A] group-hover:text-[#FF7900] transition-colors truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-neutral-500 line-clamp-1">
                            {product.category}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-mono text-sm font-bold text-[#0A0A0A] tabular-nums block">
                            {formatNaira(getEffectivePrice(product))}
                          </span>
                          <span className="text-[11px] font-semibold text-[#FF7900] opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-0.5">
                            <span>View</span>
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="px-6 py-3.5 bg-neutral-50 border-t border-black/[0.08] flex items-center justify-between">
              <span className="text-xs text-neutral-500 font-mono">
                Press Enter to view all results in Shop
              </span>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ page: 'shop', category: 'all', search: query });
                  onClose();
                }}
                className="text-xs font-bold text-[#FF7900] hover:text-[#E56B00] inline-flex items-center gap-1.5"
              >
                <span>Browse Full Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
