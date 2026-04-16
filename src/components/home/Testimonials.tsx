import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Alex Johnson",
    role: "Professional Bodybuilder",
    content: "USN's Whey Isolate is the cleanest protein I've ever used. The recovery speed is unmatched, and the taste is surprisingly good for such a pure product.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=alex"
  },
  {
    name: "Sarah Miller",
    role: "CrossFit Athlete",
    content: "The pre-workout gives me sustained energy without the crash. It's been a game-changer for my high-intensity morning sessions.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "Marcus Chen",
    role: "Fitness Coach",
    content: "I recommend USN to all my clients. Transparency in ingredients is what matters most to me, and USN delivers every single time.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=marcus"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-black text-xs uppercase tracking-widest mb-4 block">
            Real Results
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white">
            ATHLETE VOICES<span className="text-orange-500">.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl relative"
            >
              <Quote className="absolute top-6 right-8 text-orange-500/20" size={48} />
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" className="text-yellow-500" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-8 italic">
                "{t.content}"
              </p>
              <div className="flex items-center space-x-4">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-orange-500" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="text-white font-bold text-sm">{t.name}</h4>
                  <p className="text-gray-500 text-xs uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
