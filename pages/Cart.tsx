import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';

export const Cart = () => {
  const { cart, removeFromCart, updateCartQuantity, cartTotal, clearCart } = useStore();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900">Your cart is empty</h2>
        <p className="mt-4 text-gray-500">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/products" className="mt-8 inline-block bg-indigo-600 px-6 py-3 border border-transparent rounded-md text-white font-medium hover:bg-indigo-700">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
        <div className="lg:col-span-7">
          <ul className="border-t border-b border-gray-200 divide-y divide-gray-200">
            {cart.map((item) => (
              <li key={item.cartId} className="flex py-6 sm:py-10">
                <div className="flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 rounded-md object-center object-cover sm:w-32 sm:h-32"
                  />
                </div>

                <div className="ml-4 flex-1 flex flex-col justify-between sm:ml-6">
                  <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                    <div>
                      <div className="flex justify-between">
                        <h3 className="text-sm">
                          <Link to={`/product/${item.productType}/${item.productId}`} className="font-medium text-gray-700 hover:text-gray-800">
                            {item.name}
                          </Link>
                        </h3>
                      </div>
                      <div className="mt-1 flex text-sm">
                        <p className="text-gray-500 capitalize">{item.productType}</p>
                      </div>
                      <p className="mt-1 text-sm font-medium text-gray-900">${item.price.toFixed(2)}</p>
                    </div>

                    <div className="mt-4 sm:mt-0 sm:pr-9">
                      <div className="flex items-center border border-gray-300 rounded w-max">
                          <button 
                            onClick={() => updateCartQuantity(item.cartId, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="p-1 hover:bg-gray-100 disabled:opacity-50"
                          >
                             <Minus className="h-4 w-4 text-gray-600" />
                          </button>
                          <span className="px-4 py-1 text-gray-900 text-sm font-medium">{item.quantity}</span>
                          <button 
                            onClick={() => updateCartQuantity(item.cartId, item.quantity + 1)}
                            disabled={item.quantity >= item.maxStock}
                            className="p-1 hover:bg-gray-100 disabled:opacity-50"
                          >
                             <Plus className="h-4 w-4 text-gray-600" />
                          </button>
                      </div>
                      
                      {item.quantity >= item.maxStock && (
                          <p className="text-xs text-red-500 mt-1">Max stock reached</p>
                      )}

                      <div className="absolute top-0 right-0">
                        <button 
                            onClick={() => removeFromCart(item.cartId)} 
                            className="-m-2 p-2 inline-flex text-gray-400 hover:text-gray-500"
                        >
                          <span className="sr-only">Remove</span>
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Order Summary */}
        <div className="mt-16 lg:mt-0 lg:col-span-5">
           <div className="bg-gray-50 rounded-lg px-4 py-6 sm:p-6 lg:p-8">
              <h2 className="text-lg font-medium text-gray-900">Order Summary</h2>
              
              <div className="mt-6 space-y-4">
                 <div className="flex items-center justify-between">
                     <p className="text-sm text-gray-600">Subtotal</p>
                     <p className="text-sm font-medium text-gray-900">${cartTotal.toFixed(2)}</p>
                 </div>
                 <div className="flex items-center justify-between">
                     <p className="text-sm text-gray-600">Shipping estimate</p>
                     <p className="text-sm font-medium text-gray-900">$0.00</p>
                 </div>
                 <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                     <p className="text-base font-medium text-gray-900">Order total</p>
                     <p className="text-base font-medium text-gray-900">${cartTotal.toFixed(2)}</p>
                 </div>
              </div>

              <div className="mt-6">
                 <button
                    onClick={() => navigate('/checkout')}
                    className="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500"
                 >
                    Checkout
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
