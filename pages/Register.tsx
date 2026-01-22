import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Package, Loader2, Eye, EyeOff, MapPin, ShieldCheck, User as UserIcon } from 'lucide-react';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register } = useShop();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    password: '',
    confirmPassword: ''
  });

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 10) setFormData({ ...formData, mobile: value });
  };

  const handlePincodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 6) setFormData({ ...formData, pincode: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.mobile.length !== 10) { setError("Mobile must be 10 digits"); return; }
    if (formData.password !== formData.confirmPassword) { setError("Passwords do not match"); return; }
    
    setLoading(true);
    setError('');
    try {
      await register(formData.email, formData.password, { 
        name: formData.name, 
        mobile: formData.mobile,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode
      });
      navigate('/login');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-600 px-4 py-20 relative overflow-hidden">
      <div className="max-w-2xl w-full space-y-10 bg-white p-10 sm:p-14 rounded-[3rem] shadow-2xl relative z-10">
        <div className="text-center">
          <div className="mx-auto h-20 w-20 bg-brand-50 rounded-[1.5rem] flex items-center justify-center mb-6">
             <img src="./logo.png" alt="Logo" className="h-10 w-10" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 tracking-tight">Register</h2>
          <p className="mt-2 text-sm text-gray-500 font-bold uppercase tracking-widest">Create your ShopNest account</p>
        </div>
        
        <form className="space-y-10" onSubmit={handleSubmit}>
          {error && <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-bold border border-red-100 flex items-center">
            <ShieldCheck className="w-5 h-5 mr-3 flex-shrink-0" /> {error}
          </div>}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pb-2 border-b">Account Info</h3>
              <input type="text" required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 p-4 outline-none focus:border-brand-500 font-bold text-sm" placeholder="Full Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              <input type="email" required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 p-4 outline-none focus:border-brand-500 font-bold text-sm" placeholder="Email Address" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-600 font-bold text-xs">+91</span>
                <input type="tel" required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 p-4 pl-12 outline-none focus:border-brand-500 font-bold text-sm" placeholder="Mobile Number" value={formData.mobile} onChange={handleMobileChange} pattern="[0-9]{10}" />
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pb-2 border-b">Address Info</h3>
              <textarea required rows={1} className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 p-4 outline-none focus:border-brand-500 font-bold text-sm" placeholder="Full Address" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 p-4 outline-none focus:border-brand-500 font-bold text-sm" placeholder="City" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
                <input type="text" required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 p-4 outline-none focus:border-brand-500 font-bold text-sm" placeholder="Pincode" value={formData.pincode} onChange={handlePincodeChange} pattern="[0-9]{6}" />
              </div>
              <input type="text" required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 p-4 outline-none focus:border-brand-500 font-bold text-sm" placeholder="State" value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t">
            <input type={showPassword ? "text" : "password"} required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 p-4 outline-none focus:border-brand-500 font-bold text-sm" placeholder="Password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
            <input type={showConfirmPassword ? "text" : "password"} required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 p-4 outline-none focus:border-brand-500 font-bold text-sm" placeholder="Confirm Password" value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} />
          </div>

          <button type="submit" disabled={loading} className="w-full py-5 bg-brand-600 text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-brand-700 transition-all shadow-xl disabled:opacity-50">
            {loading ? <Loader2 className="animate-spin h-6 w-6" /> : 'Register'}
          </button>
          
          <p className="text-center text-sm text-gray-500 font-medium">Already have an account? <Link to="/login" className="font-bold text-brand-600 hover:underline">Login</Link></p>
        </form>
      </div>
    </div>
  );
};