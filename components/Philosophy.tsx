import React from 'react';
import { motion } from 'framer-motion';

export const Philosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-32 bg-black relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 mb-32 items-center">
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
            >
                 <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                    Beyond <br/> Lead Gen.
                </h2>
                <div className="h-1 w-20 bg-accent mb-8"></div>
            </motion.div>
            
            <motion.div
                 initial={{ opacity: 0 }}
                 whileInView={{ opacity: 1 }}
                 transition={{ duration: 0.8, delay: 0.2 }}
                 className="text-lg md:text-xl text-gray-400 leading-relaxed"
            >
                <p className="mb-6">
                    Most agencies throw mud at the wall. We build the wall.
                    GrowMega was founded on a singular belief: 
                    <strong className="text-white"> Outreach without strategy is noise.</strong>
                </p>
                <p>
                    We don't just "get leads". We engineer strategic partnerships. 
                    We identify the businesses that need you, craft the narrative that converts them, 
                    and deliver them to your calendar.
                </p>
            </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
                {
                    title: "Strategy First",
                    desc: "Before a single email is sent, we deconstruct your value proposition and rebuild it for maximum market impact."
                },
                {
                    title: "Full Stack Outreach",
                    desc: "Cold calls that sound like warm intros. Emails that read like personal notes. We handle the entire acquisition stack."
                },
                {
                    title: "High ROI Focus",
                    desc: " Vanity metrics are for amateurs. We obsess over one metric: Revenue generated for your business."
                }
             ].map((item, index) => (
                 <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="p-8 border border-white/10 rounded-3xl bg-white/5 hover:bg-white/10 transition-colors"
                 >
                     <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                     <p className="text-gray-400">{item.desc}</p>
                 </motion.div>
             ))}
        </div>
        
      </div>
    </section>
  );
};