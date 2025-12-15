import React from 'react';
import { Link } from 'react-router-dom';
import { SINGLE_PRODUCTS, PACKAGE_PRODUCTS } from '../constants';
import { Product } from '../types';

export const Home = () => {
  const featured: Product[] = [...PACKAGE_PRODUCTS, ...SINGLE_PRODUCTS].slice(0, 4);

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <div className="relative bg-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover opacity-40"
            src="https://picsum.photos/seed/techhero/1600/600"
            alt="Hero Background"
          />
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Tech for the Future
          </h1>
          <p className="mt-6 text-xl text-gray-300 max-w-3xl">
            Discover the latest gadgets, bundles, and exclusive packages designed to upgrade your lifestyle.
          </p>
          <div className="mt-10">
            <Link
              to="/products"
              className="inline-block bg-indigo-600 border border-transparent rounded-md py-3 px-8 font-medium text-white hover:bg-indigo-700"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Electronics', 'Audio', 'Accessories', 'Bundles'].map((cat) => (
                <Link to={`/products?cat=${cat}`} key={cat} className="group relative rounded-lg overflow-hidden h-40 bg-gray-200">
                    <img src={`https://picsum.photos/seed/${cat}/400/300`} className="w-full h-full object-cover group-hover:opacity-75 transition-opacity" alt={cat} />
                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                        <span className="text-white font-bold text-xl">{cat}</span>
                    </div>
                </Link>
            ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recommended for You</h2>
            <Link to="/products" className="text-indigo-600 hover:text-indigo-800 font-medium">View all</Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <Link key={product.id} to={`/product/${product.type}/${product.id}`} className="group">
              <div className="w-full aspect-w-1 aspect-h-1 bg-gray-200 rounded-lg overflow-hidden xl:aspect-w-7 xl:aspect-h-8">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover object-center group-hover:opacity-75"
                />
                {product.type === 'package' && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    HOT DEAL
                  </div>
                )}
              </div>
              <h3 className="mt-4 text-sm text-gray-700">{product.name}</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                  {product.type === 'package' ? `$${product.price}` : product.type === 'single' ? `$${product.price}` : 'View Bundle'}
              </p>
              <div className="mt-1">
                 <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${product.type === 'package' ? 'bg-purple-100 text-purple-800' : product.type === 'bundle' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                    {product.type.toUpperCase()}
                 </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};