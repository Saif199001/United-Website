import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="py-24 bg-black px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[3rem] overflow-hidden bg-orange-600 py-20 px-8 md:px-20 text-center md:text-left"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-none mb-6">
                READY TO BREAK <br />
                YOUR LIMITS?
              </h2>
              <p className="text-orange-100 text-lg font-medium">
                Join our newsletter and get 15% off your first order. 
                Stay updated with the latest drops and training tips.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/20 border border-white/30 rounded-full px-8 py-5 text-white placeholder:text-orange-100 focus:outline-none focus:bg-white/30 transition-all w-full md:w-80"
              />
              <button className="bg-white text-orange-600 px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest flex items-center hover:bg-black hover:text-white transition-all duration-300 w-full sm:w-auto justify-center">
                Join Now <ArrowRight size={18} className="ml-2" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
