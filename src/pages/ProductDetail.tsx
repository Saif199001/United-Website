import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product } from '../types';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Truck, RotateCcw, Plus, Minus } from 'lucide-react';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';

const getImageUrl = (img: any) => {
  if (!img) return "/fallback.png";

  if (img.url) return img.url;

  if (img.startsWith("http")) return img;

  return `https://res.cloudinary.com/dzyeku5od/${img}`;
};

const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/api/products/${slug}/`);
        setProduct(response.data);
      } catch (error) {
        console.error('Error fetching product:', error);
        toast.error('Product not found');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black pt-32 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-black pt-32 text-center">
        <h2 className="text-3xl font-black text-white mb-6">PRODUCT NOT FOUND</h2>
        <Link to="/shop" className="text-orange-500 font-bold uppercase tracking-widest">Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="bg-black min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/shop" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-12 group">
          <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold uppercase tracking-widest">Back to Shop</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative aspect-square rounded-[3rem] overflow-hidden bg-white/5 border border-white/10"
          >
            <img
              src={getImageUrl(product.image)}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {product.discount_price && (
              <div className="absolute top-8 left-8 bg-orange-500 text-white text-xs font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-2xl">
                Special Offer
              </div>
            )}
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-8">
              <span className="text-orange-500 font-black text-xs uppercase tracking-widest mb-4 block">
                {product.category.name}
              </span>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-none mb-6">
                {product.name}
              </h1>
              <div className="flex items-center space-x-6">
                <div className="flex items-center text-yellow-500">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={16} fill={i <= 4 ? "currentColor" : "none"} />
                  ))}
                  <span className="text-sm font-bold ml-2 text-gray-400">4.9 (120 Reviews)</span>
                </div>
                <div className="h-4 w-px bg-white/10"></div>
                <span className={`text-xs font-bold uppercase tracking-widest ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </div>

            <div className="mb-10">
              <div className="flex items-baseline space-x-4 mb-4">
                {product.discount_price ? (
                  <>
                    <span className="text-5xl font-black text-white">₹{product.discount_price}</span>
                    <span className="text-2xl text-gray-500 line-through">₹{product.price}</span>
                  </>
                ) : (
                  <span className="text-5xl font-black text-white">₹{product.price}</span>
                )}
              </div>
              <div
                className="prose prose-invert max-w-none text-gray-300"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex flex-col sm:flex-row items-center gap-6 mb-12">
              <div className="flex items-center bg-white/5 border border-white/10 rounded-full p-2 w-full sm:w-auto">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Minus size={20} />
                </button>
                <span className="w-12 text-center font-black text-xl text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex-grow bg-white text-black py-5 px-10 rounded-full font-black text-sm uppercase tracking-widest flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
              >
                <ShoppingCart size={20} className="mr-3" /> Add to Cart
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-white/10">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-white/5 rounded-2xl text-orange-500">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="text-white font-bold text-xs uppercase tracking-widest">Certified</p>
                  <p className="text-gray-500 text-[10px]">Quality Guaranteed</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-white/5 rounded-2xl text-orange-500">
                  <Truck size={24} />
                </div>
                <div>
                  <p className="text-white font-bold text-xs uppercase tracking-widest">Free Shipping</p>
                  <p className="text-gray-500 text-[10px]">On orders over $50</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-white/5 rounded-2xl text-orange-500">
                  <RotateCcw size={24} />
                </div>
                <div>
                  <p className="text-white font-bold text-xs uppercase tracking-widest">Easy Returns</p>
                  <p className="text-gray-500 text-[10px]">30-day window</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
