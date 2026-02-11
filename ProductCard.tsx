import React from 'react';
import { Product } from '../types';
import { Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onClick: (id: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div className="group cursor-pointer" onClick={() => onClick(product.id)}>
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-gray-100">
         <img 
           src={product.image} 
           alt={product.name} 
           className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
           loading="lazy"
         />
         {product.newArrival && (
           <span className="absolute top-2 left-2 bg-black text-white text-[10px] font-bold uppercase px-2 py-1 tracking-wider">
             New Arrival
           </span>
         )}
         <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
            <button className="bg-white text-black w-full py-3 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors">
              View Product
            </button>
         </div>
      </div>
      <div className="mt-4 flex justify-between items-start">
        <div>
          <h3 className="text-sm font-medium text-gray-900 group-hover:text-gray-600 transition-colors">
            {product.name}
          </h3>
          <p className="mt-1 text-xs text-gray-500">{product.category}</p>
        </div>
        <p className="text-sm font-semibold text-gray-900">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;