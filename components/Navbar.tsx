import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, Heart, Home, ShoppingBag, LogOut, Settings, LogIn, UserPlus } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Navbar: React.FC = () => {
  const { cart, wishlist, user, logout } = useShop();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  const NavLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
    <Link
      to={to}
      className={`px-3 py-1.5 md:px-4 md:py-2 rounded-xl text-xs md:text-[13px] font-black uppercase tracking-widest transition-all ${
        isActive(to)
          ? 'bg-white text-brand-600 shadow-sm'
          : 'text-white hover:text-white hover:bg-brand-700'
      }`}
      onClick={() => setIsMenuOpen(false)}
    >
      {children}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 bg-brand-600 shadow-lg border-b border-brand-500/30 theme-transition">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex items-center h-14 md:h-16 transition-all duration-300">
          
          {/* 1. Logo Section */}
          <div className="flex items-center flex-shrink-0 mr-4 md:mr-8">
            <Link to="/" className="flex items-center space-x-2 md:space-x-3 group">
              <div className="bg-white p-1.5 rounded-xl shadow-inner group-hover:scale-110 transition-transform duration-300">
                <img 
                  src={`https://api.iconify.design/solar:shop-2-bold.svg?color=%23023047`} 
                  alt="ShopNest Logo" 
                  className="h-6 w-6 md:h-7 md:w-7"
                />
              </div>
              <span className="text-[14px] md:text-xl font-black text-white tracking-tighter uppercase whitespace-nowrap">ShopNest</span>
            </Link>
          </div>

          {/* 2. Desktop Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-md mr-4">
            <form onSubmit={handleSearchSubmit} className="w-full group relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-600 z-10" strokeWidth={3} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/95 border border-transparent focus:border-brand-300 rounded-xl py-2 pl-10 pr-4 text-[13px] font-bold outline-none transition-all text-brand-600 placeholder:text-brand-400 shadow-sm focus:bg-white"
              />
            </form>
          </div>

          {/* 3. Desktop Navigation & Utilities */}
          <div className="hidden md:flex items-center ml-auto gap-4 lg:gap-6">
            <div className="flex items-center space-x-1 lg:space-x-2">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/shop">Shop</NavLink>
              
              {user ? (
                <NavLink to="/dashboard">Account</NavLink>
              ) : (
                <div className="flex items-center space-x-2 ml-2">
                  <Link 
                    to="/login" 
                    className="px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-[11px] font-black text-white uppercase tracking-widest hover:bg-white/20 transition-all active:scale-95"
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="px-4 py-2 bg-white text-brand-600 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-brand-50 transition-all shadow-md active:scale-95"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-1 border-l border-white/20 pl-4 lg:pl-6">
              <Link to="/wishlist" className="relative p-2 text-white hover:scale-110 transition-transform">
                <Heart className={`h-5 w-5 ${wishlist.length > 0 ? 'fill-white text-white' : ''}`} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-[8px] font-black leading-none text-brand-600 bg-white rounded-full shadow-sm">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              
              <Link to="/cart" className="relative p-2 text-white hover:scale-110 transition-transform">
                <ShoppingCart className="h-5 w-5" />
                {cart.length > 0 && (
                  <span className="absolute top-1 right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-[8px] font-black leading-none text-brand-600 bg-white rounded-full shadow-sm">
                    {cart.reduce((acc, item) => acc + item.quantity, 0)}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile Actions Container */}
          <div className="flex items-center md:hidden ml-auto space-x-1">
            <Link to="/wishlist" className="relative p-2 text-white">
              <Heart className={`h-5 w-5 ${wishlist.length > 0 ? 'fill-white text-white' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 inline-flex items-center justify-center px-1.5 py-0.5 text-[8px] font-black leading-none text-brand-600 bg-white rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="relative p-2 text-white">
              <ShoppingCart className="h-5 w-5" />
              {cart.length > 0 && (
                <span className="absolute top-0.5 right-0.5 inline-flex items-center justify-center px-1.5 py-0.5 text-[8px] font-black leading-none text-brand-600 bg-white rounded-full">
                  {cart.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-white focus:outline-none"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Side Drawer */}
      <div className={`fixed inset-0 z-[100] md:hidden transition-all duration-500 ${isMenuOpen ? 'visible' : 'invisible'}`}>
        <div 
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsMenuOpen(false)}
        />
        
        <div className={`absolute top-0 right-0 bottom-0 w-[85%] max-w-sm bg-brand-600 shadow-2xl transition-transform duration-500 transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
          <div className="p-6 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-2 rounded-xl">
                <img 
                  src='./logo.png'
                  alt="Logo" 
                  className="h-6 w-6"
                />
              </div>
              <span className="text-xl font-black text-white tracking-tighter uppercase">ShopNest</span>
            </div>
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="p-2 text-white hover:bg-white/10 rounded-xl transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-8 space-y-8 no-scrollbar">
            <form onSubmit={handleSearchSubmit} className="relative group mx-2">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-600" strokeWidth={3} />
              <input
                type="text"
                placeholder="Explore ecosystem..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border-none rounded-2xl py-3 pl-10 pr-4 text-sm font-bold outline-none text-brand-600 placeholder:text-brand-400"
              />
            </form>

            <div className="space-y-2">
              <p className="px-4 text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-4">Marketplace</p>
              <Link to="/" onClick={() => setIsMenuOpen(false)} className={`flex items-center px-4 py-4 rounded-2xl text-white font-black uppercase text-xs tracking-widest transition-all ${isActive('/') ? 'bg-white/20' : 'hover:bg-white/5'}`}>
                <Home className="w-5 h-5 mr-4 opacity-70" /> Home
              </Link>
              <Link to="/shop" onClick={() => setIsMenuOpen(false)} className={`flex items-center px-4 py-4 rounded-2xl text-white font-black uppercase text-xs tracking-widest transition-all ${isActive('/shop') ? 'bg-white/20' : 'hover:bg-white/5'}`}>
                <ShoppingBag className="w-5 h-5 mr-4 opacity-70" /> Catalog
              </Link>
            </div>

            <div className="space-y-2">
              <p className="px-4 text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-4">Account</p>
              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className={`flex items-center px-4 py-4 rounded-2xl text-white font-black uppercase text-xs tracking-widest transition-all ${isActive('/dashboard') ? 'bg-white/20' : 'hover:bg-white/5'}`}>
                    <Settings className="w-5 h-5 mr-4 opacity-70" /> Dashboard
                  </Link>
                  <button onClick={() => { logout(); setIsMenuOpen(false); }} className="w-full flex items-center px-4 py-4 rounded-2xl text-brand-200 font-black uppercase text-xs tracking-widest hover:bg-white/5 transition-all">
                    <LogOut className="w-5 h-5 mr-4 opacity-70" /> Sign Out
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-1 gap-3 px-2 pt-2">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="flex items-center justify-center px-6 py-5 bg-white/10 border border-white/20 rounded-3xl text-[11px] font-black text-white uppercase tracking-widest hover:bg-white/20 transition-all">
                    <LogIn className="w-4 h-4 mr-3" /> Login
                  </Link>
                  <Link to="/register" onClick={() => setIsMenuOpen(false)} className="flex items-center justify-center px-6 py-5 bg-white rounded-3xl text-[11px] font-black text-brand-600 uppercase tracking-widest shadow-xl hover:bg-brand-50 transition-all">
                    <UserPlus className="w-4 h-4 mr-3" /> Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
