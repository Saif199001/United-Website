import React, { useEffect, useState } from 'react';
import { GalleryImage } from '../../types';
import api from '../../services/api';
import { motion } from 'motion/react';


const getImageUrl = (img: any) => {
  if (!img) return "/fallback.png";

  if (img.url) return img.url;

  if (img.startsWith("http")) return img;

  return `https://res.cloudinary.com/dzyeku5od/${img}`;
};

const Gallery: React.FC = () => {
  const [images, setImages] = useState<GalleryImage[]>([]);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await api.get('/api/gallery/');
        setImages(response.data);
      } catch (error) {
        console.error('Error fetching gallery:', error);
      }
    };
    fetchGallery();
  }, []);

  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <span className="text-orange-500 font-black text-xs uppercase tracking-widest mb-4 block">
              Community
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white">
              FITNESS EVENTS<span className="text-orange-500">.</span>
            </h2>
          </div>
          <p className="text-gray-400 max-w-md text-sm leading-relaxed">
            Witness the power of USN in action. From global championships to local gym takeovers, 
            we fuel the fire of athletes everywhere.
          </p>
        </div>
      </div>

      <div className="flex space-x-6 px-4 overflow-x-auto pb-10 scrollbar-hide no-scrollbar">
        {images.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex-shrink-0 w-80 md:w-[450px] aspect-[16/10] rounded-3xl overflow-hidden relative group"
          >
            <img
              src={getImageUrl(item.image)}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <p className="text-white font-black text-xl uppercase tracking-tighter px-6 text-center">
                {item.title}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
