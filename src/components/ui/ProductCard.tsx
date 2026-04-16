import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { motion } from 'motion/react';


const getImageUrl = (img: any) => {
  if (!img) return "/fallback.png";

  if (img.url) return img.url;

  if (img.startsWith("http")) return img;

  return `https://res.cloudinary.com/dzyeku5od/${img}`;
};

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:border-orange-500/50"
    >
      <Link to={`/product/${product.slug}`} className="relative aspect-square overflow-hidden bg-white/5">
        <img
          src={getImageUrl(product.image)}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {product.discount_price && (
          <div className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
            Sale
          </div>
        )}
      </Link>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-orange-500">
            {product.category.name}
          </span>
          <div className="flex items-center text-yellow-500">
            <Star size={10} fill="currentColor" />
            <span className="text-[10px] font-bold ml-1 text-gray-400">4.9</span>
          </div>
        </div>

        <Link to={`/product/${product.slug}`}>
          <h3 className="text-lg font-bold text-white mb-4 line-clamp-2 group-hover:text-orange-500 transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            {product.discount_price ? (
              <>
                <span className="text-xl font-black text-white">₹{product.discount_price}</span>
                <span className="text-xs text-gray-500 line-through">₹{product.price}</span>
              </>
            ) : (
              <span className="text-xl font-black text-white">₹{product.price}</span>
            )}
          </div>
          <button
            onClick={() => addToCart(product, 1)}
            className="p-3 bg-white text-black rounded-2xl hover:bg-orange-500 hover:text-white transition-all duration-300"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
