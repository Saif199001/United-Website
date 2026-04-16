import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=2070"
          alt="Athlete training"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center space-x-2 mb-6"
          >
            <span className="bg-orange-500 text-white text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full flex items-center">
              <Zap size={12} className="mr-1" /> New Season Drop
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-[0.9] mb-8"
          >
            FUEL YOUR <br />
            <span className="text-orange-500">AMBITION.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-gray-300 mb-10 leading-relaxed max-w-lg"
          >
            Premium sports nutrition engineered for performance. 
            Join the elite circle of athletes who refuse to settle for average.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Link
              to="/shop"
              className="group bg-white text-black px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest flex items-center hover:bg-orange-500 hover:text-white transition-all duration-300 w-full sm:w-auto justify-center"
            >
              Shop Now <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/gallery"
              className="text-white font-bold text-sm uppercase tracking-widest hover:text-orange-500 transition-colors"
            >
              View Events
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Floating Stats - Glassmorphism */}
      <div className="absolute bottom-10 right-10 hidden lg:block">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl space-y-6"
        >
          <div>
            <p className="text-orange-500 font-black text-3xl">500k+</p>
            <p className="text-gray-400 text-xs uppercase tracking-widest">Active Athletes</p>
          </div>
          <div className="w-full h-px bg-white/10"></div>
          <div>
            <p className="text-white font-black text-3xl">98%</p>
            <p className="text-gray-400 text-xs uppercase tracking-widest">Success Rate</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
