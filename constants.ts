import { SingleProduct, BundleProduct, PackageProduct, Address, Order } from './types';

// Mock Single Products
export const SINGLE_PRODUCTS: SingleProduct[] = [
  {
    id: 'p1',
    type: 'single',
    name: 'Nexus Phone X',
    price: 999,
    image: 'https://picsum.photos/seed/phone/400/400',
    category: 'Electronics',
    description: 'The latest flagship phone with AI capabilities.',
    stock: 50,
    status: 'active',
  },
  {
    id: 'p2',
    type: 'single',
    name: 'Wireless Earbuds Pro',
    price: 199,
    image: 'https://picsum.photos/seed/earbuds/400/400',
    category: 'Audio',
    description: 'Noise cancelling earbuds with 24h battery life.',
    stock: 20,
    status: 'active',
  },
  {
    id: 'p3',
    type: 'single',
    name: 'Fast Charger 65W',
    price: 49,
    image: 'https://picsum.photos/seed/charger/400/400',
    category: 'Accessories',
    description: 'GaN technology for fast charging.',
    stock: 100,
    status: 'active',
  },
  {
    id: 'p4',
    type: 'single',
    name: 'Protective Case',
    price: 29,
    image: 'https://picsum.photos/seed/case/400/400',
    category: 'Accessories',
    description: 'Military grade drop protection.',
    stock: 0, // Out of stock example
    status: 'active',
  }
];

// Mock Bundles (Virtual groupings)
export const BUNDLE_PRODUCTS: BundleProduct[] = [
  {
    id: 'b1',
    type: 'bundle',
    name: 'Music Lover Set',
    image: 'https://picsum.photos/seed/musicset/400/400',
    description: 'Get the phone and the earbuds together.',
    status: 'active',
    items: [
      { productId: 'p1', quantity: 1 },
      { productId: 'p2', quantity: 1 }
    ]
  },
  {
    id: 'b2',
    type: 'bundle',
    name: 'Power Pack',
    image: 'https://picsum.photos/seed/power/400/400',
    description: 'Charger and Case combo.',
    status: 'active',
    items: [
      { productId: 'p3', quantity: 1 },
      { productId: 'p4', quantity: 1 }
    ]
  }
];

// Mock Packages (Marketing entities with fixed prices)
export const PACKAGE_PRODUCTS: PackageProduct[] = [
  {
    id: 'pkg1',
    type: 'package',
    name: 'Holiday Special Deal',
    bundleId: 'b1', // Links to Music Lover Set
    image: 'https://picsum.photos/seed/holiday/400/400',
    price: 1099, // Original is 999 + 199 = 1198. Discounted here.
    description: 'Limited time holiday offer for the Music Lover Set.',
    status: 'active',
  }
];

export const MOCK_ADDRESSES: Address[] = [
  { id: 'a1', name: 'John Doe', phone: '13800138000', details: '123 Tech Street, Silicon Valley, CA', isDefault: true },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ord-2023102701',
    date: '2023-10-27',
    status: 'completed',
    total: 199,
    items: [
      {
        cartId: 'c1',
        productId: 'p2',
        productType: 'single',
        name: 'Wireless Earbuds Pro',
        price: 199,
        image: 'https://picsum.photos/seed/earbuds/400/400',
        quantity: 1,
        maxStock: 20
      }
    ]
  }
];
