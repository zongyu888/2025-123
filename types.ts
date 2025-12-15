export type ProductType = 'single' | 'bundle' | 'package';

export interface SingleProduct {
  id: string;
  type: 'single';
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  stock: number;
  status: 'active' | 'inactive';
}

export interface BundleItem {
  productId: string;
  quantity: number;
}

export interface BundleProduct {
  id: string;
  type: 'bundle';
  name: string;
  image: string; // User defined or first item image
  items: BundleItem[];
  description: string;
  status: 'active' | 'inactive';
  // Price is calculated dynamically based on items
}

export interface PackageProduct {
  id: string;
  type: 'package';
  name: string;
  image: string;
  bundleId: string; // Links to a bundle structure
  price: number; // Fixed package price (usually discounted)
  description: string;
  status: 'active' | 'inactive';
}

// Union type for display
export type Product = SingleProduct | BundleProduct | PackageProduct;

export interface CartItem {
  cartId: string;
  productId: string;
  productType: ProductType;
  name: string;
  price: number;
  image: string;
  quantity: number;
  maxStock: number;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  phone: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  details: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  status: 'pending' | 'shipping' | 'completed';
  total: number;
  items: CartItem[];
}
