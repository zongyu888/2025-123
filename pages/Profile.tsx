import React from 'react';
import { useStore } from '../context/StoreContext';
import { MOCK_ORDERS } from '../constants';
import { Package, MapPin, Settings, LogOut } from 'lucide-react';
import { Navigate } from 'react-router-dom';

export const Profile = () => {
  const { user, logout } = useStore();

  if (!user) {
      return <Navigate to="/login" />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="md:grid md:grid-cols-4 md:gap-6">
            {/* Sidebar */}
            <div className="md:col-span-1 mb-6 md:mb-0">
                <div className="bg-white shadow rounded-lg p-6">
                    <div className="flex items-center space-x-4 mb-6">
                        <img className="h-12 w-12 rounded-full" src={user.avatar} alt="" />
                        <div>
                            <p className="text-lg font-bold text-gray-900">{user.name}</p>
                            <p className="text-sm text-gray-500">{user.phone}</p>
                        </div>
                    </div>
                    <nav className="space-y-2">
                        <button className="w-full flex items-center px-4 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-md">
                            <Package className="mr-3 h-5 w-5" /> Orders
                        </button>
                        <button className="w-full flex items-center px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md">
                            <MapPin className="mr-3 h-5 w-5" /> Addresses
                        </button>
                        <button className="w-full flex items-center px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md">
                            <Settings className="mr-3 h-5 w-5" /> Settings
                        </button>
                        <button onClick={logout} className="w-full flex items-center px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md">
                            <LogOut className="mr-3 h-5 w-5" /> Logout
                        </button>
                    </nav>
                </div>
            </div>

            {/* Main Content (Orders) */}
            <div className="md:col-span-3">
                <div className="bg-white shadow rounded-lg overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-200">
                        <h3 className="text-lg leading-6 font-medium text-gray-900">Order History</h3>
                    </div>
                    <ul className="divide-y divide-gray-200">
                        {MOCK_ORDERS.map((order) => (
                            <li key={order.id} className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Order <span className="font-mono text-gray-900">{order.id}</span></p>
                                        <p className="text-sm text-gray-500">{order.date}</p>
                                    </div>
                                    <div className="flex items-center">
                                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 capitalize">
                                            {order.status}
                                        </span>
                                        <p className="ml-4 text-lg font-bold text-gray-900">${order.total}</p>
                                    </div>
                                </div>
                                <div className="mt-4 bg-gray-50 rounded-md p-4 space-y-4">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex items-center">
                                            <img src={item.image} alt="" className="h-10 w-10 rounded object-cover" />
                                            <div className="ml-4 flex-1">
                                                <p className="text-sm font-medium text-gray-900">{item.name}</p>
                                                <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    </div>
  );
};
