import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Loader2, CheckCircle, ShieldCheck, MapPin, CreditCard, Edit2, Save, X } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cart, getCartTotal, placeOrder, user, showNotification } = useShop();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [isEditingAddress, setIsEditingAddress] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    address: user?.address || '',
    city: user?.city || '',
    state: user?.state || '',
    pincode: user?.pincode || '',
    paymentMethod: 'COD' as 'COD' | 'UPI',
  });

  // Sync with user profile if it loads late
  useEffect(() => {
    if (user && !formData.address) {
      setFormData(prev => ({
        ...prev,
        name: user.name,
        address: user.address || '',
        city: user.city || '',
        state: user.state || '',
        pincode: user.pincode || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    if (cart.length === 0 && !success) {
      navigate('/shop');
    }
  }, [cart, navigate, success]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.address || !formData.city || !formData.pincode) {
      showNotification("Please provide a complete delivery address", "error");
      setIsEditingAddress(true);
      return;
    }

    setLoading(true);
    setError('');

    try {
      await placeOrder({
        totalAmount: getCartTotal(),
        paymentMethod: formData.paymentMethod,
        deliveryAddress: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
      });
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2500);
    } catch (err: any) {
      setError(err.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-950">
        <div className="text-center p-12 bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-slate-800 max-w-md w-full animate-fade-in">
          <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-[2rem] bg-emerald-50 dark:bg-emerald-900/20 mb-6">
            <CheckCircle className="h-12 w-12 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">Order Confirmed!</h2>
          <p className="text-gray-500 dark:text-slate-400 font-medium">Navigating to your dashboard summary...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 reveal-on-scroll">
      <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-8 tracking-tight">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Address Section */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-slate-800 transition-all">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="bg-brand-50 dark:bg-brand-950/30 p-2 rounded-lg">
                  <MapPin className="w-5 h-5 text-brand-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Delivery Address</h2>
              </div>
              {!isEditingAddress && (
                <button 
                  onClick={() => setIsEditingAddress(true)}
                  className="text-brand-600 dark:text-brand-400 text-sm font-black uppercase tracking-widest hover:underline flex items-center"
                >
                  <Edit2 className="w-3.5 h-3.5 mr-1.5" /> Change
                </button>
              )}
            </div>
            
            {error && <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl text-sm font-bold border border-red-100 dark:border-red-900/30 mb-6">{error}</div>}
            
            {isEditingAddress ? (
              <div className="space-y-6 animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2">Recipient Name</label>
                    <input 
                      type="text" 
                      value={formData.name} 
                      onChange={(e) => setFormData({...formData, name: e.target.value})} 
                      className="w-full rounded-xl border-2 border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 p-4 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all font-bold text-gray-700 dark:text-slate-200" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2">Pincode</label>
                    <input 
                      type="text" 
                      pattern="[0-9]{6}" 
                      value={formData.pincode} 
                      onChange={(e) => setFormData({...formData, pincode: e.target.value})} 
                      className="w-full rounded-xl border-2 border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 p-4 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all font-bold text-gray-700 dark:text-slate-200" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2">Full Address</label>
                  <textarea 
                    rows={2} 
                    value={formData.address} 
                    onChange={(e) => setFormData({...formData, address: e.target.value})} 
                    placeholder="House No, Building Name, Road, Area..."
                    className="w-full rounded-xl border-2 border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 p-4 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all font-bold text-gray-700 dark:text-slate-200" 
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2">City</label>
                    <input 
                      type="text" 
                      value={formData.city} 
                      onChange={(e) => setFormData({...formData, city: e.target.value})} 
                      className="w-full rounded-xl border-2 border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 p-4 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all font-bold text-gray-700 dark:text-slate-200" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2">State</label>
                    <input 
                      type="text" 
                      value={formData.state} 
                      onChange={(e) => setFormData({...formData, state: e.target.value})} 
                      className="w-full rounded-xl border-2 border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 p-4 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all font-bold text-gray-700 dark:text-slate-200" 
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={() => setIsEditingAddress(false)}
                    className="flex-1 py-3 bg-brand-600 text-white rounded-xl font-black uppercase tracking-widest hover:bg-brand-700 transition-all flex items-center justify-center"
                  >
                    <Save className="w-4 h-4 mr-2" /> Save & Use
                  </button>
                  <button 
                    onClick={() => setIsEditingAddress(false)}
                    className="px-6 py-3 bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400 rounded-xl font-black uppercase tracking-widest hover:bg-gray-200 dark:hover:bg-slate-700 transition-all flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-800 animate-fade-in">
                {formData.address ? (
                  <div className="flex flex-col">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="font-bold text-gray-900 dark:text-white text-lg">{formData.name}</span>
                      <span className="bg-slate-200 dark:bg-slate-700 text-[10px] px-1.5 py-0.5 rounded font-black text-slate-600 dark:text-slate-400 uppercase tracking-tighter">Default</span>
                    </div>
                    <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
                      {formData.address}, {formData.city}, {formData.state} - <span className="font-bold text-gray-900 dark:text-slate-300">{formData.pincode}</span>
                    </p>
                    <p className="mt-4 text-xs font-bold text-gray-400 dark:text-slate-500 flex items-center">
                      <CheckCircle className="w-3.5 h-3.5 mr-1.5 text-emerald-500" /> Dispatching to this location
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-gray-400 dark:text-slate-600 font-bold italic">No address provided.</p>
                    <button 
                      onClick={() => setIsEditingAddress(true)}
                      className="mt-3 text-brand-600 font-black hover:underline"
                    >
                      + Add Delivery Address
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Payment Section */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-slate-800 transition-all">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-brand-50 dark:bg-brand-950/30 p-2 rounded-lg">
                <CreditCard className="w-5 h-5 text-brand-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Payment Options</h2>
            </div>
            
            <div className="space-y-3">
              <label className={`flex items-center justify-between p-5 rounded-xl cursor-pointer transition-all border-2 ${
                formData.paymentMethod === 'COD' ? 'bg-brand-50 dark:bg-brand-950/20 border-brand-500' : 'bg-white dark:bg-slate-900 border-slate-50 dark:border-slate-800'
              }`}>
                <div className="flex items-center space-x-4">
                  <input type="radio" checked={formData.paymentMethod === 'COD'} onChange={() => setFormData({...formData, paymentMethod: 'COD'})} className="h-5 w-5 accent-brand-600" />
                  <div>
                    <span className="block font-bold text-gray-900 dark:text-white">Cash on Delivery</span>
                    <span className="text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest">Pay at your doorstep</span>
                  </div>
                </div>
                <ShieldCheck className={`w-6 h-6 ${formData.paymentMethod === 'COD' ? 'text-brand-600' : 'text-slate-200 dark:text-slate-800'}`} />
              </label>
              
              <label className={`flex items-center justify-between p-5 rounded-xl opacity-50 cursor-not-allowed border-2 border-slate-50 dark:border-slate-800 bg-gray-50 dark:bg-slate-950/30`}>
                <div className="flex items-center space-x-4">
                  <input type="radio" disabled className="h-5 w-5" />
                  <div>
                    <span className="block font-bold text-gray-400 dark:text-slate-600">UPI / Cards</span>
                    <span className="text-[10px] font-black text-gray-400 dark:text-slate-600 uppercase tracking-widest">Temporarily Disabled</span>
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Sidebar: Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-slate-900 dark:bg-slate-900 p-8 rounded-xl shadow-2xl border border-slate-800 sticky top-24">
            <h2 className="text-xl font-black text-white mb-6 tracking-tight">Price Details</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-slate-400 text-xs font-bold uppercase tracking-widest">
                <span>Cart total</span>
                <span className="text-white">₹{getCartTotal().toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-400 text-xs font-bold uppercase tracking-widest">
                <span>Shipping</span>
                <span className="text-emerald-400 font-black">FREE</span>
              </div>
              <div className="border-t border-slate-800 pt-5 flex justify-between items-center">
                <span className="text-lg font-black text-white">Total</span>
                <span className="text-3xl font-black text-brand-500">₹{getCartTotal().toLocaleString('en-IN')}</span>
              </div>
            </div>
            
            <div className="mb-8 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Items ({cart.length})</p>
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center mb-3">
                  <span className="text-xs text-slate-300 truncate max-w-[140px]">{item.name}</span>
                  <span className="text-xs text-slate-500 font-bold">x{item.quantity}</span>
                </div>
              ))}
            </div>
            
            <button 
              onClick={handleSubmit} 
              disabled={loading} 
              className="w-full py-4 bg-brand-600 text-white rounded-xl font-black uppercase tracking-widest hover:bg-brand-700 transition-all flex justify-center items-center disabled:opacity-50 shadow-xl shadow-brand-600/10 active:scale-95"
            >
              {loading ? <Loader2 className="animate-spin h-5 w-5 mr-3" /> : 'Confirm Order'}
            </button>
            <div className="flex items-center justify-center mt-6 text-[10px] font-black uppercase tracking-widest text-slate-500 space-x-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Safe & Secure Payments</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};