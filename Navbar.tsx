
import React, { useState, useEffect, useRef } from 'react';
import { Pizza, Menu, Settings } from 'lucide-react';
import { ViewState } from './types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const [scrolled, setScrolled] = useState(false);
  const clickCount = useRef(0);
  const clickTimer = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSecretAccess = () => {
    clickCount.current += 1;
    if (clickTimer.current) window.clearTimeout(clickTimer.current);

    if (clickCount.current >= 3) {
      setView('admin');
      clickCount.current = 0;
    } else {
      clickTimer.current = window.setTimeout(() => {
        clickCount.current = 0;
      }, 1000);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${scrolled ? 'fixed-nav py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group select-none" 
          onClick={(e) => {
            if (e.detail === 1) { 
               handleSecretAccess();
               if (clickCount.current === 1) setView('home');
            }
          }}
        >
          <div className="bg-tomato-red p-2.5 rounded-xl transition-transform group-hover:rotate-12 group-hover:scale-110 shadow-lg shadow-tomato-red/20">
            <Pizza className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white font-title">
            L'Artigiano
          </span>
        </div>

        <div className="hidden md:flex items-center gap-10 text-xs font-black uppercase tracking-[0.2em] text-white/60">
          {[
            { id: 'home', label: 'Início' },
            { id: 'menu', label: 'Cardápio' },
            { id: 'about', label: 'Manifesto' },
            { id: 'admin', label: 'Painel', icon: Settings }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id as ViewState)}
              className={`hover:text-tomato-red transition-all relative py-1 flex items-center gap-2 ${currentView === item.id ? 'text-white' : ''}`}
            >
              {item.icon && <item.icon className={`w-3.5 h-3.5 ${currentView === item.id ? 'text-tomato-red' : ''}`} />}
              {item.label}
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-tomato-red transition-all ${currentView === item.id ? 'w-full' : 'w-0'}`}></span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="md:hidden text-white p-2">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
