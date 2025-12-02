import React from 'react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-black text-center relative overflow-hidden">
      <div className="absolute inset-0 z-0">
          <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter"
        >
          Ready to <br/><span className="text-gray-500">Ascend?</span>
        </motion.h2>
        
        <motion.p
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           transition={{ delay: 0.2, duration: 0.6 }}
           className="text-xl text-gray-400 mb-12"
        >
          We only partner with 5 new businesses per month to ensure absolute focus.
          Secure your infrastructure analysis today.
        </motion.p>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           transition={{ delay: 0.4, duration: 0.5 }}
        >
          <a href="https://calendly.com/growmega/freetrial" target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-black px-10 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform">
            Get in Touch
          </a>
        </motion.div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-gray-500 text-sm">
          <div>
            <span className="block text-white font-bold text-lg">50+</span>
            Partner Agencies
          </div>
          <div>
            <span className="block text-white font-bold text-lg">$120M+</span>
            Pipeline Generated
          </div>
          <div>
            <span className="block text-white font-bold text-lg">24/7</span>
            Strategy Support
          </div>
          <div>
            <span className="block text-white font-bold text-lg">USA</span>
            Based Operation
          </div>
        </div>
      </div>
    </section>
  );
};