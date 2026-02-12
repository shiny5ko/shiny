
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X, Settings } from 'lucide-react';
import { useStore } from '../store';
import { UserRole } from '../types';

const MainNavbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { cart, currentUser, logout } = useStore();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="hidden lg:flex items-center space-x-8 text-sm uppercase tracking-widest font-medium">
          <Link to="/shop" className="hover:text-amber-600 transition">Collection</Link>
          <Link to="/" className="hover:text-amber-600 transition">Maison</Link>
        </div>

        <Link to="/" className="text-3xl font-bold tracking-tighter luxury-font">
          SHINY<span className="text-amber-500">.</span>
        </Link>

        <div className="flex items-center space-x-5">
          <div className="relative flex items-center space-x-4">
            {currentUser && (currentUser.role === UserRole.ADMIN || currentUser.role === UserRole.SUPER_ADMIN) && (
              <Link to="/admin" title="Admin Panel" className="p-2 text-gray-700 hover:text-amber-600 transition">
                <Settings className="w-5 h-5" />
              </Link>
            )}
            
            <Link to={currentUser ? "/profile" : "/auth"} className="p-2 text-gray-700 hover:text-amber-600 transition">
              <User className="w-5 h-5" />
            </Link>

            <Link to="/cart" className="p-2 text-gray-700 hover:text-amber-600 transition relative">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default MainNavbar;
