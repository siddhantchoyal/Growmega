import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { generateStrategy } from '../services/geminiService';
import { StrategyData, SimulationResult } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Loader2, Sparkles, Send, ArrowRight } from 'lucide-react';

export const StrategyGenerator: React.FC = () => {
  const [formData, setFormData] = useState<StrategyData>({
    companyName: '',
    targetAudience: '',
    valueProposition: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await generateStrategy(formData);
    setResult(res);
    setLoading(false);
  };

  const openCalendly = () => {
     window.open('https://calendly.com/growmega/freetrial', '_blank');
  };

  return (
    <section id="strategy" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Input Section */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-2 mb-6 text-accent">
                <Sparkles size={20} />
                <span className="font-semibold tracking-wide uppercase text-sm">GrowMega AI Core</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Simulate Your <br />
                Market Dominance.
              </h2>
              <p className="text-secondary text-lg mb-10">
                Experience the power of our strategy before you spend a dime. 
                Enter your details to generate a preliminary outreach angle and growth projection.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Company Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-accent transition-colors"
                    placeholder="e.g. Acme SaaS"
                    value={formData.companyName}
                    onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Target Audience</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-accent transition-colors"
                    placeholder="e.g. Dentists in California"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({...formData, targetAudience: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">What do you help them achieve?</label>
                  <textarea
                    required
                    rows={3}
                    className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-accent transition-colors"
                    placeholder="e.g. Increase patient bookings by 30% using automated scheduling."
                    value={formData.valueProposition}
                    onChange={(e) => setFormData({...formData, valueProposition: e.target.value})}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-white text-black font-bold text-lg py-4 rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" />
                      <span>Processing Strategy...</span>
                    </>
                  ) : (
                    <>
                      <span>Generate Simulation</span>
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Output Section */}
          <div className="relative">
            {!result && !loading && (
              <div className="h-[600px] border border-dashed border-white/10 rounded-3xl flex items-center justify-center text-secondary">
                <p>Awaiting Input Data...</p>
              </div>
            )}
            
            {loading && (
              <div className="h-[600px] glass rounded-3xl flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-1 bg-gradient-to-r from-transparent via-accent to-transparent animate-pulse" />
                <p className="text-accent font-mono text-sm animate-pulse">Analyzing Market Vectors...</p>
              </div>
            )}

            {result && !loading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-black/40 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl"
              >
                <div className="mb-8">
                  <h3 className="text-accent text-sm font-mono mb-2">GENERATED HOOK</h3>
                  <p className="text-xl md:text-2xl font-semibold text-white">"{result.hook}"</p>
                </div>

                <div className="mb-8">
                  <h3 className="text-gray-500 text-sm font-mono mb-2">EMAIL BODY PREVIEW</h3>
                  <div className="bg-white/5 p-4 rounded-xl border-l-2 border-accent">
                    <p className="text-gray-300 text-sm leading-relaxed italic">
                      {result.emailBody}
                    </p>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-gray-500 text-sm font-mono mb-2">PROJECTED ROI</h3>
                  <p className="text-white">{result.roiAnalysis}</p>
                </div>

                <div className="h-48 w-full mt-8 mb-6">
                  <h3 className="text-gray-500 text-sm font-mono mb-4">LEAD VELOCITY TRAJECTORY</h3>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={result.projectedLeads}>
                      <defs>
                        <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                      <XAxis dataKey="month" stroke="#666" tick={{fontSize: 12}} />
                      <YAxis stroke="#666" tick={{fontSize: 12}} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                        itemStyle={{ color: '#fff' }}
                      />
                      <Area type="monotone" dataKey="leads" stroke="#3b82f6" fillOpacity={1} fill="url(#colorLeads)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <button 
                  onClick={openCalendly}
                  className="w-full bg-accent text-white py-3 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-blue-600 transition-colors"
                >
                  <span>Execute This Strategy</span>
                  <ArrowRight size={18} />
                </button>
              </motion.div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};