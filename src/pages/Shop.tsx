import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Product, Category } from '../types';
import api from '../services/api';
import ProductCard from '../components/ui/ProductCard';
import { Filter, ChevronDown, Search, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const currentCategory = searchParams.get('category') || '';

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          api.get('/api/products/'),
          api.get('/api/categories/')
        ]);
        setProducts(productsRes.data);
        setCategories(categoriesRes.data);
      } catch (error) {
        console.error('Error fetching shop data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  useEffect(() => {
    const fetchFilteredProducts = async () => {
      setLoading(true);
      try {
        const url = currentCategory 
          ? `/api/products/?category=${currentCategory}` 
          : '/api/products/';
        const response = await api.get(url);
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching filtered products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFilteredProducts();
  }, [currentCategory]);

  const handleCategoryChange = (slug: string) => {
    if (slug === '') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', slug);
    }
    setSearchParams(searchParams);
  };

  const sortedProducts = [...products]
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      const priceA = parseFloat(a.discount_price || a.price);
      const priceB = parseFloat(b.discount_price || b.price);
      if (sortBy === 'price-low') return priceA - priceB;
      if (sortBy === 'price-high') return priceB - priceA;
      return 0; // newest is default (assuming API returns newest first)
    });

  return (
    <div className="bg-black min-h-screen pb-24">
      {/* Header */}
      <div className="bg-zinc-950 py-20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-4">
            THE SHOP<span className="text-orange-500">.</span>
          </h1>
          <p className="text-gray-400 max-w-lg">
            Browse our full range of scientifically formulated supplements and nutrition products.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-full pl-12 pr-6 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition-all w-full md:w-80"
              />
            </div>
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="lg:hidden flex items-center space-x-2 bg-white/5 border border-white/10 px-6 py-3 rounded-full text-sm font-bold text-white hover:bg-white/10 transition-all"
            >
              <SlidersHorizontal size={18} />
              <span>Filters</span>
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-full px-6 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition-all appearance-none cursor-pointer"
            >
              <option value="newest" className="bg-zinc-900">Newest First</option>
              <option value="price-low" className="bg-zinc-900">Price: Low to High</option>
              <option value="price-high" className="bg-zinc-900">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-32 space-y-10">
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest text-white mb-6 flex items-center">
                  <Filter size={14} className="mr-2 text-orange-500" /> Categories
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={() => handleCategoryChange('')}
                    className={`block text-sm font-bold transition-colors ${currentCategory === '' ? 'text-orange-500' : 'text-gray-400 hover:text-white'}`}
                  >
                    All Products
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryChange(cat.slug)}
                      className={`block text-sm font-bold transition-colors ${currentCategory === cat.slug ? 'text-orange-500' : 'text-gray-400 hover:text-white'}`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-orange-600 rounded-3xl">
                <h4 className="text-white font-black text-lg leading-tight mb-4">GET 15% OFF YOUR FIRST ORDER</h4>
                <button className="w-full bg-white text-orange-600 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                  Claim Now
                </button>
              </div>
            </div>
          </aside>

          {/* Mobile Filter Overlay */}
          <AnimatePresence>
            {isFilterOpen && (
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 100 }}
                className="fixed inset-0 z-[60] bg-black p-8 lg:hidden"
              >
                <div className="flex justify-between items-center mb-12">
                  <h2 className="text-3xl font-black tracking-tighter text-white">FILTERS</h2>
                  <button onClick={() => setIsFilterOpen(false)} className="text-white">
                    <ChevronDown size={32} />
                  </button>
                </div>
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-widest text-orange-500 mb-6">Categories</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => { handleCategoryChange(''); setIsFilterOpen(false); }}
                        className={`px-6 py-4 rounded-2xl text-sm font-bold border transition-all ${currentCategory === '' ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white/5 border-white/10 text-gray-400'}`}
                      >
                        All
                      </button>
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => { handleCategoryChange(cat.slug); setIsFilterOpen(false); }}
                          className={`px-6 py-4 rounded-2xl text-sm font-bold border transition-all ${currentCategory === cat.slug ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white/5 border-white/10 text-gray-400'}`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setIsFilterOpen(false)}
                  className="absolute bottom-8 left-8 right-8 bg-white text-black py-5 rounded-full font-black uppercase tracking-widest"
                >
                  Show Results
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="flex-grow">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-[3/4] bg-white/5 rounded-3xl animate-pulse"></div>
                ))}
              </div>
            ) : sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {sortedProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
                <p className="text-gray-400 font-bold">No products found matching your criteria.</p>
                <button 
                  onClick={() => { setSearchQuery(''); handleCategoryChange(''); }}
                  className="mt-4 text-orange-500 font-black uppercase tracking-widest text-sm"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
