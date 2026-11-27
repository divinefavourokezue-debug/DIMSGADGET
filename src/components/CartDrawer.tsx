import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X, ShieldCheck } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { CartItem } from '../types/store';
import {
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  calculateCartTotals,
  formatNaira,
  getEffectivePrice,
} from '../utils/commerce';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, selectedColor: string, quantity: number) => void;
  onRemoveItem: (productId: string, selectedColor: string) => void;
  onContinueShopping: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onContinueShopping,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const totals = calculateCartTotals(items);
  const whatsappMsg = buildCartWhatsAppMessage({ customerName, items });
  const whatsappUrl = buildWhatsAppUrl(STORE_CONFIG.whatsappNumber, whatsappMsg);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          {/* Backdrop with Frosted Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-black/[0.08]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-black/[0.08] flex items-center justify-between bg-neutral-50/50">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#FF7900]/10 flex items-center justify-center text-[#FF7900]">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-extrabold text-[#0A0A0A]">
                    Your Shopping Bag
                  </h2>
                  <p className="text-[11px] font-mono text-neutral-500 tabular-nums">
                    {totals.itemCount} {totals.itemCount === 1 ? 'gadget' : 'gadgets'} selected
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping cart"
                className="w-9 h-9 rounded-xl inline-flex items-center justify-center text-neutral-500 hover:text-[#0A0A0A] hover:bg-neutral-200/60 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-400 mb-4">
                  <ShoppingBag className="w-7 h-7" />
                </div>
                <h3 className="font-display text-base font-bold text-[#0A0A0A]">
                  Your cart is currently empty
                </h3>
                <p className="mt-1.5 text-xs text-neutral-500 max-w-xs leading-relaxed">
                  Browse our smartphones, laptops, audio gear, and GaN fast chargers to start building your order.
                </p>
                <button
                  type="button"
                  onClick={onContinueShopping}
                  className="mt-6 h-11 px-6 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF5500] hover:from-[#FFA040] hover:to-[#FF6600] text-white text-xs font-bold transition-all shadow-md"
                >
                  Explore Catalog Now
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-black/[0.06]">
                  <AnimatePresence initial={false}>
                    {items.map((item) => {
                      const unitPrice = getEffectivePrice(item);
                      return (
                        <motion.div
                          key={`${item.productId}-${item.selectedColor}`}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 24 }}
                          transition={{ duration: 0.2 }}
                          className="py-4 first:pt-1 flex gap-4"
                        >
                          <div className="w-20 h-20 rounded-xl bg-neutral-100 overflow-hidden shrink-0 border border-black/[0.06] p-1 flex items-center justify-center">
                            <SafeImage src={item.image} alt={item.name} className="w-full h-full object-contain" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-[11px] text-[#E06500] font-bold uppercase tracking-wider">
                                  {item.brand}
                                </p>
                                <h3 className="font-display text-sm font-bold text-[#0A0A0A] truncate">
                                  {item.name}
                                </h3>
                                <p className="text-xs text-neutral-500">
                                  Color: <span className="font-medium text-neutral-800">{item.selectedColor}</span>
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.productId, item.selectedColor)}
                                aria-label={`Remove ${item.name}`}
                                className="p-1 text-neutral-400 hover:text-red-600 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center border border-black/12 rounded-lg bg-neutral-50">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateQuantity(
                                      item.productId,
                                      item.selectedColor,
                                      item.quantity - 1
                                    )
                                  }
                                  aria-label={`Decrease quantity of ${item.name}`}
                                  className="w-7 h-7 inline-flex items-center justify-center text-[#0A0A0A] hover:bg-neutral-200/60 rounded-l-md transition-colors"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="w-8 text-center font-mono text-xs font-bold tabular-nums text-[#0A0A0A]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateQuantity(
                                      item.productId,
                                      item.selectedColor,
                                      item.quantity + 1
                                    )
                                  }
                                  aria-label={`Increase quantity of ${item.name}`}
                                  className="w-7 h-7 inline-flex items-center justify-center text-[#0A0A0A] hover:bg-neutral-200/60 rounded-r-md transition-colors"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              <span className="font-mono text-sm font-bold text-[#0A0A0A] tabular-nums">
                                {formatNaira(unitPrice * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                {/* Footer Totals & WhatsApp Order */}
                <div className="border-t border-black/[0.08] bg-neutral-50/80 p-6 space-y-4">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center justify-between text-neutral-600">
                      <span>Subtotal</span>
                      <span className="font-mono font-bold tabular-nums text-neutral-800" data-testid="cart-subtotal">
                        {formatNaira(totals.subtotal)}
                      </span>
                    </div>
                    {totals.savings > 0 && (
                      <div className="flex items-center justify-between text-[#E06500] font-bold">
                        <span>Promotional Savings</span>
                        <span className="font-mono tabular-nums">-{formatNaira(totals.savings)}</span>
                      </div>
                    )}
                    <div className="pt-2 border-t border-black/[0.08] flex items-center justify-between text-[#0A0A0A] font-extrabold text-base">
                      <span>Order Total</span>
                      <span className="font-mono text-lg tabular-nums text-[#FF7900]" data-testid="cart-total">
                        {formatNaira(totals.total)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cart-customer-name"
                      className="block text-xs font-semibold text-neutral-600 mb-1"
                    >
                      Your Name (for order invoice)
                    </label>
                    <input
                      id="cart-customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g., Tunde Adebayo"
                      className="w-full h-10 px-3.5 rounded-xl bg-white border border-black/12 text-sm text-[#0A0A0A] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#FF7900]/20 focus:border-[#FF7900]"
                    />
                  </div>

                  <div className="space-y-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="cart-whatsapp-checkout"
                      className="w-full h-12 px-5 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF5500] hover:from-[#FFA040] hover:to-[#FF6600] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2.5 transition-all shadow-[0_4px_16px_rgba(255,121,0,0.35)]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Order on WhatsApp · {formatNaira(totals.total)}</span>
                    </a>
                    <button
                      type="button"
                      onClick={onContinueShopping}
                      className="w-full h-10 px-4 rounded-xl border border-black/10 bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs font-bold transition-colors"
                    >
                      Continue Shopping
                    </button>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-400 pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FF7900]" />
                    <span>Lagos same-day dispatch · Tracked nationwide waybill</span>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
