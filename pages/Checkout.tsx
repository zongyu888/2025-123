import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { MOCK_ADDRESSES } from '../constants';
import { Address } from '../types';

export const Checkout = () => {
  const { cart, cartTotal, clearCart, user } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState<'address' | 'payment' | 'success'>('address');
  const [selectedAddress, setSelectedAddress] = useState<string>(MOCK_ADDRESSES[0]?.id || '');
  const [paymentMethod, setPaymentMethod] = useState<'wechat' | 'alipay'>('wechat');

  if (cart.length === 0 && step !== 'success') {
      navigate('/cart');
      return null;
  }

  const handlePlaceOrder = () => {
      // Simulate API call
      setTimeout(() => {
          setStep('success');
          clearCart();
      }, 1500);
  };

  if (step === 'success') {
      return (
          <div className="max-w-3xl mx-auto px-4 py-16 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                  <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
              </div>
              <h2 className="mt-3 text-3xl font-extrabold text-gray-900">Order Successful!</h2>
              <p className="mt-2 text-gray-500">Thank you for your purchase. Your order #ORD-20248888 is processing.</p>
              <div className="mt-8">
                  <button onClick={() => navigate('/profile')} className="text-indigo-600 hover:text-indigo-500 font-medium">
                      View Order in Profile &rarr;
                  </button>
              </div>
          </div>
      );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
        <div className="lg:col-span-7 space-y-8">
            
            {/* Address Section */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-lg font-medium text-gray-900 mb-4">1. Shipping Information</h2>
                {!user ? (
                    <div className="text-amber-600 bg-amber-50 p-4 rounded">Please log in to manage addresses.</div>
                ) : (
                    <div className="space-y-4">
                        {MOCK_ADDRESSES.map((addr) => (
                            <div key={addr.id} className={`flex items-center p-4 border rounded-md cursor-pointer ${selectedAddress === addr.id ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200'}`} onClick={() => setSelectedAddress(addr.id)}>
                                <input type="radio" checked={selectedAddress === addr.id} readOnly className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300" />
                                <div className="ml-3">
                                    <span className="block text-sm font-medium text-gray-900">{addr.name} - {addr.phone}</span>
                                    <span className="block text-sm text-gray-500">{addr.details}</span>
                                </div>
                            </div>
                        ))}
                        <button className="text-sm text-indigo-600 hover:text-indigo-500 font-medium">+ Add New Address</button>
                    </div>
                )}
            </div>

            {/* Payment Section */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-lg font-medium text-gray-900 mb-4">2. Payment Method</h2>
                <div className="space-y-4">
                    <div className={`flex items-center p-4 border rounded-md cursor-pointer ${paymentMethod === 'wechat' ? 'border-green-500 bg-green-50' : 'border-gray-200'}`} onClick={() => setPaymentMethod('wechat')}>
                        <div className="h-6 w-6 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold">W</div>
                        <span className="ml-3 text-sm font-medium text-gray-900">WeChat Pay</span>
                    </div>
                    <div className={`flex items-center p-4 border rounded-md cursor-pointer ${paymentMethod === 'alipay' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`} onClick={() => setPaymentMethod('alipay')}>
                         <div className="h-6 w-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">A</div>
                         <span className="ml-3 text-sm font-medium text-gray-900">Alipay</span>
                    </div>
                </div>
            </div>

        </div>

        {/* Summary Side */}
        <div className="lg:col-span-5 mt-8 lg:mt-0">
             <div className="bg-gray-50 rounded-lg px-4 py-6 sm:p-6 lg:p-8 sticky top-24">
                 <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
                 <ul className="divide-y divide-gray-200 mb-6">
                     {cart.map(item => (
                         <li key={item.cartId} className="py-2 flex items-center justify-between">
                             <div className="flex items-center">
                                 <span className="text-gray-500 text-sm mr-2">{item.quantity}x</span>
                                 <span className="text-gray-900 text-sm truncate w-32 sm:w-48">{item.name}</span>
                             </div>
                             <span className="text-gray-900 text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                         </li>
                     ))}
                 </ul>

                 <div className="border-t border-gray-200 pt-4 space-y-2">
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div className="flex justify-between text-base font-medium text-gray-900 pt-2">
                        <span>Total</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                 </div>

                 <button
                    onClick={handlePlaceOrder}
                    disabled={!user}
                    className="w-full mt-6 bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none disabled:bg-gray-400"
                 >
                    {user ? `Pay $${cartTotal.toFixed(2)}` : 'Login to Checkout'}
                 </button>
             </div>
        </div>
      </div>
    </div>
  );
};
