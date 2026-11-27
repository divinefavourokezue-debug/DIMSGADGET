import { Product } from '../types/store';
import { PRODUCTS as DEFAULT_PRODUCTS } from '../data/products';

const CUSTOM_PRODUCTS_STORAGE_KEY = 'dims_custom_products_v1';

export function getStoredProducts(): Product[] {
  if (typeof window === 'undefined') return DEFAULT_PRODUCTS;
  try {
    const raw = window.localStorage.getItem(CUSTOM_PRODUCTS_STORAGE_KEY);
    if (!raw) return DEFAULT_PRODUCTS;
    const custom: Product[] = JSON.parse(raw);
    const map = new Map<string, Product>();
    DEFAULT_PRODUCTS.forEach((p) => map.set(p.id, p));
    custom.forEach((p) => map.set(p.id, p));
    return Array.from(map.values());
  } catch {
    return DEFAULT_PRODUCTS;
  }
}

export function saveStoredProduct(product: Product): Product[] {
  if (typeof window === 'undefined') return DEFAULT_PRODUCTS;
  const currentCustom = getCustomStoredProducts();
  const index = currentCustom.findIndex((p) => p.id === product.id);
  let updated: Product[];
  if (index >= 0) {
    updated = [...currentCustom];
    updated[index] = product;
  } else {
    updated = [product, ...currentCustom];
  }
  try {
    window.localStorage.setItem(CUSTOM_PRODUCTS_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save product to localStorage', e);
  }
  return getStoredProducts();
}

export function deleteStoredProduct(productId: string): Product[] {
  if (typeof window === 'undefined') return DEFAULT_PRODUCTS;
  const currentCustom = getCustomStoredProducts();
  const updated = currentCustom.filter((p) => p.id !== productId);
  try {
    window.localStorage.setItem(CUSTOM_PRODUCTS_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to delete product from localStorage', e);
  }
  return getStoredProducts();
}

function getCustomStoredProducts(): Product[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_PRODUCTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function generateProductTypeScriptSnippet(product: Product): string {
  return `  {
    id: '${product.id}',
    name: '${product.name.replace(/'/g, "\\'")}',
    brand: '${product.brand.replace(/'/g, "\\'")}',
    category: '${product.category}',
    price: ${product.price},
    ${product.discountPrice ? `discountPrice: ${product.discountPrice},` : ''}
    description: '${product.description.replace(/'/g, "\\'")}',
    specs: [
${product.specs.map((s) => `      { label: '${s.label}', value: '${s.value}' },`).join('\n')}
    ],
    images: [
${product.images.map((img) => `      '${img}',`).join('\n')}
    ],
    colors: [${product.colors.map((c) => `'${c}'`).join(', ')}],
    availability: '${product.availability}',
    featured: ${product.featured},
    isNewArrival: ${product.isNewArrival},
    isBestSeller: ${product.isBestSeller},
  },`;
}
