import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AdminUploadPage } from './components/AdminUploadPage';
import { CartDrawer } from './components/CartDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { ProductDetailView } from './components/ProductDetailView';
import { SearchModal } from './components/SearchModal';
import { ShopPage } from './components/ShopPage';
import { AppView, CartItem, Product } from './types/store';
import {
  addItemToCart,
  calculateCartTotals,
  loadCartFromStorage,
  removeCartItem,
  saveCartToStorage,
  updateCartItemQuantity,
} from './utils/commerce';

export default function App() {
  const [view, setView] = useState<AppView>({ page: 'home' });
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadCartFromStorage(typeof window !== 'undefined' ? window.localStorage : null)
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    saveCartToStorage(
      typeof window !== 'undefined' ? window.localStorage : null,
      cartItems
    );
  }, [cartItems]);

  const handleNavigate = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpContact = () => {
    if (view.page !== 'home') {
      setView({ page: 'home' });
      window.setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToCart = (
    product: Product,
    selectedColor?: string,
    quantity: number = 1
  ) => {
    const color = selectedColor ?? product.colors[0] ?? 'Standard';
    setCartItems((prev) =>
      addItemToCart(prev, {
        productId: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        discountPrice: product.discountPrice,
        image: product.images[0],
        selectedColor: color,
        quantity,
      })
    );
  };

  const handleUpdateQuantity = (
    productId: string,
    selectedColor: string,
    quantity: number
  ) => {
    setCartItems((prev) =>
      updateCartItemQuantity(prev, productId, selectedColor, quantity)
    );
  };

  const handleRemoveItem = (productId: string, selectedColor: string) => {
    setCartItems((prev) => removeCartItem(prev, productId, selectedColor));
  };

  const cartTotals = calculateCartTotals(cartItems);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0A0A0A]">
        <Navbar
          currentView={view}
          cartCount={cartTotals.itemCount}
          onNavigate={handleNavigate}
          onJumpContact={handleJumpContact}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenCart={() => setCartOpen(true)}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {view.page === 'home' && (
              <motion.div
                key="view-home"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <HomePage
                  onNavigate={handleNavigate}
                  onAddToCart={(product) => handleAddToCart(product)}
                />
              </motion.div>
            )}

            {view.page === 'shop' && (
              <motion.div
                key="view-shop"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <ShopPage
                  initialCategory={view.category}
                  initialDealsOnly={view.dealsOnly}
                  initialSearch={view.search}
                  onNavigate={handleNavigate}
                  onAddToCart={(product) => handleAddToCart(product)}
                />
              </motion.div>
            )}

            {view.page === 'product' && (
              <motion.div
                key={`view-product-${view.productId}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductDetailView
                  productId={view.productId}
                  onNavigate={handleNavigate}
                  onAddToCart={handleAddToCart}
                />
              </motion.div>
            )}

            {view.page === 'admin' && (
              <motion.div
                key="view-admin"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <AdminUploadPage onNavigate={handleNavigate} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} onJumpContact={handleJumpContact} />

        <FloatingWhatsApp />

        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={handleNavigate}
        />

        <CartDrawer
          isOpen={cartOpen}
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onContinueShopping={() => {
            setCartOpen(false);
            if (view.page !== 'shop') {
              handleNavigate({ page: 'shop', category: 'all' });
            }
          }}
        />
      </div>
    </MotionConfig>
  );
}
