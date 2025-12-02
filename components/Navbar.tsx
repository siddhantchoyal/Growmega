import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const openCalendly = () => {
    window.open('https://calendly.com/growmega/freetrial', '_blank');
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tight cursor-pointer" onClick={() => scrollTo('hero')}>
          GROWMEGA<span className="text-accent">.</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center text-sm font-medium text-gray-300">
          <button onClick={() => scrollTo('services')} className="hover:text-white transition-colors">Expertise</button>
          <button onClick={() => scrollTo('strategy')} className="hover:text-white transition-colors">Simulation</button>
          <button onClick={() => scrollTo('philosophy')} className="hover:text-white transition-colors">Philosophy</button>
          <button 
            onClick={openCalendly}
            className="bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-gray-200 transition-transform active:scale-95"
          >
            Start Growth
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black border-b border-white/10 p-6 flex flex-col space-y-4">
          <button onClick={() => scrollTo('services')} className="text-left text-gray-300">Expertise</button>
          <button onClick={() => scrollTo('strategy')} className="text-left text-gray-300">Simulation</button>
          <button onClick={() => scrollTo('philosophy')} className="text-left text-gray-300">Philosophy</button>
          <button onClick={openCalendly} className="text-left text-white font-bold">Start Growth</button>
        </div>
      )}
    </nav>
  );
};