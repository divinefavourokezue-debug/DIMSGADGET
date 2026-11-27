export type CategoryId =
  | 'smartphones'
  | 'laptops'
  | 'audio'
  | 'speakers'
  | 'power-banks'
  | 'chargers-cables'
  | 'smartwatches'
  | 'accessories';

export type AvailabilityStatus = 'In Stock' | 'Limited Stock' | 'Out of Stock';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  subtitle: string;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategoryId;
  price: number;
  discountPrice?: number;
  description: string;
  specs: ProductSpec[];
  images: string[];
  colors: string[];
  availability: AvailabilityStatus;
  featured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
}

export interface CartItem {
  productId: string;
  name: string;
  brand: string;
  price: number;
  discountPrice?: number;
  image: string;
  selectedColor: string;
  quantity: number;
}

export type SortOption =
  | 'featured'
  | 'newest'
  | 'best-selling'
  | 'price-asc'
  | 'price-desc';

export type AppView =
  | { page: 'home' }
  | { page: 'shop'; category?: CategoryId | 'all'; dealsOnly?: boolean; search?: string }
  | { page: 'product'; productId: string }
  | { page: 'admin' };
