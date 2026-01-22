import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowLeft, Trash2, ShoppingCart, Zap } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';
import { getPublicUrl } from '../lib/supabase';

export const Wishlist: React.FC = () => {
  const { wishlist, products, toggleWishlist, user, addToCart, showNotification } = useShop();
  const navigate = useNavigate();

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  const handleBuyNow = async (product: Product) => {
    if (!user) {
      showNotification("Please login first", 'info');
      navigate(`/login?redirect=/wishlist`);
      return;
    }
    
    // Add to cart first
    addToCart(product);
    
    // Then remove from wishlist
    await toggleWishlist(product.id);
    
    showNotification(`${product.name} moved to cart!`, 'success');
  };

  const handleMoveAllToCart = async () => {
    if (!user) {
      showNotification("Please login first", 'info');
      navigate(`/login?redirect=/wishlist`);
      return;
    }
    
    if (wishlistProducts.length === 0) return;

    for (const product of wishlistProducts) {
      addToCart(product);
      await toggleWishlist(product.id);
    }
    
    showNotification(`Everything moved to cart!`, 'success');
    navigate('/cart');
  };

  const handleRemove = (productId: number) => {
    toggleWishlist(productId);
  };

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-6 px-4">
        <div className="bg-white/10 p-8 rounded-full backdrop-blur-sm border border-white/20">
          <Heart className="w-16 h-16 sm:w-20 sm:h-20 text-white" />
        </div>
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Login Required</h2>
          <p className="text-white/80 mt-2 text-base sm:text-lg font-medium">Please login to see your saved items.</p>
        </div>
        <Link to="/login?redirect=/wishlist" className="w-full sm:w-auto text-center px-10 py-4 bg-white text-brand-600 rounded-2xl font-bold uppercase tracking-widest hover:bg-brand-50 transition-all shadow-xl">
          Login Now
        </Link>
      </div>
    );
  }

  if (wishlistProducts.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-6 px-4">
        <div className="bg-white/10 p-8 rounded-full backdrop-blur-sm border border-white/20">
          <Heart className="w-16 h-16 sm:w-20 sm:h-20 text-white" />
        </div>
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Wishlist is Empty</h2>
          <p className="text-white/80 mt-2 text-base sm:text-lg font-medium">You haven't saved any items yet.</p>
        </div>
        <Link to="/shop" className="w-full sm:w-auto text-center px-10 py-4 bg-white text-brand-600 rounded-2xl font-bold uppercase tracking-widest hover:bg-brand-50 transition-all shadow-xl">
          Go Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12 reveal-on-scroll">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Saved Items</h1>
          <p className="text-white/80 mt-1 font-medium">{wishlistProducts.length} items saved in your list.</p>
        </div>
        <Link to="/shop" className="inline-flex items-center text-white font-bold uppercase tracking-widest text-[10px] sm:text-xs hover:text-brand-100 transition-colors group">
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Shop
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:gap-4">
        {wishlistProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-[2rem] p-6 shadow-2xl border border-white flex flex-col sm:flex-row items-center gap-6 sm:gap-10 hover:scale-[1.01] transition-transform animate-fade-in group relative">
            
            <Link to={`/product/${product.id}`} className="w-full sm:w-40 h-56 sm:h-40 flex-shrink-0 bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 p-4">
              <img src={getPublicUrl(product.image)} alt={product.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" />
            </Link>
            
            <div className="flex-1 min-w-0 w-full flex flex-col items-center sm:items-start text-center sm:text-left">
              <div className="inline-block bg-brand-50 px-3 py-1 rounded-lg mb-3">
                <span className="text-[10px] font-bold text-brand-600 uppercase tracking-[0.2em]">{product.category}</span>
              </div>
              <Link to={`/product/${product.id}`} className="w-full block">
                <h3 className="font-bold text-gray-900 text-lg sm:text-2xl line-clamp-2 leading-tight mb-2 group-hover:text-brand-600 transition-colors">
                  {product.name}
                </h3>
              </Link>
              <div className="flex items-center justify-center sm:justify-start space-x-4">
                <span className="font-bold text-2xl sm:text-3xl text-gray-900">₹{product.price.toLocaleString('en-IN')}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-base sm:text-lg text-gray-400 line-through font-bold">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto mt-2 sm:mt-0">
              <button 
                onClick={() => handleBuyNow(product)}
                className="flex-1 sm:flex-none h-20 sm:h-20 px-8 py-5 bg-brand-600 text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-brand-700 transition-all shadow-xl shadow-brand-600/30 flex items-center justify-center whitespace-nowrap active:scale-95"
              >
                <ShoppingCart className="w-6 h-6 mr-3" /> Buy Now
              </button>
              <button 
                onClick={() => handleRemove(product.id)}
                className="h-20 sm:h-20 aspect-square sm:aspect-auto p-5 text-red-500 hover:text-white hover:bg-red-500 bg-red-50 rounded-2xl transition-all border border-red-100 flex items-center justify-center active:scale-95"
              >
                <Trash2 className="w-6 h-6" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-white/10 p-8 sm:p-12 rounded-[3rem] border border-white/20 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-10">
         <div className="flex items-center space-x-8 text-center sm:text-left">
            <div className="hidden sm:flex p-5 bg-white rounded-3xl shadow-2xl">
               <ShoppingBag className="w-12 h-12 text-brand-600" />
            </div>
            <div>
               <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Move Everything</h3>
               <p className="text-white/80 font-medium text-lg">Add all saved items to your cart at once?</p>
            </div>
         </div>
         <button 
            onClick={handleMoveAllToCart}
            className="w-full sm:w-auto px-12 py-6 bg-white text-brand-600 rounded-2xl font-bold uppercase tracking-widest hover:bg-brand-50 transition-all shadow-2xl flex items-center justify-center active:scale-95 text-lg"
         >
            <Zap className="w-6 h-6 mr-3" /> Move All to Cart
         </button>
      </div>
    </div>
  );
};