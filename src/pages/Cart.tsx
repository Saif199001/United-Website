import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const getImageUrl = (img: any) => {
  if (!img) return "/fallback.png";

  if (img.url) return img.url;

  if (img.startsWith("http")) return img;

  return `https://res.cloudinary.com/dzyeku5od/${img}`;
};

const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, cartCount } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black pt-32 px-4">
        <div className="max-w-3xl mx-auto text-center py-20 bg-white/5 rounded-[3rem] border border-white/10">
          <div className="inline-flex p-8 bg-white/5 rounded-full text-gray-500 mb-8">
            <ShoppingBag size={64} />
          </div>
          <h2 className="text-4xl font-black text-white tracking-tighter mb-4">YOUR CART IS EMPTY</h2>
          <p className="text-gray-400 mb-10 max-w-sm mx-auto">
            Looks like you haven't added anything to your cart yet. 
            Start shopping to fuel your performance.
          </p>
          <Link
            to="/shop"
            className="inline-flex bg-white text-black px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all duration-300"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-12">
          YOUR CART<span className="text-orange-500">.</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6"
                >
                  <div className="w-32 h-32 rounded-2xl overflow-hidden bg-white/5 shrink-0">
                    <img
                      src={getImageUrl(product.image)}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-grow text-center sm:text-left">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-orange-500 mb-1 block">
                      {item.product.category.name}
                    </span>
                    <h3 className="text-lg font-bold text-white mb-2">{item.product.name}</h3>
                    <p className="text-xl font-black text-white">
                      ${item.product.discount_price || item.product.price}
                    </p>
                  </div>

                  <div className="flex items-center bg-black/40 rounded-full p-1 border border-white/10">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 text-gray-400 hover:text-white transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-bold text-white">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 text-gray-400 hover:text-white transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-3 text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 sticky top-32">
              <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-8">Order Summary</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal ({cartCount} items)</span>
                  <span className="text-white font-bold">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Shipping</span>
                  <span className="text-green-500 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Tax</span>
                  <span className="text-white font-bold">$0.00</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                  <span className="text-white font-black text-lg uppercase tracking-tighter">Total</span>
                  <span className="text-3xl font-black text-orange-500">${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-white text-black py-5 rounded-full font-black text-sm uppercase tracking-widest flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-300"
              >
                Checkout Now <ArrowRight size={18} className="ml-2" />
              </button>

              <div className="mt-8 flex items-center justify-center space-x-4 grayscale opacity-50">
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
