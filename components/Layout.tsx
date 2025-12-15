import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User as UserIcon, Search, Menu, LogOut } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { user, cart, logout } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => navigate('/')}>
              <span className="text-2xl font-bold text-indigo-600">Nexus<span className="text-gray-900">Mall</span></span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className={`text-sm font-medium ${location.pathname === '/' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-900'}`}>Home</Link>
              <Link to="/products" className={`text-sm font-medium ${location.pathname.startsWith('/products') ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-900'}`}>Products</Link>
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-6">
              <Link to="/products" className="text-gray-400 hover:text-indigo-600">
                <Search className="h-6 w-6" />
              </Link>
              
              <Link to="/cart" className="group -m-2 p-2 flex items-center relative">
                <ShoppingCart className="flex-shrink-0 h-6 w-6 text-gray-400 group-hover:text-indigo-600" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>

              {user ? (
                <div className="relative group">
                   <button className="flex items-center text-sm font-medium text-gray-700 hover:text-indigo-600 focus:outline-none">
                      <img className="h-8 w-8 rounded-full object-cover mr-2" src={user.avatar} alt="" />
                      <span className="hidden sm:block">{user.name}</span>
                   </button>
                   {/* Dropdown */}
                   <div className="absolute right-0 w-48 mt-2 origin-top-right bg-white border border-gray-200 divide-y divide-gray-100 rounded-md shadow-lg outline-none opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
                      <div className="py-1">
                        <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Orders</Link>
                        <button onClick={logout} className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Sign out</button>
                      </div>
                   </div>
                </div>
              ) : (
                <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-indigo-600">
                  <UserIcon className="h-6 w-6" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-gray-900 text-white mt-auto">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <h3 className="text-sm font-semibold tracking-wider uppercase text-gray-400">Shop</h3>
              <ul className="mt-4 space-y-4">
                <li><Link to="/products" className="text-base text-gray-300 hover:text-white">All Products</Link></li>
                <li><Link to="/products?cat=Electronics" className="text-base text-gray-300 hover:text-white">Electronics</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-wider uppercase text-gray-400">Support</h3>
              <ul className="mt-4 space-y-4">
                <li><a href="#" className="text-base text-gray-300 hover:text-white">Contact Us</a></li>
                <li><a href="#" className="text-base text-gray-300 hover:text-white">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-700 pt-8 md:flex md:items-center md:justify-between">
            <p className="mt-8 text-base text-gray-400 md:mt-0 md:order-1">
              &copy; 2024 NexusMall, Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
