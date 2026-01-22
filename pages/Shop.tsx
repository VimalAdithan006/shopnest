import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Filter, Search, Loader2, X, SlidersHorizontal } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const Shop: React.FC = () => {
  const { products, categories, loading } = useShop();
  const location = useLocation();
  
  // Parse URL parameters on initial load
  const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [priceRange, setPriceRange] = useState<number>(100000);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Sync state when URL parameters change (e.g., clicking a category in the Home page)
  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    const q = searchParams.get('search') || '';
    setSelectedCategory(cat);
    setSearchQuery(q);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Direct ID comparison is safer and more efficient
      const matchesCategory = selectedCategory === 'all' || 
        product.category === selectedCategory;
      
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = product.price <= priceRange;
      
      return matchesCategory && matchesSearch && matchesPrice;
    });
  }, [products, selectedCategory, searchQuery, priceRange]);

  const FiltersContent = () => (
    <div className="space-y-8">
      <div>
        <label className="block text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-3">Categories</label>
        <div className="space-y-2">
          <button
            onClick={() => { setSelectedCategory('all'); setIsFilterOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all ${
              selectedCategory === 'all' 
                ? 'bg-brand-600 text-white shadow-lg' 
                : 'text-gray-600 dark:text-slate-400 hover:bg-brand-50 dark:hover:bg-slate-800 hover:text-brand-600'
            }`}
          >
            All Collections
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setSelectedCategory(cat.id); setIsFilterOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                selectedCategory === cat.id 
                  ? 'bg-brand-600 text-white shadow-lg' 
                  : 'text-gray-600 dark:text-slate-400 hover:bg-brand-50 dark:hover:bg-slate-800 hover:text-brand-600'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-3">
          <label className="block text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest">Max Price</label>
          <span className="text-sm font-black text-brand-600">₹{priceRange.toLocaleString()}</span>
        </div>
        <input
          type="range"
          min="0"
          max="100000"
          step="1000"
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full h-1.5 bg-gray-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-600"
        />
      </div>

      <button 
        onClick={() => {
          setSelectedCategory('all');
          setSearchQuery('');
          setPriceRange(100000);
          setIsFilterOpen(false);
        }}
        className="w-full flex items-center justify-center text-[10px] font-black text-gray-400 hover:text-brand-600 uppercase tracking-widest pt-4 transition-colors border-t border-gray-100 dark:border-slate-800 mt-4"
      >
        <X className="w-3 h-3 mr-2" /> Reset Filters
      </button>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-brand-600 dark:bg-brand-950">
        <Loader2 className="w-8 h-8 animate-spin text-white" />
      </div>
    );
  }

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-12 reveal-on-scroll">
      
      {/* Mobile-Only Search Bar */}
      <div className="lg:hidden mb-12">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-600" strokeWidth={1.5} />
          <input
            type="text"
            placeholder="Explore the product ecosystem..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-slate-900 border-2 border-brand-500/30 focus:border-brand-500 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold outline-none transition-all text-gray-900 dark:text-slate-100 shadow-xl"
          />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Desktop Sidebar */}
        <aside className="w-full lg:w-72 hidden lg:block flex-shrink-0 space-y-10">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800">
            <h2 className="text-xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">Refine Catalog</h2>
            <FiltersContent />
          </div>
        </aside>

        {/* Mobile Filter Toggle & Header */}
        <div className="lg:hidden flex items-center justify-between mb-6">
           <div className="flex-1">
              <h1 className="text-2xl font-black text-white tracking-tight">
                {selectedCategory === 'all' ? (searchQuery ? `Searching...` : 'All Products') : categories.find(c => c.id === selectedCategory)?.name}
              </h1>
              <p className="text-white font-medium text-xs opacity-90">{filteredProducts.length} curated items found</p>
           </div>
           <button 
             onClick={() => setIsFilterOpen(true)}
             className="flex items-center space-x-2 px-6 py-3 bg-white text-brand-600 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl active:scale-95 transition-all"
           >
             <SlidersHorizontal className="w-4 h-4" />
             <span>Filter</span>
           </button>
        </div>

        {/* Mobile Filter Drawer */}
        {isFilterOpen && (
          <div className="fixed inset-0 z-[100] lg:hidden animate-fade-in">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsFilterOpen(false)}></div>
            <div className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white dark:bg-slate-900 shadow-2xl p-8 animate-slide-in-right overflow-y-auto">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Filters</h2>
                <button onClick={() => setIsFilterOpen(false)} className="p-2 text-gray-400"><X className="w-6 h-6" /></button>
              </div>
              <FiltersContent />
            </div>
          </div>
        )}

        {/* Product Grid */}
        <main className="flex-1">
          <div className="mb-10 hidden lg:block">
            <h1 className="text-3xl font-black text-white tracking-tight">
              {selectedCategory === 'all' 
                ? (searchQuery ? `Searching for "${searchQuery}"` : 'All Products')
                : categories.find(c => c.id === selectedCategory)?.name}
            </h1>
            <p className="text-white font-medium text-sm opacity-90">{filteredProducts.length} curated items found</p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-8">
              {filteredProducts.map((product) => (
                <div key={product.id} className="reveal-on-scroll h-full">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-white dark:bg-slate-900 rounded-[2.5rem] border-2 border-dashed border-gray-100 dark:border-slate-800">
              <div className="bg-slate-50 dark:bg-slate-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-slate-200 dark:text-slate-700" strokeWidth={1.5} />
              </div>
              <p className="text-gray-400 dark:text-slate-500 text-xl font-bold">No results found.</p>
              <button 
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                  setPriceRange(100000);
                }}
                className="mt-4 text-brand-600 font-black hover:underline underline-offset-8"
              >
                Reset Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};