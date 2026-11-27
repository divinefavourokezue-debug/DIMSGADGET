import { useState, useId } from 'react';
import { motion } from 'motion/react';
import { Plus, Trash2, Copy, Check, Upload, Package, ArrowRight, ShieldCheck } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { AvailabilityStatus, CategoryId, Product, ProductSpec } from '../types/store';
import { formatNaira, getEffectivePrice } from '../utils/commerce';
import {
  deleteStoredProduct,
  generateProductTypeScriptSnippet,
  getStoredProducts,
  saveStoredProduct,
} from '../utils/productStore';
import { SafeImage } from './SafeImage';

interface AdminUploadPageProps {
  onNavigate: (view: { page: 'home' } | { page: 'shop'; category?: CategoryId | 'all' }) => void;
}

export function AdminUploadPage({ onNavigate }: AdminUploadPageProps) {
  const [products, setProducts] = useState<Product[]>(getStoredProducts);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const nameId = useId();
  const brandId = useId();
  const categoryId = useId();
  const priceId = useId();
  const discountPriceId = useId();
  const availabilityId = useId();
  const imageUrlId = useId();
  const descriptionId = useId();
  const colorsId = useId();
  const featuredId = useId();
  const newArrivalId = useId();
  const bestSellerId = useId();

  // Form state
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('Apple');
  const [category, setCategory] = useState<CategoryId>('smartphones');
  const [price, setPrice] = useState<number>(450000);
  const [discountPrice, setDiscountPrice] = useState<number | ''>('');
  const [availability, setAvailability] = useState<AvailabilityStatus>('In Stock');
  const [imageUrl, setImageUrl] = useState('/src/assets/images/hero_tech_showcase_1795721738550.jpg');
  const [description, setDescription] = useState('');
  const [colors, setColors] = useState('Space Black, Silver');
  const [featured, setFeatured] = useState(true);
  const [isNewArrival, setIsNewArrival] = useState(true);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [specs, setSpecs] = useState<ProductSpec[]>([
    { label: 'Display', value: '6.7" OLED 120Hz' },
    { label: 'Storage', value: '256 GB NVMe' },
  ]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setImageUrl(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddSpec = () => {
    setSpecs((prev) => [...prev, { label: '', value: '' }]);
  };

  const handleUpdateSpec = (index: number, field: 'label' | 'value', val: string) => {
    setSpecs((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: val };
      return copy;
    });
  };

  const handleRemoveSpec = (index: number) => {
    setSpecs((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const id = name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-');

    const newProduct: Product = {
      id: `${id}-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      brand: brand.trim(),
      category,
      price: Number(price) || 100000,
      discountPrice: discountPrice !== '' ? Number(discountPrice) : undefined,
      description: description.trim() || 'High quality tech gear from DIMS GADGETS.',
      specs: specs.filter((s) => s.label.trim() && s.value.trim()),
      images: [imageUrl || '/src/assets/images/hero_tech_showcase_1795721738550.jpg'],
      colors: colors
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      availability,
      featured,
      isNewArrival,
      isBestSeller,
    };

    const updated = saveStoredProduct(newProduct);
    setProducts(updated);

    // Reset form
    setName('');
    setDescription('');
    setDiscountPrice('');
    alert(`Product "${newProduct.name}" added successfully and saved locally! You can copy its TypeScript snippet below to hardcode it later.`);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this product from local storage?')) {
      const updated = deleteStoredProduct(id);
      setProducts(updated);
    }
  };

  const handleCopyCode = (product: Product) => {
    const snippet = generateProductTypeScriptSnippet(product);
    navigator.clipboard.writeText(snippet);
    setCopiedId(product.id);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-[#FAF9F7] min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="rounded-3xl bg-white text-[#0A0A0A] border border-[#FF7900]/20 p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#FF7900]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-3 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF3E6] border border-[#FF7900]/25 text-[#E06500] text-xs font-mono font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Temporary Admin Console</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A]">
              Upload &amp; Manage Catalog
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 max-w-2xl leading-relaxed">
              Upload hardware photos and specifications to preview them instantly across DIMS GADGETS. Once tested, copy the generated TypeScript code snippet to hardcode them into <code className="font-mono text-xs bg-[#FFF3E6] px-1.5 py-0.5 rounded text-[#E06500]">src/data/products.ts</code> without needing any database.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 relative z-10">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="h-11 px-6 rounded-xl bg-[#0B0B0E] hover:bg-[#FF7900] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shadow-sm"
            >
              <span>Back to Store</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Column */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-black/[0.08] p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-black/[0.06]">
              <h2 className="font-display text-lg font-bold text-[#0A0A0A] flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#FF7900]" />
                <span>Upload New Product</span>
              </h2>
              <span className="text-[11px] font-mono text-neutral-400 font-bold uppercase">
                Instant Preview
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={nameId} className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                    Product Model Name *
                  </label>
                  <input
                    id={nameId}
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. iPhone 16 Pro Max"
                    className="w-full h-11 px-3.5 rounded-xl border border-black/12 text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#FF7900]/20 focus:border-[#FF7900]"
                  />
                </div>

                <div>
                  <label htmlFor={brandId} className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                    Manufacturer / Brand *
                  </label>
                  <input
                    id={brandId}
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. Apple, Samsung, Anker"
                    className="w-full h-11 px-3.5 rounded-xl border border-black/12 text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#FF7900]/20 focus:border-[#FF7900]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor={categoryId} className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                    Category Tier
                  </label>
                  <select
                    id={categoryId}
                    value={category}
                    onChange={(e) => setCategory(e.target.value as CategoryId)}
                    className="w-full h-11 px-3.5 rounded-xl border border-black/12 text-xs font-bold text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7900]/20 focus:border-[#FF7900]"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor={priceId} className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                    Price (₦ NGN) *
                  </label>
                  <input
                    id={priceId}
                    type="number"
                    required
                    min={100}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full h-11 px-3.5 rounded-xl border border-black/12 text-sm font-mono font-bold tabular-nums text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#FF7900]/20 focus:border-[#FF7900]"
                  />
                </div>

                <div>
                  <label htmlFor={discountPriceId} className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                    Discount Price (₦)
                  </label>
                  <input
                    id={discountPriceId}
                    type="number"
                    min={0}
                    value={discountPrice}
                    onChange={(e) =>
                      setDiscountPrice(e.target.value === '' ? '' : Number(e.target.value))
                    }
                    placeholder="Optional sale"
                    className="w-full h-11 px-3.5 rounded-xl border border-black/12 text-sm font-mono font-bold tabular-nums text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#FF7900]/20 focus:border-[#FF7900]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={availabilityId} className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                    Availability Status
                  </label>
                  <select
                    id={availabilityId}
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value as AvailabilityStatus)}
                    className="w-full h-11 px-3.5 rounded-xl border border-black/12 text-xs font-bold text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7900]/20 focus:border-[#FF7900]"
                  >
                    <option value="In Stock">In Stock</option>
                    <option value="Limited Stock">Limited Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>

                <div>
                  <label htmlFor={colorsId} className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                    Available Colors (comma separated)
                  </label>
                  <input
                    id={colorsId}
                    type="text"
                    value={colors}
                    onChange={(e) => setColors(e.target.value)}
                    placeholder="Natural Titanium, Black, White"
                    className="w-full h-11 px-3.5 rounded-xl border border-black/12 text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#FF7900]/20 focus:border-[#FF7900]"
                  />
                </div>
              </div>

              {/* Image Upload / URL */}
              <div className="space-y-2">
                <label htmlFor={imageUrlId} className="block text-xs font-bold uppercase tracking-wider text-neutral-600">
                  Product Image (File Upload or Path)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id={imageUrlId}
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="/src/assets/images/... or https://..."
                    className="flex-1 h-11 px-3.5 rounded-xl border border-black/12 text-xs sm:text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#FF7900]/20 focus:border-[#FF7900]"
                  />
                  <label className="h-11 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-[#0A0A0A] text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-colors shrink-0">
                    <Upload className="w-4 h-4 text-[#FF7900]" />
                    <span>Upload Pic</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
                {imageUrl && (
                  <div className="mt-2 w-28 h-20 rounded-xl overflow-hidden border border-black/10 bg-neutral-100 p-1 flex items-center justify-center">
                    <SafeImage src={imageUrl} alt="Preview" className="w-full h-full object-contain" />
                  </div>
                )}
              </div>

              <div>
                <label htmlFor={descriptionId} className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                  Detailed Description
                </label>
                <textarea
                  id={descriptionId}
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Key selling points, specifications, and features..."
                  className="w-full p-3.5 rounded-xl border border-black/12 text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#FF7900]/20 focus:border-[#FF7900]"
                />
              </div>

              {/* Specifications Builder */}
              <div className="space-y-3 pt-2 border-t border-black/[0.08]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                    Technical Specifications
                  </span>
                  <button
                    type="button"
                    onClick={handleAddSpec}
                    className="text-xs font-bold text-[#FF7900] hover:underline"
                  >
                    + Add Spec Row
                  </button>
                </div>
                {specs.map((spec, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Label (e.g. Display)"
                      value={spec.label}
                      onChange={(e) => handleUpdateSpec(idx, 'label', e.target.value)}
                      className="w-1/3 h-10 px-3 rounded-xl border border-black/12 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Value (e.g. 6.3 OLED 120Hz)"
                      value={spec.value}
                      onChange={(e) => handleUpdateSpec(idx, 'value', e.target.value)}
                      className="flex-1 h-10 px-3 rounded-xl border border-black/12 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveSpec(idx)}
                      className="text-neutral-400 hover:text-red-600 p-2"
                      aria-label="Remove spec"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Flags */}
              <div className="pt-3 border-t border-black/[0.08] flex flex-wrap items-center gap-6">
                <label className="flex items-center gap-2 text-xs font-bold cursor-pointer text-neutral-800">
                  <input
                    id={featuredId}
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="rounded accent-[#FF7900] w-4 h-4"
                  />
                  <span>Featured Flagship</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-bold cursor-pointer text-neutral-800">
                  <input
                    id={newArrivalId}
                    type="checkbox"
                    checked={isNewArrival}
                    onChange={(e) => setIsNewArrival(e.target.checked)}
                    className="rounded accent-[#FF7900] w-4 h-4"
                  />
                  <span>New Arrival</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-bold cursor-pointer text-neutral-800">
                  <input
                    id={bestSellerId}
                    type="checkbox"
                    checked={isBestSeller}
                    onChange={(e) => setIsBestSeller(e.target.checked)}
                    className="rounded accent-[#FF7900] w-4 h-4"
                  />
                  <span>Best Seller</span>
                </label>
              </div>

              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF5500] hover:from-[#FFA040] hover:to-[#FF6600] text-white text-sm font-bold tracking-wide inline-flex items-center justify-center gap-2 transition-all shadow-[0_4px_16px_rgba(255,121,0,0.35)]"
              >
                <Plus className="w-4 h-4" />
                <span>Save Product to Local Catalog</span>
              </motion.button>
            </form>
          </div>

          {/* Product Management & Code Export Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-3xl border border-black/[0.08] p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-black/[0.06]">
                <h2 className="font-display text-lg font-bold text-[#0A0A0A] flex items-center gap-2">
                  <Package className="w-5 h-5 text-[#FF7900]" />
                  <span>Current Catalog ({products.length} Products)</span>
                </h2>
                <span className="text-[11px] font-mono font-bold text-[#E06500] bg-[#FF7900]/10 px-2.5 py-1 rounded-full">
                  Live in Store
                </span>
              </div>

              <div className="space-y-3.5 max-h-[640px] overflow-y-auto pr-1">
                {products.map((product) => {
                  const isCopied = copiedId === product.id;
                  return (
                    <div
                      key={product.id}
                      className="p-4 rounded-2xl border border-black/[0.08] bg-neutral-50/70 hover:bg-white hover:border-[#FF7900]/40 transition-all flex items-center gap-4 shadow-2xs"
                    >
                      <div className="w-16 h-16 rounded-xl bg-white border border-black/[0.06] p-1 overflow-hidden shrink-0 flex items-center justify-center">
                        <SafeImage src={product.images[0]} alt={product.name} className="w-full h-full object-contain" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#E06500]">
                          <span>{product.brand}</span>
                          <span className="text-neutral-300">·</span>
                          <span>{product.category}</span>
                        </div>
                        <h3 className="font-display text-sm font-bold text-[#0A0A0A] truncate">
                          {product.name}
                        </h3>
                        <p className="font-mono text-xs font-bold text-neutral-900 tabular-nums">
                          {formatNaira(getEffectivePrice(product))}
                          {product.discountPrice && (
                            <span className="ml-2 text-[11px] text-neutral-400 line-through">
                              {formatNaira(product.price)}
                            </span>
                          )}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopyCode(product)}
                          title="Copy TypeScript Code for permanent hardcoding"
                          aria-label={`Copy TypeScript Code for ${product.name}`}
                          className={`h-9 px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-all shadow-2xs ${
                            isCopied
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'bg-white border-black/12 text-neutral-800 hover:border-[#FF7900] hover:text-[#FF7900]'
                          }`}
                        >
                          {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{isCopied ? 'Copied' : 'TS Code'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(product.id)}
                          title="Remove product"
                          aria-label={`Remove ${product.name}`}
                          className="h-9 w-9 rounded-xl border border-red-200 hover:bg-red-50 text-red-600 inline-flex items-center justify-center transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
