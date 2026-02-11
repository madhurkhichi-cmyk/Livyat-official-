import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import About from './pages/About';
import AiStylist from './components/AiStylist';
import { Product, CartItem, RouterState } from './types';

const App: React.FC = () => {
  // State
  const [route, setRoute] = useState<RouterState>({ page: 'home' });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [shopCategory, setShopCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Routing Handler
  const navigate = (page: RouterState['page'], category: string = 'All', id?: string) => {
    window.scrollTo(0, 0);
    if (page === 'shop') {
      setShopCategory(category);
    }
    setRoute({ page, productId: id });
  };

  const handleProductClick = (id: string) => {
    navigate('product', undefined, id);
  };

  // Cart Handlers
  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id && i.selectedSize === item.selectedSize);
      if (existing) {
        return prev.map(i => 
          (i.id === item.id && i.selectedSize === item.selectedSize)
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, item];
    });
    // Optional: Show toast or feedback
    alert("Added to cart!");
  };

  const updateQuantity = (id: string, size: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id && item.selectedSize === size) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(i => i.quantity > 0));
  };

  const removeItem = (id: string, size: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedSize === size)));
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setShopCategory('All'); // Reset category on search
  };

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <Home onNavigate={navigate} onProductClick={handleProductClick} />;
      case 'shop':
        return <Shop initialCategory={shopCategory} onProductClick={handleProductClick} searchQuery={searchQuery} />;
      case 'product':
        return route.productId ? (
          <ProductDetails 
            productId={route.productId} 
            onAddToCart={addToCart} 
            onBack={() => navigate('shop', 'All')}
          />
        ) : <Shop onProductClick={handleProductClick} />;
      case 'cart':
        return (
          <Cart 
            items={cart} 
            onUpdateQuantity={updateQuantity} 
            onRemoveItem={removeItem}
            onCheckout={() => navigate('checkout')}
            onContinueShopping={() => navigate('shop')}
          />
        );
      case 'checkout':
        const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
        const total = subtotal + (subtotal > 150 ? 0 : 15);
        return (
          <Checkout 
            onBack={() => navigate('cart')} 
            total={total} 
            cartItems={cart} 
            onSuccess={() => setCart([])}
          />
        );
      case 'about':
        return <About />;
      default:
        return <Home onNavigate={navigate} onProductClick={handleProductClick} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} 
        onNavigate={(params) => {
           // Handle object or string input for backward compatibility
           if (typeof params === 'object') {
             navigate(params.page, params.category);
           } else {
             navigate(params);
           }
        }}
        onCartClick={() => navigate('cart')}
        onSearch={handleSearch}
      />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <AiStylist />
      <Footer />
    </div>
  );
};

export default App;