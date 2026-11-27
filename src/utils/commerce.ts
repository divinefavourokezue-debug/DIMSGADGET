import { CartItem, CategoryId, Product, SortOption } from '../types/store';

export const CART_STORAGE_KEY = 'dims_gadget_cart_v1';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface FilterOptions {
  search?: string;
  category?: CategoryId | 'all';
  brand?: string | 'all';
  dealsOnly?: boolean;
  sort?: SortOption;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  savings: number;
  total: number;
}

export interface SingleOrderWhatsAppParams {
  customerName?: string;
  productName: string;
  selectedColor?: string;
  quantity: number;
  unitPrice: number;
}

export interface CartOrderWhatsAppParams {
  customerName?: string;
  items: CartItem[];
}

export function formatNaira(amount: number): string {
  const rounded = Math.max(0, Math.round(amount));
  const formatted = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `₦${formatted}`;
}

export function getEffectivePrice(product: Pick<Product, 'price' | 'discountPrice'>): number {
  if (
    typeof product.discountPrice === 'number' &&
    product.discountPrice > 0 &&
    product.discountPrice < product.price
  ) {
    return product.discountPrice;
  }
  return product.price;
}

export function getDiscountPercentage(price: number, discountPrice?: number): number | null {
  if (typeof discountPrice !== 'number' || discountPrice <= 0 || discountPrice >= price || price <= 0) {
    return null;
  }
  return Math.round(((price - discountPrice) / price) * 100);
}

export function getUniqueBrands(products: Product[]): string[] {
  return Array.from(new Set(products.map((p) => p.brand))).sort((a, b) => a.localeCompare(b));
}

export function filterAndSortProducts(products: Product[], options: FilterOptions): Product[] {
  const searchTerm = (options.search ?? '').trim().toLowerCase();
  const category = options.category ?? 'all';
  const brand = options.brand ?? 'all';
  const dealsOnly = Boolean(options.dealsOnly);
  const sort = options.sort ?? 'featured';

  const filtered = products.filter((product) => {
    if (category !== 'all' && product.category !== category) {
      return false;
    }
    if (brand !== 'all' && product.brand !== brand) {
      return false;
    }
    if (dealsOnly && getDiscountPercentage(product.price, product.discountPrice) === null) {
      return false;
    }
    if (searchTerm.length > 0) {
      const haystack = `${product.name} ${product.brand} ${product.category} ${product.description}`.toLowerCase();
      if (!haystack.includes(searchTerm)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  switch (sort) {
    case 'price-asc':
      sorted.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
      break;
    case 'price-desc':
      sorted.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
      break;
    case 'newest':
      sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
      break;
    case 'best-selling':
      sorted.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }

  return sorted;
}

export function calculateCartTotals(items: CartItem[]): CartTotals {
  let itemCount = 0;
  let subtotal = 0;
  let savings = 0;

  for (const item of items) {
    const qty = Math.max(0, Math.floor(item.quantity));
    const effective = getEffectivePrice(item);
    itemCount += qty;
    subtotal += effective * qty;
    if (item.price > effective) {
      savings += (item.price - effective) * qty;
    }
  }

  return {
    itemCount,
    subtotal,
    savings,
    total: subtotal,
  };
}

export function addItemToCart(items: CartItem[], newItem: CartItem): CartItem[] {
  const safeQty = Math.max(1, Math.floor(newItem.quantity));
  const existingIndex = items.findIndex(
    (item) => item.productId === newItem.productId && item.selectedColor === newItem.selectedColor
  );

  if (existingIndex === -1) {
    return [...items, { ...newItem, quantity: safeQty }];
  }

  return items.map((item, idx) =>
    idx === existingIndex ? { ...item, quantity: item.quantity + safeQty } : item
  );
}

export function updateCartItemQuantity(
  items: CartItem[],
  productId: string,
  selectedColor: string,
  quantity: number
): CartItem[] {
  if (quantity <= 0) {
    return items.filter(
      (item) => !(item.productId === productId && item.selectedColor === selectedColor)
    );
  }
  return items.map((item) =>
    item.productId === productId && item.selectedColor === selectedColor
      ? { ...item, quantity: Math.floor(quantity) }
      : item
  );
}

export function removeCartItem(
  items: CartItem[],
  productId: string,
  selectedColor: string
): CartItem[] {
  return items.filter(
    (item) => !(item.productId === productId && item.selectedColor === selectedColor)
  );
}

export function buildSingleProductWhatsAppMessage(params: SingleOrderWhatsAppParams): string {
  const qty = Math.max(1, Math.floor(params.quantity));
  const total = params.unitPrice * qty;
  const lines: string[] = [
    "Hello DIMS GADGETS, I would like to place an order:",
    '',
  ];

  if (params.customerName && params.customerName.trim().length > 0) {
    lines.push(`Customer Name: ${params.customerName.trim()}`);
  }

  lines.push(`Product: ${params.productName}`);
  if (params.selectedColor && params.selectedColor.trim().length > 0) {
    lines.push(`Color: ${params.selectedColor}`);
  }
  lines.push(`Quantity: ${qty}`);
  lines.push(`Unit Price: ${formatNaira(params.unitPrice)}`);
  lines.push(`Total Amount: ${formatNaira(total)}`);
  lines.push('');
  lines.push('Please confirm availability and delivery details within Nigeria.');

  return lines.join('\n');
}

export function buildCartWhatsAppMessage(params: CartOrderWhatsAppParams): string {
  const totals = calculateCartTotals(params.items);
  const lines: string[] = [
    "Hello DIMS GADGETS, I would like to order the following items:",
    '',
  ];

  if (params.customerName && params.customerName.trim().length > 0) {
    lines.push(`Customer Name: ${params.customerName.trim()}`);
    lines.push('');
  }

  params.items.forEach((item, index) => {
    const unitPrice = getEffectivePrice(item);
    const lineTotal = unitPrice * item.quantity;
    lines.push(
      `${index + 1}. ${item.name} (${item.selectedColor}) x${item.quantity} — ${formatNaira(unitPrice)} each (Subtotal: ${formatNaira(lineTotal)})`
    );
  });

  lines.push('');
  lines.push(`Total Items: ${totals.itemCount}`);
  lines.push(`Total Order Amount: ${formatNaira(totals.total)}`);
  lines.push('');
  lines.push('Please confirm availability and delivery details within Nigeria.');

  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const sanitizedPhone = phoneNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;
}

export function loadCartFromStorage(
  storage: StorageLike | null,
  key: string = CART_STORAGE_KEY
): CartItem[] {
  if (!storage) {
    return [];
  }
  try {
    const raw = storage.getItem(key);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (entry): entry is CartItem =>
        typeof entry === 'object' &&
        entry !== null &&
        typeof (entry as CartItem).productId === 'string' &&
        typeof (entry as CartItem).name === 'string' &&
        typeof (entry as CartItem).price === 'number' &&
        typeof (entry as CartItem).quantity === 'number' &&
        (entry as CartItem).quantity > 0
    );
  } catch {
    return [];
  }
}

export function saveCartToStorage(
  storage: StorageLike | null,
  items: CartItem[],
  key: string = CART_STORAGE_KEY
): void {
  if (!storage) {
    return;
  }
  try {
    storage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
