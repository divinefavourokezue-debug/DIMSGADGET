import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, X, Tag, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { AppView, CategoryId, Product, SortOption } from '../types/store';
import { filterAndSortProducts, getUniqueBrands } from '../utils/commerce';
import { getStoredProducts } from '../utils/productStore';
import { ProductCard } from './ProductCard';

interface ShopPageProps {
  initialCategory?: CategoryId | 'all';
  initialDealsOnly?: boolean;
  initialSearch?: string;
  onNavigate: (view: AppView) => void;
  onAddToCart: (product: Product) => void;
}

export function ShopPage({
  initialCategory = 'all',
  initialDealsOnly = false,
  initialSearch = '',
  onNavigate,
  onAddToCart,
}: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [dealsOnly, setDealsOnly] = useState<boolean>(initialDealsOnly);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [sortOption, setSortOption] = useState<SortOption>('featured');

  useEffect(() => {
    setSelectedCategory(initialCategory);
    setDealsOnly(initialDealsOnly);
    setSearchQuery(initialSearch);
    setSelectedBrand('all');
  }, [initialCategory, initialDealsOnly, initialSearch]);

  const allProducts = getStoredProducts();
  const brands = getUniqueBrands(allProducts);

  const filteredProducts = filterAndSortProducts(allProducts, {
    category: selectedCategory,
    brand: selectedBrand,
    dealsOnly,
    search: searchQuery,
    sort: sortOption,
  });

  const bestSellers = allProducts.filter((p) => p.isBestSeller).slice(0, 3);
  const showBestSellersSpotlight =
    selectedCategory === 'all' &&
    selectedBrand === 'all' &&
    !dealsOnly &&
    searchQuery.trim() === '' &&
    sortOption === 'featured';

  const activeCategoryLabel =
    selectedCategory === 'all'
      ? dealsOnly
        ? 'Special Deals & Markdowns'
        : 'All Hardware Catalog'
      : CATEGORIES.find((c) => c.id === selectedCategory)?.name ?? 'Catalog';

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setDealsOnly(false);
    setSearchQuery('');
    setSortOption('featured');
  };

  return (
    <div className="bg-[#FAF9F7] min-h-[75vh]">
      {/* Catalog Header - Bright White & Warm Orange */}
      <section className="bg-gradient-to-b from-white via-[#FFF8F2] to-white text-[#0A0A0A] py-12 sm:py-16 border-b border-[#FF7900]/15 relative overflow-hidden">
        {/* Ambient glow accent */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FF7900]/10 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#E06500] mb-2">
            Hardware Catalog
          </p>

          <div className="mt-1 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0A0A0A] [text-wrap:balance]">
                {activeCategoryLabel}
              </h1>
              <p className="mt-2 text-sm text-neutral-600 tabular-nums font-mono">
                Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'gadget' : 'gadgets'} · Official Nigerian pricing in ₦ (NGN)
              </p>
            </div>

            {/* Elevated Search Bar */}
            <div className="w-full md:w-96">
              <label htmlFor="shop-search-input" className="sr-only">
                Search products
              </label>
              <div className="relative group">
                <Search className="w-4 h-4 text-neutral-400 group-focus-within:text-[#FF7900] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
                <input
                  id="shop-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search iPhone, MacBook, JBL, GaN..."
                  className="w-full h-11 pl-10 pr-9 rounded-xl bg-white border border-black/12 text-sm text-[#0A0A0A] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#FF7900]/25 focus:border-[#FF7900] shadow-xs transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-[#0A0A0A]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Sort Toolbar */}
      <section className="bg-white/80 backdrop-blur-md border-b border-black/[0.08] sticky top-16 sm:top-20 z-30 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3.5">
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by category">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`relative h-9 px-4 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all ${
                selectedCategory === 'all'
                  ? 'text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200/80 hover:text-[#0A0A0A]'
              }`}
            >
              {selectedCategory === 'all' && (
                <motion.span
                  layoutId="shop-category-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF5500] shadow-[0_4px_12px_rgba(255,121,0,0.35)]"
                />
              )}
              <span className="relative z-10">All Hardware ({allProducts.length})</span>
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`relative h-9 px-4 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all ${
                  selectedCategory === category.id
                    ? 'text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200/80 hover:text-[#0A0A0A]'
                }`}
              >
                {selectedCategory === category.id && (
                  <motion.span
                    layoutId="shop-category-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF5500] shadow-[0_4px_12px_rgba(255,121,0,0.35)]"
                  />
                )}
                <span className="relative z-10">{category.name}</span>
              </button>
            ))}
          </div>

          {/* Secondary Row: Brand, Deals Toggle & Sort */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-500 mr-1">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF7900]" />
                <span>Filters:</span>
              </div>

              <label htmlFor="brand-filter" className="sr-only">
                Filter by brand
              </label>
              <select
                id="brand-filter"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="h-9 px-3 rounded-lg bg-neutral-100 border border-black/10 text-xs font-bold text-[#0A0A0A] focus:outline-none focus:ring-1 focus:ring-[#FF7900] focus:border-[#FF7900]"
              >
                <option value="all">All Brands</option>
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setDealsOnly((prev) => !prev)}
                aria-pressed={dealsOnly}
                className={`h-9 px-3.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all inline-flex items-center gap-1.5 ${
                  dealsOnly
                    ? 'bg-[#FF7900] text-white shadow-[0_2px_8px_rgba(255,121,0,0.3)]'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200/80 hover:text-[#0A0A0A]'
                }`}
              >
                <Tag className="w-3 h-3" />
                <span>Discount Deals Only</span>
              </button>

              {(selectedCategory !== 'all' || selectedBrand !== 'all' || dealsOnly || searchQuery) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="h-9 px-3 rounded-lg text-xs font-semibold text-neutral-500 hover:text-[#FF7900] transition-colors underline underline-offset-4"
                >
                  Clear Filters
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs font-bold text-neutral-500 whitespace-nowrap">
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                className="h-9 px-3 rounded-lg bg-neutral-100 border border-black/10 text-xs font-bold text-[#0A0A0A] focus:outline-none focus:ring-1 focus:ring-[#FF7900] focus:border-[#FF7900]"
              >
                <option value="featured">Featured First</option>
                <option value="newest">Newest Arrivals</option>
                <option value="best-selling">Top Best Sellers</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        {showBestSellersSpotlight && (
          <div>
            <div className="flex items-end justify-between mb-6 pb-3 border-b border-black/[0.08]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF7900]">
                  Customer Favorites
                </p>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0A0A0A]">
                  Top Best-Selling Gadgets
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSortOption('best-selling')}
                className="text-xs font-bold text-[#0A0A0A] hover:text-[#FF7900] transition-colors inline-flex items-center gap-1"
              >
                <span>View All Best Sellers</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {bestSellers.map((product) => (
                <ProductCard
                  key={`best-${product.id}`}
                  product={product}
                  onViewProduct={(id) => onNavigate({ page: 'product', productId: id })}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>

            <div className="mt-16 pt-10 border-t border-black/[0.08]">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0A0A0A] mb-6">
                Full Catalog Hardware ({filteredProducts.length} Items)
              </h2>
            </div>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="py-20 px-6 text-center bg-white rounded-3xl border border-black/[0.08] max-w-lg mx-auto shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-400 mx-auto mb-4">
              <Search className="w-8 h-8" />
            </div>
            <h2 className="font-display text-xl font-bold text-[#0A0A0A]">
              No matching gadgets found
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Try adjusting your search query, brand selection, or category filter to discover available hardware.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 h-11 px-6 rounded-xl bg-[#0A0A0A] hover:bg-[#FF7900] text-white text-xs font-bold transition-all shadow-md"
            >
              Show All Available Gadgets
            </button>
          </div>
        ) : (
          <motion.div
            layout
            data-testid="shop-product-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={(id) => onNavigate({ page: 'product', productId: id })}
                onAddToCart={onAddToCart}
              />
            ))}
          </motion.div>
        )}
      </section>
    </div>
  );
}
