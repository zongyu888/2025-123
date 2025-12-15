import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SINGLE_PRODUCTS, BUNDLE_PRODUCTS, PACKAGE_PRODUCTS } from '../constants';
import { Product, ProductType } from '../types';
import { useStore } from '../context/StoreContext';

export const ProductList = () => {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('cat');
  const [sort, setSort] = useState<'price_asc' | 'price_desc'>('price_asc');
  
  const { getBundlePrice } = useStore();

  const allProducts: Product[] = useMemo(() => {
    return [...SINGLE_PRODUCTS, ...BUNDLE_PRODUCTS, ...PACKAGE_PRODUCTS];
  }, []);

  const filteredProducts = useMemo(() => {
    let result = allProducts;

    if (categoryFilter) {
      if (categoryFilter === 'Bundles') {
         result = result.filter(p => p.type === 'bundle' || p.type === 'package');
      } else {
         result = result.filter(p => p.type === 'single' && (p as any).category === categoryFilter);
      }
    }

    return result.sort((a, b) => {
      const getPrice = (p: Product) => {
        if (p.type === 'single') return p.price;
        if (p.type === 'package') return p.price;
        return getBundlePrice(p);
      };
      
      const priceA = getPrice(a);
      const priceB = getPrice(b);

      return sort === 'price_asc' ? priceA - priceB : priceB - priceA;
    });
  }, [allProducts, categoryFilter, sort, getBundlePrice]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4 md:mb-0">
            {categoryFilter ? `${categoryFilter}` : 'All Products'}
        </h1>
        
        <div className="flex items-center space-x-4">
            <select 
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                value={sort}
                onChange={(e) => setSort(e.target.value as any)}
            >
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
            </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => {
             const price = product.type === 'bundle' ? getBundlePrice(product) : product.price;
             return (
                <Link key={product.id} to={`/product/${product.type}/${product.id}`} className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
                  <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200 xl:aspect-w-7 xl:aspect-h-8">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-64 w-full object-cover object-center group-hover:opacity-75"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="text-sm text-gray-700 font-medium">{product.name}</h3>
                    <div className="mt-1 flex items-center justify-between">
                         <p className="text-lg font-bold text-gray-900">${price.toFixed(2)}</p>
                         <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                             product.type === 'package' ? 'bg-purple-100 text-purple-800' : 
                             product.type === 'bundle' ? 'bg-blue-100 text-blue-800' : 
                             'bg-gray-100 text-gray-600'
                         }`}>
                             {product.type === 'single' ? 'Item' : product.type.charAt(0).toUpperCase() + product.type.slice(1)}
                         </span>
                    </div>
                  </div>
                </Link>
             );
        })}
      </div>
      
      {filteredProducts.length === 0 && (
          <div className="text-center py-24 text-gray-500">
              No products found in this category.
          </div>
      )}
    </div>
  );
};
