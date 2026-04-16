import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Order } from '../types';
import api from '../services/api';
import { Package, Calendar, CreditCard, ChevronRight, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

const Orders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const response = await api.get('/api/orders/');
        setOrders(response.data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [isAuthenticated, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black pt-32 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-12">
          MY ORDERS<span className="text-orange-500">.</span>
        </h1>

        {orders.length === 0 ? (
          <div className="text-center py-20 bg-white/5 rounded-[3rem] border border-white/10">
            <div className="inline-flex p-8 bg-white/5 rounded-full text-gray-500 mb-8">
              <Package size={64} />
            </div>
            <h2 className="text-3xl font-black text-white tracking-tighter mb-4">NO ORDERS YET</h2>
            <p className="text-gray-400 mb-10 max-w-sm mx-auto">
              You haven't placed any orders yet. Start your journey today.
            </p>
            <button
              onClick={() => navigate('/shop')}
              className="bg-white text-black px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all duration-300"
            >
              Shop Now
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden"
              >
                <div className="p-8 md:p-10">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div className="flex items-center space-x-6">
                      <div className="p-4 bg-orange-500/10 text-orange-500 rounded-2xl">
                        <ShoppingBag size={24} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Order ID</p>
                        <h3 className="text-white font-black text-xl tracking-tighter">#USN-{order.id}</h3>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:flex md:items-center gap-8">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1 flex items-center">
                          <Calendar size={10} className="mr-1" /> Date
                        </p>
                        <p className="text-white font-bold text-sm">{new Date(order.created_at).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1 flex items-center">
                          <CreditCard size={10} className="mr-1" /> Total
                        </p>
                        <p className="text-orange-500 font-black text-lg">${order.total_price}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Status</p>
                        <span className="px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-[10px] font-black uppercase tracking-widest">
                          {order.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-4">Items Ordered</p>
                    {order.items.map((item, i) => (
                      <div key={i} className="flex items-center justify-between py-4 border-t border-white/5">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-orange-500">
                            <ChevronRight size={16} />
                          </div>
                          <div>
                            <p className="text-white font-bold text-sm">{item.product_name}</p>
                            <p className="text-gray-500 text-[10px]">Quantity: {item.quantity}</p>
                          </div>
                        </div>
                        <p className="text-white font-black text-sm">${item.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
