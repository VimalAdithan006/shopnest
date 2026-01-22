import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, Tag, Loader2, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { getPublicUrl } from '../lib/supabase';

const HERO_SLIDES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80',
    title: <>Shop Smart. <br/>Shop Local. <br/><span className="text-brand-200">ShopNest.</span></>,
    subtitle: "Discover the best of Indian products delivered straight to your doorstep. From fashion to electronics, experience seamless shopping."
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80',
    title: <>Latest Trends <br/><span className="text-brand-200">Fashion & Style</span></>,
    subtitle: "Upgrade your wardrobe with our exclusive collection of ethnic and contemporary wear at unbeatable prices."
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80',
    title: <>Premium <br/><span className="text-brand-200">Electronics</span></>,
    subtitle: "Get the latest gadgets, smartphones, and accessories with manufacturer warranty and express delivery."
  }
];

export const Home: React.FC = () => {
  const { products, categories, loading } = useShop();
  const [currentSlide, setCurrentSlide] = useState(0);
  const collectionsRef = useRef<HTMLDivElement>(null);

  const trendingProducts = useMemo(() => {
    return products.filter(product => product.is_trending === true);
  }, [products]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const scrollToCollections = () => {
    collectionsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-600">
        <Loader2 className="w-8 h-8 animate-spin text-white" />
      </div>
    );
  }

  return (
    <div className="min-h-screen theme-transition bg-brand-600">
      <section className="relative bg-gray-900 text-white h-[85vh] min-h-[700px] flex items-center overflow-hidden">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <div className="absolute inset-0 bg-black/60 z-10"></div>
            <img 
              src={slide.image} 
              alt="Hero Background" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex items-center pb-12">
              <div className="max-w-[1600px] mx-auto px-4 sm:px-6 w-full">
                <div className={`max-w-3xl pl-4 md:pl-16 transition-all duration-700 delay-300 transform ${
                  index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}>
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight drop-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl text-gray-100 mb-10 leading-relaxed max-w-2xl drop-shadow-md">
                    {slide.subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-6">
                    <Link
                      to="/shop"
                      className="inline-flex items-center justify-center px-10 py-5 border border-transparent text-lg font-black rounded-full text-brand-600 bg-white hover:bg-brand-50 transition-transform hover:scale-105 shadow-xl"
                    >
                      Shop Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-colors hidden md:block">
          <ChevronLeft className="w-10 h-10" />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-colors hidden md:block">
          <ChevronRight className="w-10 h-10" />
        </button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center">
          <button onClick={scrollToCollections} className="flex flex-col items-center group animate-bounce focus:outline-none">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-2 group-hover:text-white transition-colors">Explore Ecosystem</span>
            <div className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 group-hover:bg-white/20 transition-all">
              <ChevronDown className="w-6 h-6 text-white" />
            </div>
          </button>
        </div>
      </section>

      <section ref={collectionsRef} className="py-20 bg-brand-600 reveal-on-scroll">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6">
          <div className="mb-12">
            <h2 className="text-4xl font-black text-white tracking-tighter uppercase">Collections</h2>
            <p className="text-brand-100 text-lg font-medium">Hand-picked selections for your lifestyle.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, index) => (
              <Link 
                key={cat.id} 
                to={`/shop?category=${cat.id}`} 
                className={`group relative rounded-3xl overflow-hidden aspect-[4/3] shadow-lg transition-transform hover:scale-[1.02] reveal-on-scroll reveal-delay-${(index + 1) * 100} border-2 border-white/10`}
              >
                <img
                  src={getPublicUrl(cat.image, 'categories')}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-brand-900/20 to-transparent flex flex-col justify-end p-6">
                  <span className="text-white font-black text-xl tracking-tight uppercase">{cat.name}</span>
                  <div className="h-1 w-0 bg-white group-hover:w-12 transition-all duration-300 mt-2"></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-700/30 reveal-on-scroll">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6">
          {/* Header Section: Adjusted for Mobile positioning */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-12 gap-4">
            <div>
              <h2 className="text-4xl font-black text-white tracking-tighter uppercase">Trending Now</h2>
              <p className="text-brand-100 mt-1 font-medium">Verified top-performing assets from the Nexus.</p>
              
              {/* Explore All button: Mobile only, directly under text */}
              <Link to="/shop" className="sm:hidden mt-4 inline-flex items-center text-white font-black uppercase tracking-widest text-xs hover:text-brand-200 transition-colors group">
                Explore All <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            {/* Explore All button: Desktop only, side-aligned */}
            <Link to="/shop" className="hidden sm:flex items-center text-white font-black uppercase tracking-widest text-xs hover:text-brand-200 transition-colors group self-end">
              Explore All <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          {trendingProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
              {trendingProducts.map((product, index) => (
                <div key={product.id} className={`reveal-on-scroll reveal-delay-${(index + 1) * 100} h-full`}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white/5 rounded-[2.5rem] border-2 border-dashed border-white/10">
              <Tag className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white font-black uppercase tracking-widest text-sm">No Trending Assets Identified</p>
              <p className="text-white/40 text-xs font-bold mt-2">Check back after the next logistical audit.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};