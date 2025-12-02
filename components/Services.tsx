import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, BarChart3, Target } from 'lucide-react';

const ServiceCard = ({ title, desc, icon: Icon, delay, colSpan = 1 }: { title: string, desc: string, icon: any, delay: number, colSpan?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className={`glass p-8 rounded-3xl flex flex-col justify-between hover:bg-white/5 transition-colors group ${colSpan === 2 ? 'md:col-span-2' : ''}`}
  >
    <div className="mb-6">
      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
        <Icon className="text-white" size={24} />
      </div>
      <h3 className="text-2xl font-bold mb-2 text-white">{title}</h3>
      <p className="text-secondary leading-relaxed">{desc}</p>
    </div>
    <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
      <div className="h-full bg-accent w-0 group-hover:w-full transition-all duration-700 ease-out" />
    </div>
  </motion.div>
);

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Full Stack <span className="text-secondary">Acquisition.</span></h2>
          <p className="text-xl text-secondary max-w-2xl">
            A comprehensive ecosystem designed to identify, engage, and convert your ideal market partners.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ServiceCard 
            title="Strategic Email Architecture"
            desc="Our AI-enhanced copywriters craft hyper-personalized email sequences that don't just land in the inbox—they demand attention."
            icon={Mail}
            delay={0.1}
            colSpan={2}
          />
          <ServiceCard 
            title="Precision Cold Calling"
            desc="US-based elite SDRs. We pick up the phone so you don't have to. Real conversations, real appointments."
            icon={Phone}
            delay={0.2}
          />
          <ServiceCard 
            title="Data-Driven Targeting"
            desc="We scrape, verify, and enrich data from 50+ premium sources to build a list of your perfect prospects."
            icon={Target}
            delay={0.3}
          />
          <ServiceCard 
            title="ROI & Performance Analytics"
            desc="Live dashboards. Weekly reports. We track everything from open rates to revenue generated."
            icon={BarChart3}
            delay={0.4}
            colSpan={2}
          />
        </div>
      </div>
    </section>
  );
};