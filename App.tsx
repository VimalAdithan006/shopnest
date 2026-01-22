import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { Cart } from './pages/Cart';
import { Wishlist } from './pages/Wishlist';
import { Checkout } from './pages/Checkout';
import { Dashboard } from './pages/Dashboard';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ProductDetails } from './pages/ProductDetails';
import { OrderTracking } from './pages/OrderTracking';
import { Contact } from './pages/Contact';
import { PrivacyProtocol } from './pages/PrivacyProtocol';
import { TermsOfService } from './pages/TermsOfService';
import { ReturnPolicy } from './pages/ReturnPolicy';
import { ShopProvider, useShop } from './context/ShopContext';
import { CheckCircle, AlertCircle, Info, Package, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => (
  <footer className="bg-white dark:bg-slate-950 text-gray-900 dark:text-white pt-20 pb-12 border-t border-gray-100 dark:border-slate-900 reveal-on-scroll theme-transition">
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <Link to="/" className="flex items-center space-x-3 mb-6 group">
            <div className="bg-brand-600 p-2 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
              <img 
                src="./logo.png" 
                alt="Logo" 
                className="h-7 w-7"
              />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase text-gray-900 dark:text-white">ShopNest</span>
          </Link>
          <p className="text-gray-500 dark:text-slate-400 text-sm leading-relaxed max-w-xs">
            The premier digital destination for authentic Indian craftsmanship and global innovation. Elevating your lifestyle, one package at a time.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-6 text-brand-600 dark:text-brand-500">Navigation</h4>
          <ul className="space-y-4 text-sm font-bold text-gray-500 dark:text-slate-400">
            <li><Link to="/shop" className="hover:text-brand-600 transition-colors">Catalog Overview</Link></li>
            <li><Link to="/track-order" className="hover:text-brand-600 transition-colors">Track Shipment</Link></li>
            <li><Link to="/contact" className="hover:text-brand-600 transition-colors">Support Channels</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-6 text-brand-600 dark:text-brand-500">Legal Assets</h4>
          <ul className="space-y-4 text-sm font-bold text-gray-500 dark:text-slate-400">
            <li><Link to="/privacy" className="hover:text-brand-600 transition-colors">Privacy Protocol</Link></li>
            <li><Link to="/terms" className="hover:text-brand-600 transition-colors">Terms of Service</Link></li>
            <li><Link to="/returns" className="hover:text-brand-600 transition-colors">Return Policy</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-6 text-brand-600 dark:text-brand-500">Connect</h4>
          <ul className="space-y-4 text-sm font-bold text-gray-500 dark:text-slate-400">
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-brand-600" />
              <a href="tel:+919876543210" className="hover:text-brand-600 transition-colors">+91 98765 43210</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-brand-600" />
              <a href="mailto:support@shopnest.in" className="hover:text-brand-600 transition-colors">support@shopnest.in</a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-brand-600" />
              <span>Bangalore, Karnataka</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-100 dark:border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-slate-600">
          © {new Date().getFullYear()} ShopNest India Pvt Ltd. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

const NotificationToast = () => {
  const { notification } = useShop();
  if (!notification) return null;

  const typeStyles = {
    success: 'bg-emerald-500 border-emerald-400 dark:bg-emerald-600 dark:border-emerald-500',
    error: 'bg-rose-500 border-rose-400 dark:bg-rose-600 dark:border-rose-500',
    info: 'bg-brand-500 border-brand-400 dark:bg-brand-600 dark:border-brand-500'
  };

  const Icons = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info
  };

  const Icon = Icons[notification.type];

  return (
    <div className="fixed top-4 left-4 right-4 md:top-auto md:bottom-10 md:left-auto md:right-10 md:w-auto z-[100] animate-fade-in-down md:animate-fade-in-up">
      <div className={`${typeStyles[notification.type]} text-white px-6 py-4 md:px-8 md:py-5 rounded-[1.5rem] shadow-2xl border-2 flex items-center space-x-4 backdrop-blur-xl bg-opacity-95`}>
        <div className="bg-white/20 p-2 rounded-xl">
          <Icon className="w-5 h-5 md:w-6 md:h-6" />
        </div>
        <span className="font-black text-xs md:text-sm uppercase tracking-widest">{notification.message}</span>
      </div>
    </div>
  );
};

const ScrollHandler = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const observerCallback = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    };
    const observer = new IntersectionObserver(observerCallback, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    const observeElements = () => {
      const elements = document.querySelectorAll('.reveal-on-scroll:not(.is-visible)');
      elements.forEach((el) => observer.observe(el));
    };
    observeElements();
    const mutationObserver = new MutationObserver(() => observeElements());
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);
  return null;
};

const AppContent: React.FC = () => {
  return (
    <Router>
      <ScrollHandler />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <NotificationToast />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/track-order" element={<OrderTracking />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<PrivacyProtocol />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/returns" element={<ReturnPolicy />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

const App: React.FC = () => (
  <ShopProvider>
    <AppContent />
  </ShopProvider>
);

export default App;