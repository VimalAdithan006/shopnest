import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { getPublicUrl } from '../lib/supabase';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, getCartTotal, user } = useShop();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      navigate('/login?redirect=checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-6 px-4">
        <div className="bg-white/10 p-8 rounded-full backdrop-blur-sm border border-white/20">
          <ShoppingBag className="w-16 h-16 sm:w-20 sm:h-20 text-white" />
        </div>
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Your Cart is Empty</h2>
          <p className="text-white/80 mt-2 text-base sm:text-lg font-medium">Looks like you haven't added anything yet.</p>
        </div>
        <Link to="/shop" className="w-full sm:w-auto text-center px-10 py-4 bg-white text-brand-600 rounded-2xl font-bold uppercase tracking-widest hover:bg-brand-50 transition-all shadow-xl">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 sm:py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-10 tracking-tight">My Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-8 sm:gap-12">
        {/* Cart Items */}
        <div className="flex-1 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white p-5 sm:p-6 rounded-3xl shadow-xl border border-white flex flex-col sm:flex-row items-center gap-6 sm:gap-8 hover:scale-[1.01] transition-transform group animate-fade-in">
              <Link to={`/product/${item.id}`} className="w-full sm:w-32 h-48 sm:h-32 flex-shrink-0 bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 p-3">
                <img src={getPublicUrl(item.image)} alt={item.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" />
              </Link>
              
              <div className="flex-1 min-w-0 w-full text-center sm:text-left">
                <span className="text-[9px] font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-2 py-0.5 rounded-full mb-2 inline-block">
                  {item.category}
                </span>
                <Link to={`/product/${item.id}`}>
                  <h3 className="font-bold text-gray-900 text-lg sm:text-xl line-clamp-2 leading-tight mb-2 group-hover:text-brand-600 transition-colors">
                    {item.name}
                  </h3>
                </Link>
                <p className="font-bold text-xl text-gray-900">₹{item.price.toLocaleString('en-IN')}</p>
              </div>

              <div className="flex items-center justify-between w-full sm:w-auto gap-4 mt-4 sm:mt-0">
                <div className="flex items-center bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden h-14 sm:h-auto">
                  <button 
                    onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                    className="p-4 hover:bg-slate-200 text-gray-600 transition-colors disabled:opacity-30"
                    disabled={item.quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-5 font-bold text-gray-900 text-lg">{item.quantity}</span>
                  <button 
                    onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                    className="p-4 hover:bg-slate-200 text-gray-600 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="h-14 sm:h-auto aspect-square sm:aspect-auto p-4 text-red-500 hover:text-white hover:bg-red-500 bg-red-50 rounded-2xl transition-all border border-red-100 active:scale-95"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
          
          <Link to="/shop" className="inline-flex items-center text-white font-bold uppercase tracking-widest text-[10px] sm:text-xs mt-6 hover:text-brand-100 transition-colors group">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-96">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-white sticky top-24">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 tracking-tight">Price Details</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-400 font-bold uppercase tracking-widest text-[10px]">
                <span>Total Items</span>
                <span className="text-gray-900">{cart.reduce((a, b) => a + b.quantity, 0)}</span>
              </div>
              <div className="flex justify-between text-gray-400 font-bold uppercase tracking-widest text-[10px]">
                <span>Delivery Charges</span>
                <span className="text-emerald-600">FREE</span>
              </div>
              <div className="border-t border-slate-100 pt-6 flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total Amount</span>
                <span className="text-3xl font-bold text-brand-600">₹{getCartTotal().toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-5 bg-brand-600 text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-brand-700 transition-all shadow-2xl shadow-brand-500/20 active:scale-95"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};