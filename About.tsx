import React from 'react';

const About: React.FC = () => {
  return (
    <div className="animate-fade-in">
       <div className="bg-gray-900 text-white py-24 text-center px-4">
          <h1 className="text-5xl font-black uppercase tracking-tighter mb-6">We Are Livyat</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
             Redefining human performance through innovation, design, and an unyielding commitment to excellence.
          </p>
       </div>
       <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="prose prose-lg mx-auto text-gray-600">
             <p className="mb-6">
                Founded in 2024, Livyat emerged from a simple belief: activewear shouldn't just look good, it should enhance what you're capable of. We were tired of choosing between style and substance, so we decided to build a brand that compromises on neither.
             </p>
             <p className="mb-6">
                Our name, derived from the concept of "Leveling Up," embodies our philosophy. Every stitch, every seam, and every fabric choice is made with one goal in mind: to help you perform better, recover faster, and look sharper while doing it.
             </p>
             <h3 className="text-2xl font-bold text-black uppercase tracking-wide mt-12 mb-6">Our Mission</h3>
             <p className="mb-6">
                To empower everyday athletes to reach their full potential by providing premium, accessible, and high-performance gear. We believe that when you feel powerful in what you wear, you become powerful in what you do.
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                <div className="bg-gray-50 p-8">
                   <h4 className="font-bold text-black uppercase mb-2">Innovation</h4>
                   <p className="text-sm">We use cutting-edge fabric technologies to ensure breathability, durability, and comfort.</p>
                </div>
                <div className="bg-gray-50 p-8">
                   <h4 className="font-bold text-black uppercase mb-2">Sustainability</h4>
                   <p className="text-sm">We are committed to reducing our footprint by using recycled materials and ethical manufacturing processes.</p>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default About;