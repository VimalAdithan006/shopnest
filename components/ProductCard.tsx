import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { getPublicUrl } from '../lib/supabase';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, showNotification, user, toggleWishlist, isInWishlist } = useShop();
  const navigate = useNavigate();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      showNotification("Please login to add items to your cart", 'info');
      navigate(`/login?redirect=/shop`);
      return;
    }
    addToCart(product);
    showNotification(`${product.name} added to cart!`, 'success');
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product.id);
  };

  const isLiked = isInWishlist(product.id);

  return (
    <div className="group bg-white dark:bg-slate-900 rounded-2xl shadow-sm hover:shadow-xl dark:shadow-slate-900/40 transition-all duration-500 border border-gray-100 dark:border-slate-800 overflow-hidden flex flex-col h-full theme-transition">
      <Link to={`/product/${product.id}`} className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-slate-800">
        <img
          src={getPublicUrl(product.image)}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
        />
        {product.originalPrice && product.originalPrice > product.price && (
          <span className="absolute top-2 left-2 bg-brand-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded shadow-lg uppercase tracking-wider z-10">
            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
          </span>
        )}
        <button 
          onClick={handleWishlist}
          className="absolute top-2 right-2 p-1.5 bg-white/90 dark:bg-slate-800/90 rounded-full shadow-md hover:scale-110 transition-all z-10 border border-brand-500"
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-brand-600 text-brand-600' : 'text-brand-500'}`} strokeWidth={isLiked ? 3 : 2} />
        </button>
      </Link>

      <div className="p-3 sm:p-5 flex flex-col flex-grow">
        <div className="flex items-center space-x-1 mb-1">
          <Star className="w-3 h-3 text-amber-400 fill-current" />
          <span className="text-[10px] text-gray-500 dark:text-slate-400 font-bold uppercase tracking-tighter">
            {product.rating} <span className="text-gray-300 dark:text-slate-600 ml-1">({product.reviews})</span>
          </span>
        </div>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-slate-100 line-clamp-2 mb-1 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-[9px] text-gray-400 dark:text-slate-500 font-black uppercase tracking-widest mb-2">{product.category}</p>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm sm:text-xl font-black text-gray-900 dark:text-white">₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[10px] text-gray-400 dark:text-slate-500 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
            )}
          </div>
          
          <button
            onClick={handleAddToCart}
            className="p-2 sm:p-3 rounded-xl bg-brand-50 dark:bg-slate-800 text-brand-600 dark:text-brand-400 hover:bg-brand-600 dark:hover:bg-brand-500 hover:text-white transition-all shadow-sm active:scale-95"
            title="Add to Cart"
          >
            <ShoppingCart className="w-4 h-4 sm:w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};