export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Men' | 'Women' | 'Accessories';
  image: string;
  description: string;
  sizes: string[];
  newArrival?: boolean;
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  selectedSize: string;
  quantity: number;
}

export interface User {
  email: string;
  name: string;
}

export type Page = 'home' | 'shop' | 'product' | 'cart' | 'checkout' | 'about' | 'login';

export interface RouterState {
  page: Page;
  productId?: string;
}

export interface FilterState {
  category: 'All' | 'Men' | 'Women' | 'Accessories';
  search: string;
}
