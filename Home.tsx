import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

interface HomeProps {
  onNavigate: (page: string, category?: string) => void;
  onProductClick: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate, onProductClick }) => {
  const newArrivals = PRODUCTS.filter(p => p.newArrival).slice(0, 4);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full bg-gray-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=2000" 
          alt="Athlete Training" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-6">
            Defy Limits
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-10 font-light">
            Premium activewear engineered for those who demand more from their gear and themselves.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => onNavigate('shop', 'Women')}
              className="bg-white text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors min-w-[160px]"
            >
              Shop Women
            </button>
            <button 
              onClick={() => onNavigate('shop', 'Men')}
              className="bg-transparent border-2 border-white text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors min-w-[160px]"
            >
              Shop Men
            </button>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
           <h2 className="text-3xl font-black uppercase tracking-tighter">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
           {/* Men */}
           <div 
             className="relative h-[500px] group cursor-pointer overflow-hidden"
             onClick={() => onNavigate('shop', 'Men')}
           >
             <img src="https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Men" />
             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
             <div className="absolute bottom-8 left-8">
               <h3 className="text-2xl font-bold text-white uppercase tracking-wider mb-2">Men</h3>
               <span className="text-white text-sm border-b border-white pb-1">View Collection</span>
             </div>
           </div>
           
           {/* Women */}
           <div 
             className="relative h-[500px] group cursor-pointer overflow-hidden"
             onClick={() => onNavigate('shop', 'Women')}
           >
             <img src="https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Women" />
             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
             <div className="absolute bottom-8 left-8">
               <h3 className="text-2xl font-bold text-white uppercase tracking-wider mb-2">Women</h3>
               <span className="text-white text-sm border-b border-white pb-1">View Collection</span>
             </div>
           </div>

           {/* Accessories */}
           <div 
             className="relative h-[500px] group cursor-pointer overflow-hidden"
             onClick={() => onNavigate('shop', 'Accessories')}
           >
             <img src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Accessories" />
             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
             <div className="absolute bottom-8 left-8">
               <h3 className="text-2xl font-bold text-white uppercase tracking-wider mb-2">Accessories</h3>
               <span className="text-white text-sm border-b border-white pb-1">View Collection</span>
             </div>
           </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
           <div className="flex justify-between items-center mb-12">
             <h2 className="text-3xl font-black uppercase tracking-tighter">New Arrivals</h2>
             <button onClick={() => onNavigate('shop', 'All')} className="flex items-center text-sm font-bold uppercase tracking-wider hover:text-gray-600">
               View All <ArrowRight size={16} className="ml-2" />
             </button>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
             {newArrivals.map(product => (
               <ProductCard key={product.id} product={product} onClick={onProductClick} />
             ))}
           </div>
        </div>
      </section>
      
      {/* Brand Statement */}
      <section className="py-24 bg-black text-white text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-6">Built for the Relentless</h2>
          <p className="text-lg text-gray-400 mb-8 leading-relaxed">
            Livyat isn't just clothing; it's a commitment to your potential. 
            Designed with precision, tested by athletes, and built to withstand your toughest sessions.
          </p>
          <button onClick={() => onNavigate('about')} className="border border-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
            Our Story
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;