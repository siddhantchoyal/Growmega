import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { Services } from './components/Services';
import { StrategyGenerator } from './components/StrategyGenerator';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-accent selection:text-white">
      <Navbar />
      <Hero />
      <Philosophy />
      <Services />
      <StrategyGenerator />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;