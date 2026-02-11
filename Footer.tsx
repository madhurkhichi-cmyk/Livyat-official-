import React from 'react';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-black uppercase tracking-tighter">Livyat</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Engineered for performance. Designed for life. Livyat bridges the gap between high-intensity training gear and premium lifestyle aesthetics.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com/livyat.official" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold uppercase tracking-wider mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">New Arrivals</a></li>
              <li><a href="#" className="hover:text-white transition">Men</a></li>
              <li><a href="#" className="hover:text-white transition">Women</a></li>
              <li><a href="#" className="hover:text-white transition">Accessories</a></li>
              <li><a href="#" className="hover:text-white transition">Gift Cards</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">Order Tracking</a></li>
              <li><a href="#" className="hover:text-white transition">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-white transition">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
             <h4 className="font-bold uppercase tracking-wider mb-4">Stay in the Loop</h4>
             <p className="text-sm text-gray-400 mb-4">Sign up for exclusive offers and drop updates.</p>
             <div className="flex mb-6">
               <input type="email" placeholder="Enter your email" className="bg-gray-800 text-white px-4 py-2 text-sm outline-none flex-grow focus:ring-1 focus:ring-white" />
               <button className="bg-white text-black px-4 py-2 text-xs font-bold uppercase tracking-wide hover:bg-gray-200">Join</button>
             </div>
             <div className="space-y-2 text-sm text-gray-400">
               <div className="flex items-center"><Mail size={16} className="mr-2"/> support@livyat.com</div>
               <div className="flex items-center"><Phone size={16} className="mr-2"/> +1 (555) 123-4567</div>
             </div>
          </div>

        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2024 Livyat Activewear. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
             <span>VISA</span>
             <span>MasterCard</span>
             <span>Amex</span>
             <span>PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;