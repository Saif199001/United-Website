import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { CreditCard, Truck, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';

const getImageUrl = (img: any) => {
  if (!img) return "/fallback.png";

  if (img.url) return img.url;

  if (img.startsWith("http")) return img;

  return `https://res.cloudinary.com/dzyeku5od/${img}`;
};

const Checkout: React.FC = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.username || '',
    email: user?.email || '',
    phone: '',
    address: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setLoading(true);
    try {
      await api.post('/api/checkout/', {
        name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        items: items.map(item => ({
          product_id: item.product.id,
          quantity: item.quantity
        }))
      });
      setOrderSuccess(true);
      clearCart();
      toast.success('Order placed successfully!');
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-black pt-32 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto text-center py-20 bg-white/5 rounded-[3rem] border border-white/10"
        >
          <div className="inline-flex p-8 bg-green-500/20 text-green-500 rounded-full mb-8">
            <CheckCircle2 size={64} />
          </div>
          <h2 className="text-4xl font-black text-white tracking-tighter mb-4">ORDER CONFIRMED!</h2>
          <p className="text-gray-400 mb-10 max-w-sm mx-auto">
            Thank you for your order. We've sent a confirmation email to {formData.email}. 
            Your supplements are being prepared for shipment.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/orders')}
              className="bg-white text-black px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all duration-300 w-full sm:w-auto"
            >
              View My Orders
            </button>
            <button
              onClick={() => navigate('/shop')}
              className="text-white font-bold text-sm uppercase tracking-widest hover:text-orange-500 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-12">
          CHECKOUT<span className="text-orange-500">.</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Shipping Info */}
              <section className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12">
                <div className="flex items-center space-x-4 mb-10">
                  <div className="p-3 bg-orange-500 text-white rounded-2xl">
                    <Truck size={24} />
                  </div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Shipping Details</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-4">Full Name</label>
                    <input
                      required
                      type="text"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleInputChange}
                      className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-orange-500 transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-4">Email Address</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-orange-500 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-4">Phone Number</label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-orange-500 transition-all"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-4">Street Address</label>
                    <input
                      required
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-orange-500 transition-all"
                      placeholder="123 Fitness St."
                    />
                  </div>
                </div>
              </section>

              {/* Payment Info */}
              <section className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12">
                <div className="flex items-center space-x-4 mb-10">
                  <div className="p-3 bg-orange-500 text-white rounded-2xl">
                    <CreditCard size={24} />
                  </div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Payment Method</h3>
                </div>
                
                <div className="p-6 bg-white/5 border border-orange-500/50 rounded-3xl flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center">
                      <CreditCard size={20} className="text-gray-400" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">Credit / Debit Card</p>
                      <p className="text-gray-500 text-[10px] uppercase tracking-widest">Secure Payment Gateway</p>
                    </div>
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-orange-500 flex items-center justify-center">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  </div>
                </div>

                <div className="mt-8 flex items-center space-x-2 text-gray-500">
                  <ShieldCheck size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Your payment information is encrypted and secure.</span>
                </div>
              </section>

              <button
                type="submit"
                disabled={loading || items.length === 0}
                className="w-full bg-white text-black py-6 rounded-full font-black text-lg uppercase tracking-widest flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-300 disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>Place Order Now <ArrowRight size={24} className="ml-3" /></>
                )}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 sticky top-32">
              <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-8">Your Order</h3>
              
              <div className="space-y-4 mb-8 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-white/5 shrink-0">
                      <img src={getImageUrl(item.image)} alt={item.product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <p className="text-white font-bold text-xs truncate">{item.product.name}</p>
                      <p className="text-gray-500 text-[10px]">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-white font-black text-sm">${(parseFloat(item.product.discount_price || item.product.price) * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-white/10">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white font-bold">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Shipping</span>
                  <span className="text-green-500 font-bold">FREE</span>
                </div>
                <div className="pt-4 flex justify-between items-end">
                  <span className="text-white font-black text-lg uppercase tracking-tighter">Total</span>
                  <span className="text-3xl font-black text-orange-500">${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
