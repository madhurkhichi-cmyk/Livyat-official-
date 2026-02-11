import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Search, User } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cartCount: number;
  onNavigate: (page: any) => void;
  onCartClick: () => void;
  onSearch: (query: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onNavigate, onCartClick, onSearch }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNav = (page: string, category?: string) => {
    onNavigate({ page, category });
    setIsMenuOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setSearchOpen(false);
    onNavigate({ page: 'shop' });
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 -ml-2 text-black">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => handleNav('home')}>
            <span className="text-2xl font-black tracking-tighter uppercase">Livyat</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            <button onClick={() => handleNav('home')} className="text-sm font-medium hover:text-gray-600 uppercase tracking-wide">Home</button>
            <button onClick={() => handleNav('shop', 'All')} className="text-sm font-medium hover:text-gray-600 uppercase tracking-wide">Shop All</button>
            <button onClick={() => handleNav('shop', 'Men')} className="text-sm font-medium hover:text-gray-600 uppercase tracking-wide">Men</button>
            <button onClick={() => handleNav('shop', 'Women')} className="text-sm font-medium hover:text-gray-600 uppercase tracking-wide">Women</button>
            <button onClick={() => handleNav('shop', 'Accessories')} className="text-sm font-medium hover:text-gray-600 uppercase tracking-wide">Accessories</button>
            <button onClick={() => handleNav('about')} className="text-sm font-medium hover:text-gray-600 uppercase tracking-wide">About</button>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            {searchOpen ? (
              <form onSubmit={handleSearchSubmit} className="absolute right-16 md:right-32 top-3 md:top-4 bg-white z-50 flex items-center border-b border-black">
                 <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="p-1 outline-none text-sm w-32 md:w-48"
                    autoFocus
                    onBlur={() => !searchQuery && setSearchOpen(false)}
                 />
                 <button type="submit" className="p-1"><Search size={16}/></button>
              </form>
            ) : (
              <button onClick={() => setSearchOpen(true)} className="p-2 text-black hover:text-gray-600">
                <Search size={20} />
              </button>
            )}

            <button onClick={() => handleNav('login')} className="hidden md:block p-2 text-black hover:text-gray-600">
              <User size={20} />
            </button>
            
            <button onClick={onCartClick} className="p-2 text-black hover:text-gray-600 relative">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-black rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full h-screen z-40">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center mt-10 space-y-6">
             <button onClick={() => handleNav('home')} className="text-xl font-bold uppercase">Home</button>
             <button onClick={() => handleNav('shop', 'Men')} className="text-xl font-bold uppercase">Men</button>
             <button onClick={() => handleNav('shop', 'Women')} className="text-xl font-bold uppercase">Women</button>
             <button onClick={() => handleNav('shop', 'Accessories')} className="text-xl font-bold uppercase">Accessories</button>
             <button onClick={() => handleNav('about')} className="text-xl font-bold uppercase">About</button>
             <button onClick={() => handleNav('login')} className="text-xl font-bold uppercase">Account</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;