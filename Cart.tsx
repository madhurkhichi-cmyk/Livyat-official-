import React from 'react';
import { CartItem } from '../types';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, size: string, delta: number) => void;
  onRemoveItem: (id: string, size: string) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

const Cart: React.FC<CartProps> = ({ items, onUpdateQuantity, onRemoveItem, onCheckout, onContinueShopping }) => {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 animate-fade-in">
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">Your Bag is Empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any gear yet.</p>
        <button 
          onClick={onContinueShopping}
          className="bg-black text-white px-8 py-3 font-bold uppercase tracking-widest hover:bg-gray-800"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-12">Your Bag</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          {items.map((item) => (
            <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6 border-b border-gray-100 pb-8">
              <div className="w-24 h-32 bg-gray-100 flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                   <div className="flex justify-between items-start">
                      <h3 className="text-lg font-bold uppercase tracking-wide">{item.name}</h3>
                      <p className="font-bold">${item.price * item.quantity}</p>
                   </div>
                   <p className="text-sm text-gray-500">{item.category} | Size: {item.selectedSize}</p>
                </div>
                
                <div className="flex justify-between items-center mt-4">
                   <div className="flex items-center border border-gray-200">
                     <button 
                       onClick={() => onUpdateQuantity(item.id, item.selectedSize, -1)}
                       className="p-2 hover:bg-gray-50"
                     >
                       <Minus size={14} />
                     </button>
                     <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                     <button 
                       onClick={() => onUpdateQuantity(item.id, item.selectedSize, 1)}
                       className="p-2 hover:bg-gray-50"
                     >
                       <Plus size={14} />
                     </button>
                   </div>
                   <button 
                     onClick={() => onRemoveItem(item.id, item.selectedSize)}
                     className="text-sm text-gray-400 underline hover:text-red-500"
                   >
                     Remove
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-8">
             <h3 className="text-lg font-bold uppercase tracking-wider mb-6">Order Summary</h3>
             
             <div className="space-y-4 mb-6 text-sm">
               <div className="flex justify-between">
                 <span className="text-gray-600">Subtotal</span>
                 <span className="font-medium">${subtotal}</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-gray-600">Shipping</span>
                 <span className="font-medium">{shipping === 0 ? 'Free' : `$${shipping}`}</span>
               </div>
             </div>
             
             <div className="border-t border-gray-200 pt-4 mb-8">
               <div className="flex justify-between text-lg font-bold">
                 <span>Total</span>
                 <span>${total}</span>
               </div>
               <p className="text-xs text-gray-400 mt-2">Taxes calculated at checkout</p>
             </div>

             <button 
               onClick={onCheckout}
               className="w-full bg-black text-white py-4 font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors flex justify-center items-center"
             >
               Checkout <ArrowRight size={18} className="ml-2" />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;