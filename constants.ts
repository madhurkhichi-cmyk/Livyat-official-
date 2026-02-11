import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Titanium Flow Tee',
    price: 55,
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
    description: 'Engineered for resilience. The Titanium Flow Tee features advanced moisture-wicking technology and a relaxed athletic fit. The light grey colorway offers a versatile look for both gym and street.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    newArrival: true,
    rating: 4.9,
    reviews: 24
  },
  {
    id: '2',
    name: 'Stealth Runner Pro',
    price: 60,
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
    description: 'Move without restriction. The Stealth Runner Pro is lightweight, breathable, and designed for high-velocity training. Features aerodynamic seaming and a dark charcoal finish.',
    sizes: ['S', 'M', 'L', 'XL'],
    newArrival: true,
    rating: 5.0,
    reviews: 18
  },
  {
    id: '3',
    name: 'Onyx Core Seamless',
    price: 50,
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
    description: 'The foundation of your active wardrobe. Premium seamless construction for zero distractions. Deep black colorway that stays rich wash after wash.',
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.8,
    reviews: 45
  },
  {
    id: '4',
    name: 'Mahogany Tech Fitted',
    price: 58,
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=800',
    description: 'Earth tones meet elite performance. Features a textured, perforated fabric for maximum airflow and a modern fitted silhouette in a rich mahogany shade.',
    sizes: ['S', 'M', 'L', 'XL'],
    newArrival: true,
    rating: 4.7,
    reviews: 32
  }
];