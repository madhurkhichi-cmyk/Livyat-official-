import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { SlidersHorizontal } from 'lucide-react';

interface ShopProps {
  initialCategory?: string;
  onProductClick: (id: string) => void;
  searchQuery?: string;
}

const Shop: React.FC<ShopProps> = ({ initialCategory = 'All', onProductClick, searchQuery = '' }) => {
  const [category, setCategory] = useState(initialCategory);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(PRODUCTS);
  const [activeFilter, setActiveFilter] = useState<string>(initialCategory);

  // Sync prop changes to state
  useEffect(() => {
    setActiveFilter(initialCategory);
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    let result = PRODUCTS;

    if (activeFilter !== 'All') {
      result = result.filter(p => p.category === activeFilter);
    }

    if (searchQuery) {
        result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    setFilteredProducts(result);
  }, [activeFilter, searchQuery]);

  const categories = ['All', 'Men', 'Women', 'Accessories'];

  return (
    <div className="pt-8 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-12">
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-4 md:mb-0">
          {searchQuery ? `Search Results: "${searchQuery}"` : `${activeFilter} Collection`}
        </h1>
        
        <div className="flex items-center space-x-6 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
           {categories.map(cat => (
             <button
               key={cat}
               onClick={() => setActiveFilter(cat)}
               className={`text-sm font-bold uppercase tracking-wider whitespace-nowrap ${
                 activeFilter === cat ? 'text-black border-b-2 border-black' : 'text-gray-400 hover:text-black'
               } pb-1 transition-colors`}
             >
               {cat}
             </button>
           ))}
           <button className="flex items-center text-sm font-bold uppercase tracking-wider text-gray-400 hover:text-black">
             <SlidersHorizontal size={16} className="mr-2" /> Filter
           </button>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-500">No products found.</p>
          <button onClick={() => setActiveFilter('All')} className="mt-4 text-black underline font-bold">View all products</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onClick={onProductClick} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;