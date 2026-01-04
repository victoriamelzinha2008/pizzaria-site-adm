
import React, { useState } from 'react';
import { Product, Category } from './types';
import { Flame } from 'lucide-react';

interface MenuViewProps {
  products: Product[];
}

const MenuView: React.FC<MenuViewProps> = ({ products }) => {
  const [activeCategory, setActiveCategory] = useState<Category>('Pizzas');
  const categories: Category[] = ['Pizzas', 'Doces', 'Bebidas'];

  const filtered = products.filter(p => p.category === activeCategory && p.available);

  return (
    <div className="pt-40 pb-32 min-h-screen bg-soft-black">
      <div className="container mx-auto px-6">
        <header className="mb-20 text-center">
          <div className="inline-flex items-center gap-2 mb-4 bg-tomato-red/10 px-4 py-2 rounded-full border border-tomato-red/20">
            <Flame className="w-4 h-4 text-tomato-red" />
            <span className="text-xs font-bold uppercase tracking-widest text-tomato-red">
              Sabor em Brasa
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold font-title mb-6 leading-tight text-white">
            Nosso Cardápio
          </h2>
          <p className="text-white/40 max-w-xl mx-auto font-light">Uma seleção curada das nossas criações artesanais. Feitas com ingredientes de origem controlada.</p>
        </header>

        {/* Categories Bar */}
        <div className="flex justify-center flex-wrap gap-3 mb-16 sticky top-24 z-40 py-4 rounded-2xl bg-soft-black/80 backdrop-blur-md border border-white/5">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3.5 rounded-xl font-bold text-sm tracking-wider uppercase transition-all ${
                activeCategory === cat 
                ? 'bg-tomato-red text-white shadow-xl shadow-tomato-red/20' 
                : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map(product => (
            <div key={product.id} className="flex flex-col h-full animate-in fade-in slide-in-from-bottom duration-500 overflow-hidden group bg-dark-gray border border-white/5 rounded-[2.5rem] hover:border-tomato-red/30 transition-all shadow-2xl">
              
              {/* Product Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-gray via-transparent to-transparent opacity-60"></div>
              </div>

              {/* Product Info */}
              <div className="flex-1 p-10 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-bold text-white font-title leading-tight">{product.name}</h3>
                </div>
                
                <p className="text-white/50 text-sm font-light leading-relaxed mb-8 flex-1 italic">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between pt-8 border-t border-white/5 mt-auto">
                  <span className="text-3xl font-bold text-tomato-red font-title">
                    R$ {product.price.toFixed(2)}
                  </span>
                  
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20">
                    Sugestão do Chef
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuView;
