import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { SINGLE_PRODUCTS, BUNDLE_PRODUCTS, PACKAGE_PRODUCTS } from '../constants';
import { Product, SingleProduct } from '../types';
import { ShoppingCart, Check, AlertCircle } from 'lucide-react';

export const ProductDetail = () => {
  const { type, id } = useParams<{ type: string; id: string }>();
  const navigate = useNavigate();
  const { addToCart, calculateMaxStock, getBundlePrice } = useStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [includedItems, setIncludedItems] = useState<{product: SingleProduct, qty: number}[]>([]);

  useEffect(() => {
    let found: Product | undefined;
    if (type === 'single') found = SINGLE_PRODUCTS.find(p => p.id === id);
    else if (type === 'bundle') found = BUNDLE_PRODUCTS.find(p => p.id === id);
    else if (type === 'package') found = PACKAGE_PRODUCTS.find(p => p.id === id);

    setProduct(found || null);
    setQuantity(1);
  }, [type, id]);

  useEffect(() => {
      if (!product) return;
      
      const items: {product: SingleProduct, qty: number}[] = [];
      
      if (product.type === 'bundle') {
          product.items.forEach(item => {
              const sp = SINGLE_PRODUCTS.find(s => s.id === item.productId);
              if (sp) items.push({ product: sp, qty: item.quantity });
          });
      } else if (product.type === 'package') {
          const bundle = BUNDLE_PRODUCTS.find(b => b.id === product.bundleId);
          if (bundle) {
            bundle.items.forEach(item => {
                const sp = SINGLE_PRODUCTS.find(s => s.id === item.productId);
                if (sp) items.push({ product: sp, qty: item.quantity });
            });
          }
      }
      setIncludedItems(items);
  }, [product]);

  if (!product) return <div className="p-8 text-center">Loading or Product Not Found...</div>;

  const maxStock = calculateMaxStock(product);
  const outOfStock = maxStock === 0;
  
  const currentPrice = product.type === 'single' ? product.price 
                     : product.type === 'package' ? product.price 
                     : getBundlePrice(product);

  const originalPrice = product.type === 'package' 
    ? getBundlePrice(BUNDLE_PRODUCTS.find(b => b.id === product.bundleId)!) 
    : null;

  const handleAddToCart = () => {
      addToCart(product, quantity);
      // Optional: Show feedback
      alert('Added to cart');
  };

  const handleBuyNow = () => {
      addToCart(product, quantity);
      navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
        {/* Image Gallery */}
        <div className="flex flex-col-reverse">
          <div className="w-full aspect-w-1 aspect-h-1 bg-gray-100 rounded-lg overflow-hidden sm:aspect-w-2 sm:aspect-h-3">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-center object-cover"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{product.name}</h1>
          
          <div className="mt-3">
            <h2 className="sr-only">Product information</h2>
            <div className="flex items-baseline space-x-3">
                <p className="text-3xl text-gray-900">${currentPrice.toFixed(2)}</p>
                {originalPrice && (
                    <p className="text-xl text-gray-500 line-through">${originalPrice.toFixed(2)}</p>
                )}
            </div>
            {originalPrice && (
                <p className="mt-1 text-sm text-green-600 font-semibold">
                    You save ${(originalPrice - currentPrice).toFixed(2)}!
                </p>
            )}
          </div>

          <div className="mt-6">
            <h3 className="sr-only">Description</h3>
            <div className="text-base text-gray-700 space-y-6" dangerouslySetInnerHTML={{ __html: product.description }} />
          </div>
          
          {/* Bundle/Package Components List */}
          {(product.type === 'bundle' || product.type === 'package') && (
              <div className="mt-8 border-t border-gray-200 pt-8">
                  <h3 className="text-lg font-medium text-gray-900">This set includes:</h3>
                  <ul className="mt-4 divide-y divide-gray-200 border rounded-md border-gray-200">
                      {includedItems.map((item, idx) => (
                          <li key={idx} className="flex p-4 bg-gray-50">
                             <img src={item.product.image} className="h-12 w-12 rounded object-cover" alt="" />
                             <div className="ml-4 flex-1">
                                 <p className="text-sm font-medium text-gray-900">{item.product.name}</p>
                                 <p className="text-sm text-gray-500">Qty: {item.qty}</p>
                             </div>
                             <div className="text-sm font-medium text-gray-900">
                                 ${item.product.price} ea.
                             </div>
                          </li>
                      ))}
                  </ul>
              </div>
          )}

          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
               <span className={`text-sm font-medium ${outOfStock ? 'text-red-600' : 'text-green-600'}`}>
                   {outOfStock ? 'Out of Stock' : `In Stock (${maxStock} available)`}
               </span>
            </div>

            <div className="flex space-x-4">
               <div className="w-24">
                   <label htmlFor="quantity" className="sr-only">Quantity</label>
                   <select
                        id="quantity"
                        name="quantity"
                        disabled={outOfStock}
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="block w-full border border-gray-300 rounded-md py-3 px-3 text-base focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                   >
                       {Array.from({length: Math.min(10, maxStock)}, (_, i) => i + 1).map(num => (
                           <option key={num} value={num}>{num}</option>
                       ))}
                   </select>
               </div>

               <button
                  type="button"
                  disabled={outOfStock}
                  onClick={handleAddToCart}
                  className="flex-1 bg-white border border-gray-300 rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                >
                  Add to Cart
                </button>
                
                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={handleBuyNow}
                  className="flex-1 bg-indigo-600 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                >
                  Buy Now
                </button>
            </div>
          </div>
          
          {/* Policy */}
          <div className="mt-8 border-t border-gray-200 pt-8">
             <div className="flex items-center space-x-2 text-sm text-gray-500">
                 <Check className="h-5 w-5 text-green-500" />
                 <span>Free shipping on orders over $100</span>
             </div>
             <div className="mt-2 flex items-center space-x-2 text-sm text-gray-500">
                 <AlertCircle className="h-5 w-5 text-gray-400" />
                 <span>30-day return policy</span>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};
