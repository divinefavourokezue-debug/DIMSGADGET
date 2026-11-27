import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addItemToCart,
  buildCartWhatsAppMessage,
  buildSingleProductWhatsAppMessage,
  buildWhatsAppUrl,
  calculateCartTotals,
  filterAndSortProducts,
  formatNaira,
  getDiscountPercentage,
  getEffectivePrice,
  loadCartFromStorage,
  removeCartItem,
  saveCartToStorage,
  updateCartItemQuantity,
  type StorageLike,
} from './commerce';
import { PRODUCTS } from '../data/products';
import type { CartItem } from '../types/store';

test('formatNaira formats integer amounts with thousand commas and Naira symbol', () => {
  assert.equal(formatNaira(0), '₦0');
  assert.equal(formatNaira(42000), '₦42,000');
  assert.equal(formatNaira(1740000), '₦1,740,000');
  assert.equal(formatNaira(3150000), '₦3,150,000');
});

test('getEffectivePrice and getDiscountPercentage handle discounted vs regular products', () => {
  assert.equal(getEffectivePrice({ price: 1850000, discountPrice: 1740000 }), 1740000);
  assert.equal(getEffectivePrice({ price: 720000 }), 720000);
  assert.equal(getDiscountPercentage(100000, 80000), 20);
  assert.equal(getDiscountPercentage(100000, 100000), null);
  assert.equal(getDiscountPercentage(100000, undefined), null);
});

test('filterAndSortProducts filters by category, brand, search, dealsOnly and sorts properly', () => {
  const applePhones = filterAndSortProducts(PRODUCTS, {
    category: 'smartphones',
    brand: 'Apple',
  });
  assert.equal(applePhones.length, 1);
  assert.equal(applePhones[0].id, 'iphone-16-pro-256');

  const searchResults = filterAndSortProducts(PRODUCTS, {
    search: 'anker',
  });
  assert.ok(searchResults.length >= 2);
  assert.ok(searchResults.every((p) => p.brand === 'Anker'));

  const dealsSortedAsc = filterAndSortProducts(PRODUCTS, {
    dealsOnly: true,
    sort: 'price-asc',
  });
  assert.ok(dealsSortedAsc.length > 0);
  for (let i = 1; i < dealsSortedAsc.length; i++) {
    assert.ok(getEffectivePrice(dealsSortedAsc[i]) >= getEffectivePrice(dealsSortedAsc[i - 1]));
  }
});

test('cart mutations and calculateCartTotals track quantities, subtotals, and savings', () => {
  const itemA: CartItem = {
    productId: 'iphone-16-pro-256',
    name: 'iPhone 16 Pro 256GB',
    brand: 'Apple',
    price: 1850000,
    discountPrice: 1740000,
    image: '/img/a.jpg',
    selectedColor: 'Desert Titanium',
    quantity: 1,
  };
  const itemB: CartItem = {
    productId: 'oraimo-powerbox-20k',
    name: 'Oraimo PowerBox 20000mAh PD',
    brand: 'Oraimo',
    price: 42000,
    image: '/img/b.jpg',
    selectedColor: 'Matte Black',
    quantity: 2,
  };

  let cart = addItemToCart([], itemA);
  cart = addItemToCart(cart, itemA); // increments same product+color to qty 2
  cart = addItemToCart(cart, itemB);

  const totals = calculateCartTotals(cart);
  assert.equal(totals.itemCount, 4);
  assert.equal(totals.subtotal, 1740000 * 2 + 42000 * 2);
  assert.equal(totals.savings, (1850000 - 1740000) * 2);
  assert.equal(totals.total, totals.subtotal);

  cart = updateCartItemQuantity(cart, 'oraimo-powerbox-20k', 'Matte Black', 0);
  assert.equal(cart.length, 1);

  cart = removeCartItem(cart, 'iphone-16-pro-256', 'Desert Titanium');
  assert.equal(cart.length, 0);
});

test('WhatsApp message and URL builders include customer name, items, quantities, and Naira totals', () => {
  const singleMsg = buildSingleProductWhatsAppMessage({
    customerName: 'Chinedu',
    productName: 'iPhone 16 Pro 256GB',
    selectedColor: 'Desert Titanium',
    quantity: 2,
    unitPrice: 1740000,
  });

  assert.match(singleMsg, /Customer Name: Chinedu/);
  assert.match(singleMsg, /Product: iPhone 16 Pro 256GB/);
  assert.match(singleMsg, /Quantity: 2/);
  assert.match(singleMsg, /Unit Price: ₦1,740,000/);
  assert.match(singleMsg, /Total Amount: ₦3,480,000/);

  const cartMsg = buildCartWhatsAppMessage({
    customerName: 'Tolu',
    items: [
      {
        productId: 'jbl-charge-5-pro',
        name: 'JBL Charge 5 Portable Pro',
        brand: 'JBL',
        price: 275000,
        discountPrice: 245000,
        image: '/img/jbl.jpg',
        selectedColor: 'Matte Black',
        quantity: 2,
      },
    ],
  });
  assert.match(cartMsg, /Customer Name: Tolu/);
  assert.match(cartMsg, /JBL Charge 5 Portable Pro \(Matte Black\) x2/);
  assert.match(cartMsg, /Total Order Amount: ₦490,000/);

  const url = buildWhatsAppUrl('+234 810 032 3407', singleMsg);
  assert.ok(url.startsWith('https://wa.me/2348100323407?text='));
});

test('loadCartFromStorage and saveCartToStorage persist and recover safely', () => {
  const mem = new Map<string, string>();
  const mockStorage: StorageLike = {
    getItem: (k) => mem.get(k) ?? null,
    setItem: (k, v) => {
      mem.set(k, v);
    },
  };

  const sample: CartItem[] = [
    {
      productId: 'p1',
      name: 'Sample Gadget',
      brand: 'Apple',
      price: 50000,
      image: '/img.jpg',
      selectedColor: 'Black',
      quantity: 3,
    },
  ];

  saveCartToStorage(mockStorage, sample);
  const loaded = loadCartFromStorage(mockStorage);
  assert.deepEqual(loaded, sample);

  mockStorage.setItem('dims_gadget_cart_v1', '{invalid-json');
  assert.deepEqual(loadCartFromStorage(mockStorage), []);
});
