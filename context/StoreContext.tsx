import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, CartItem, Product, SingleProduct, BundleProduct } from '../types';
import { SINGLE_PRODUCTS, BUNDLE_PRODUCTS } from '../constants';

interface StoreContextType {
  user: User | null;
  login: (phone: string) => void;
  logout: () => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (cartId: string) => void;
  updateCartQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  calculateMaxStock: (product: Product) => number;
  getBundlePrice: (bundle: BundleProduct) => number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Helpers to resolve data
  const getSingleProduct = (id: string) => SINGLE_PRODUCTS.find(p => p.id === id);

  const getBundlePrice = (bundle: BundleProduct): number => {
    return bundle.items.reduce((total, item) => {
      const p = getSingleProduct(item.productId);
      return total + (p ? p.price * item.quantity : 0);
    }, 0);
  };

  const calculateMaxStock = (product: Product): number => {
    if (product.type === 'single') {
      return product.stock;
    }

    let itemsToCheck: { productId: string; quantity: number }[] = [];
    
    if (product.type === 'bundle') {
      itemsToCheck = product.items;
    } else if (product.type === 'package') {
      const parentBundle = BUNDLE_PRODUCTS.find(b => b.id === product.bundleId);
      if (parentBundle) itemsToCheck = parentBundle.items;
    }

    if (itemsToCheck.length === 0) return 0;

    // Calculate how many bundles can be made based on weakest link
    const limits = itemsToCheck.map(item => {
      const single = getSingleProduct(item.productId);
      if (!single) return 0;
      return Math.floor(single.stock / item.quantity);
    });

    return Math.min(...limits);
  };

  const login = (phone: string) => {
    setUser({
      id: 'u1',
      name: 'Nexus Fan',
      avatar: 'https://picsum.photos/seed/user/100/100',
      phone,
    });
  };

  const logout = () => {
    setUser(null);
    setCart([]);
  };

  const addToCart = (product: Product, quantity: number) => {
    const maxStock = calculateMaxStock(product);
    if (quantity > maxStock) {
      alert('Not enough stock available');
      return;
    }

    let price = 0;
    if (product.type === 'single') price = product.price;
    if (product.type === 'package') price = product.price;
    if (product.type === 'bundle') price = getBundlePrice(product);

    const newItem: CartItem = {
      cartId: `${product.id}-${Date.now()}`,
      productId: product.id,
      productType: product.type,
      name: product.name,
      image: product.image,
      price,
      quantity,
      maxStock
    };

    setCart(prev => [...prev, newItem]);
  };

  const removeFromCart = (cartId: string) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const updateCartQuantity = (cartId: string, quantity: number) => {
    setCart(prev => prev.map(item => {
      if (item.cartId === cartId) {
        return { ...item, quantity: Math.min(quantity, item.maxStock) };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <StoreContext.Provider value={{
      user, login, logout,
      cart, addToCart, removeFromCart, updateCartQuantity, clearCart, cartTotal,
      calculateMaxStock, getBundlePrice
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};