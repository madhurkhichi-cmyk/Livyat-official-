import React, { useState } from 'react';
import { Product, CartItem } from '../types';
import { PRODUCTS } from '../constants';
import { Star, Truck, ShieldCheck, ArrowLeft, Minus, Plus } from 'lucide-react';

interface ProductDetailsProps {
  productId: string;
  onAddToCart: (item: CartItem) => void;
  onBack: () => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ productId, onAddToCart, onBack }) => {
  const product = PRODUCTS.find(p => p.id === productId);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'shipping'>('details');

  if (!product) return <div>Product not found</div>;

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }
    onAddToCart({
      ...product,
      selectedSize,
      quantity
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <button onClick={onBack} className="flex items-center text-sm font-medium text-gray-500 hover:text-black mb-8">
        <ArrowLeft size={16} className="mr-2" /> Back to Shop
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
        {/* Image Gallery (Simplified to single image for now) */}
        <div className="space-y-4">
          <div className="aspect-[4/5] w-full bg-gray-100 overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {/* Thumbnails would go here */}
        </div>

        {/* Product Info */}
        <div>
          <div className="flex justify-between items-start mb-4">
            <div>
               <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-2">{product.name}</h1>
               <div className="flex items-center space-x-2">
                 <div className="flex text-black">
                   {[...Array(5)].map((_, i) => (
                     <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                   ))}
                 </div>
                 <span className="text-xs text-gray-500 font-medium">{product.reviews} Reviews</span>
               </div>
            </div>
            <p className="text-2xl font-bold">${product.price}</p>
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Size Selector */}
          <div className="mb-8">
            <div className="flex justify-between mb-2">
               <span className="text-sm font-bold uppercase tracking-wider">Select Size</span>
               <button className="text-xs text-gray-500 underline">Size Guide</button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 text-sm font-bold border ${
                    selectedSize === size 
                      ? 'border-black bg-black text-white' 
                      : 'border-gray-200 text-gray-900 hover:border-black'
                  } transition-colors`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex space-x-4 mb-10">
            <div className="flex items-center border border-gray-200 w-32 justify-between px-4">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-1 hover:text-gray-500"><Minus size={16}/></button>
              <span className="font-medium">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="p-1 hover:text-gray-500"><Plus size={16}/></button>
            </div>
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-black text-white py-4 font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!selectedSize}
            >
              {selectedSize ? `Add to Cart - $${product.price * quantity}` : 'Select Size'}
            </button>
          </div>

          {/* Features Tabs */}
          <div className="border-t border-gray-200">
             <div className="flex border-b border-gray-200">
                <button 
                  onClick={() => setActiveTab('details')}
                  className={`flex-1 py-4 text-sm font-bold uppercase tracking-wider ${activeTab === 'details' ? 'border-b-2 border-black' : 'text-gray-400'}`}
                >
                  Details
                </button>
                <button 
                  onClick={() => setActiveTab('shipping')}
                  className={`flex-1 py-4 text-sm font-bold uppercase tracking-wider ${activeTab === 'shipping' ? 'border-b-2 border-black' : 'text-gray-400'}`}
                >
                  Shipping & Returns
                </button>
             </div>
             <div className="py-6 text-sm text-gray-600 leading-relaxed">
               {activeTab === 'details' ? (
                 <ul className="space-y-2 list-disc list-inside">
                   <li>Moisture-wicking advanced fabric technology</li>
                   <li>Four-way stretch for ultimate mobility</li>
                   <li>Flatlock seams to prevent chafing</li>
                   <li>Designed for high-impact training</li>
                 </ul>
               ) : (
                 <div className="space-y-4">
                   <div className="flex items-start">
                     <Truck size={20} className="mr-3 mt-1 flex-shrink-0"/>
                     <div>
                       <p className="font-bold text-black">Free Shipping</p>
                       <p>On all orders over $150. Standard shipping takes 3-5 business days.</p>
                     </div>
                   </div>
                   <div className="flex items-start">
                     <ShieldCheck size={20} className="mr-3 mt-1 flex-shrink-0"/>
                     <div>
                       <p className="font-bold text-black">30-Day Returns</p>
                       <p>Not the right fit? Return it within 30 days for a full refund.</p>
                     </div>
                   </div>
                 </div>
               )}
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;