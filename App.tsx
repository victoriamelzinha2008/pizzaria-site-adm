
import React, { useState, useCallback, useEffect } from 'react';
import { ViewState, Product, Order } from './types';
import { INITIAL_PRODUCTS } from './constants';
import Navbar from './Navbar';
import HomeView from './HomeView';
import MenuView from './MenuView';
import AdminView from './AdminView';
import { Instagram, MapPin, Flame, Pizza } from 'lucide-react';

const AboutView = () => (
  <div className="pt-48 pb-32 bg-soft-black animate-in fade-in slide-in-from-bottom duration-700">
    <div className="container mx-auto px-6 max-w-5xl">
      <div className="text-center mb-24">
        <div className="inline-flex items-center gap-2 mb-4 bg-tomato-red/10 px-4 py-2 rounded-full border border-tomato-red/20">
          <Flame className="w-4 h-4 text-tomato-red" />
          <span className="text-xs font-bold uppercase tracking-widest text-tomato-red">Nosso Manifesto</span>
        </div>
        <h2 className="text-5xl md:text-7xl font-bold text-white font-title leading-tight">O Fogo é Nossa Alma</h2>
        <div className="w-16 h-1 bg-tomato-red mx-auto mt-8 rounded-full"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center mb-40">
        <div className="space-y-8 text-lg text-white/60 font-light leading-relaxed">
          <p className="text-white font-semibold italic text-2xl">
            "Acreditamos que uma pizza perfeita nasce no encontro da paciência extrema com o calor agressivo."
          </p>
          <p>
            Na L'Artigiano, respeitamos o tempo da natureza. Nossa massa fermenta por 48 horas, resultando em uma digestibilidade incomparável e uma textura que você nunca sentiu.
          </p>
        </div>
        <div className="relative group">
          <img src="https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=1200" className="w-full h-[600px] object-cover rounded-[2.5rem] shadow-2xl border border-white/5 saturate-[1.2]" alt="Pizza making process" />
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  const [currentView, setView] = useState<ViewState>('home');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);

  useEffect(() => {
    const savedProducts = localStorage.getItem('artigiano_products');
    if (savedProducts) setProducts(JSON.parse(savedProducts));
  }, []);

  useEffect(() => localStorage.setItem('artigiano_products', JSON.stringify(products)), [products]);

  const changeView = useCallback((view: ViewState) => {
    setView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-soft-black min-h-screen selection:bg-tomato-red selection:text-white relative">
      <Navbar 
        currentView={currentView} 
        setView={changeView} 
      />
      
      <main className="min-h-screen">
        {currentView === 'home' && <HomeView setView={changeView} />}
        {currentView === 'menu' && (
          <MenuView 
            products={products} 
          />
        )}
        {currentView === 'about' && <AboutView />}
        {currentView === 'admin' && (
          <AdminView 
            products={products} 
            setProducts={setProducts} 
            setView={changeView} 
          />
        )}
      </main>

      <footer className="bg-dark-gray py-32 text-white/50 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <Pizza className="text-tomato-red w-8 h-8" />
              <h3 className="text-3xl font-bold text-white font-title">L'Artigiano</h3>
            </div>
            <p className="text-[10px] uppercase font-black tracking-[0.4em]">
              &copy; {new Date().getFullYear()} L'Artigiano Pizzaria. Arte & Gastronomia.
            </p>
            <div className="flex gap-6">
              <Instagram className="w-5 h-5 hover:text-tomato-red cursor-pointer transition-colors" />
              <MapPin className="w-5 h-5 hover:text-tomato-red cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
