import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, Copy, ExternalLink } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutProps {
  onBack: () => void;
  total: number;
  cartItems: CartItem[];
  onSuccess: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onBack, total, cartItems, onSuccess }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'card'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData(prev => ({ ...prev, paymentMethod: e.target.id }));
  };

  const upiId = "madhurkhichi@fbl";
  // Format total to 2 decimal places for payment standards
  const formattedTotal = total.toFixed(2);
  const upiLink = `upi://pay?pa=${upiId}&pn=Livyat&am=${formattedTotal}&cu=INR`; 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        zipCode: formData.zipCode,
        products: cartItems.map(item => ({
            name: item.name,
            size: item.selectedSize,
            quantity: item.quantity,
            price: item.price
        })),
        totalAmount: total,
        paymentMethod: formData.paymentMethod
    };

    try {
        await fetch("https://script.google.com/macros/s/AKfycbyXzcss7GZ_j_LFy6vHUFgvzu0lU5I77eQh9RL23xK9Nk5Y0KBSRXKeTyEhGKXcXHVn/exec", {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload)
        });
        
        // Mark as successful and clear cart
        onSuccess();
        setStep(3);
        
        // If UPI was selected and they might not have paid yet, we could redirect, 
        // but it's better to let them manually pay via the button if they haven't.
        // However, usually "Place Order" implies "I have paid" or "I am paying now".
        // We leave the manual flow for better control in this simple app.
    } catch (error) {
        console.error("Checkout error:", error);
        alert("There was an error processing your order. Please try again.");
    } finally {
        setLoading(false);
    }
  };

  if (step === 3) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 animate-fade-in">
        <CheckCircle size={64} className="text-green-500 mb-6" />
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">Order Confirmed!</h2>
        <p className="text-gray-500 mb-8 max-w-md">
          Thank you for choosing Livyat. Your gear is being prepared and will be shipped shortly. A confirmation email has been sent to {formData.email}.
        </p>
        
        {formData.paymentMethod === 'upi' && (
             <div className="mb-8 p-4 bg-gray-50 rounded-lg max-w-sm">
                <p className="text-sm font-bold mb-2">Did you complete your payment?</p>
                <a 
                    href={upiLink}
                    className="inline-flex items-center text-blue-600 underline text-sm"
                >
                    Pay Now via UPI App <ExternalLink size={14} className="ml-1"/>
                </a>
             </div>
        )}

        <button 
          onClick={onBack}
          className="bg-black text-white px-8 py-3 font-bold uppercase tracking-widest hover:bg-gray-800"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <button onClick={onBack} className="flex items-center text-sm font-medium text-gray-500 hover:text-black mb-8">
        <ArrowLeft size={16} className="mr-2" /> Return to Cart
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Form */}
        <div>
          <h2 className="text-2xl font-black uppercase tracking-tighter mb-6">Checkout</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Contact */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide mb-3">Contact Information</h3>
              <input 
                type="email" 
                name="email"
                placeholder="Email Address" 
                required 
                value={formData.email}
                onChange={handleInputChange}
                className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black" 
              />
            </div>

            {/* Shipping */}
            <div>
               <h3 className="text-sm font-bold uppercase tracking-wide mb-3">Shipping Address</h3>
               <div className="grid grid-cols-2 gap-4 mb-4">
                 <input 
                    type="text" 
                    name="firstName"
                    placeholder="First Name" 
                    required 
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black" 
                 />
                 <input 
                    type="text" 
                    name="lastName"
                    placeholder="Last Name" 
                    required 
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black" 
                 />
               </div>
               <input 
                  type="text" 
                  name="address"
                  placeholder="Address" 
                  required 
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black mb-4" 
               />
               <div className="grid grid-cols-2 gap-4">
                 <input 
                    type="text" 
                    name="city"
                    placeholder="City" 
                    required 
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black" 
                 />
                 <input 
                    type="text" 
                    name="zipCode"
                    placeholder="Postal Code" 
                    required 
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black" 
                 />
               </div>
            </div>

            {/* Payment */}
            <div>
               <h3 className="text-sm font-bold uppercase tracking-wide mb-3">Payment</h3>
               <div className="border border-gray-300 p-4 mb-2 flex items-center">
                 <input 
                    type="radio" 
                    name="payment" 
                    id="card" 
                    checked={formData.paymentMethod === 'card'}
                    onChange={handlePaymentChange}
                    className="mr-3" 
                 />
                 <label htmlFor="card" className="text-sm font-medium">Credit / Debit Card</label>
               </div>
               {formData.paymentMethod === 'card' && (
                   <div className="bg-gray-50 p-4 border border-gray-200 border-t-0 mb-4 space-y-3 animate-fade-in">
                      <input type="text" placeholder="Card Number" className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black bg-white" />
                      <div className="grid grid-cols-2 gap-4">
                        <input type="text" placeholder="MM/YY" className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black bg-white" />
                        <input type="text" placeholder="CVV" className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black bg-white" />
                      </div>
                   </div>
               )}
               
               <div className="border border-gray-300 p-4 mb-2 flex items-center">
                 <input 
                    type="radio" 
                    name="payment" 
                    id="upi" 
                    checked={formData.paymentMethod === 'upi'}
                    onChange={handlePaymentChange}
                    className="mr-3" 
                 />
                 <label htmlFor="upi" className="text-sm font-medium">UPI / Net Banking</label>
               </div>
               {formData.paymentMethod === 'upi' && (
                   <div className="bg-gray-50 p-4 border border-gray-200 border-t-0 mb-4 animate-fade-in">
                      <p className="text-sm text-gray-600 mb-3">Pay securely using UPI:</p>
                      
                      <div className="flex items-center justify-between bg-white border border-gray-300 p-3 mb-4 rounded-sm">
                        <div className="flex flex-col">
                            <span className="text-xs text-gray-500 uppercase tracking-wider">UPI ID</span>
                            <span className="font-mono font-bold">{upiId}</span>
                        </div>
                        <button 
                            type="button" 
                            onClick={() => {
                                navigator.clipboard.writeText(upiId);
                                alert('UPI ID copied to clipboard');
                            }}
                            className="text-gray-500 hover:text-black transition-colors"
                        >
                            <Copy size={16} />
                        </button>
                      </div>

                      {/* Mobile Pay Link */}
                      {/* Removed target="_blank" to ensure proper intent launching on mobile */}
                      <a 
                        href={upiLink}
                        className="flex w-full justify-center items-center bg-green-600 text-white py-3 text-sm font-bold uppercase tracking-wide hover:bg-green-700 transition-colors mb-4 rounded-sm"
                      >
                        Pay Now (App)
                      </a>

                      <p className="text-xs text-gray-500 leading-tight">
                        Tap the button above to pay via any UPI app (GPay, PhonePe, Paytm) on mobile, or scan/enter the UPI ID manually.
                      </p>
                   </div>
               )}

               <div className="border border-gray-300 p-4 flex items-center">
                 <input 
                    type="radio" 
                    name="payment" 
                    id="cod" 
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handlePaymentChange}
                    className="mr-3" 
                 />
                 <label htmlFor="cod" className="text-sm font-medium">Cash on Delivery</label>
               </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-black text-white py-4 font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors disabled:opacity-70 flex justify-center items-center"
            >
              {loading ? (
                <span>Processing...</span>
              ) : (
                `Place Order $${total}`
              )}
            </button>
          </form>
        </div>

        {/* Order Preview */}
        <div className="hidden md:block">
           <div className="bg-gray-50 p-8 sticky top-24">
              <h3 className="text-lg font-bold uppercase tracking-wide mb-6">Order Preview</h3>
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                    <div key={`${item.id}-${item.selectedSize}`} className="flex justify-between text-sm">
                        <span className="text-gray-600 truncate max-w-[180px]">{item.quantity}x {item.name} ({item.selectedSize})</span>
                        <span className="font-medium">${item.price * item.quantity}</span>
                    </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-4 mt-4">
                <div className="flex justify-between items-center mb-2 text-sm">
                  <span className="text-gray-600">Total Items</span>
                  <span className="font-medium">{cartItems.reduce((acc, i) => acc + i.quantity, 0)}</span>
                </div>
                <div className="flex justify-between items-center text-xl font-bold mt-4">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;