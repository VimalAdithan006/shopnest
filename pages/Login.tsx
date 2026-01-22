import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Package, Loader2, Eye, EyeOff, ShieldCheck } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, user } = useShop();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectParam = searchParams.get('redirect') || '/dashboard';
  const redirect = redirectParam.startsWith('/') ? redirectParam : `/${redirectParam}`;

  useEffect(() => {
    if (user) navigate(redirect, { replace: true });
  }, [user, navigate, redirect]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) { setError("Please fill in all fields"); return; }
    setLoading(true); setError('');
    try { await login(email, password); } catch (err: any) {
      setError(err.message || 'Invalid email or password.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-600 px-4 py-12 relative overflow-hidden">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-[2.5rem] shadow-2xl relative z-10">
        <div className="text-center">
          <div className="mx-auto h-20 w-20 bg-brand-50 rounded-[1.5rem] flex items-center justify-center mb-6">
             <img src="./logo.png" alt="Logo" className="h-10 w-10" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 tracking-tight">Login</h2>
          <p className="mt-2 text-sm text-gray-500 font-bold uppercase tracking-widest">Welcome back to ShopNest</p>
        </div>
        
        <form className="mt-10 space-y-8" onSubmit={handleSubmit}>
          {error && <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-bold border border-red-100 flex items-center"><ShieldCheck className="w-5 h-5 mr-3 flex-shrink-0" /> {error}</div>}
          <div className="space-y-6">
            <input type="email" required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 p-4 outline-none focus:border-brand-500 font-bold text-gray-700" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
            <div className="relative">
              <input type={showPassword ? "text" : "password"} required className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 p-4 outline-none focus:border-brand-500 font-bold text-gray-700" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-5 bg-brand-600 text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-brand-700 transition-all shadow-xl disabled:opacity-50">
            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : 'Login Now'}
          </button>
          <div className="text-center pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-500 font-medium">New to ShopNest? <Link to={`/register${redirect !== '/dashboard' ? '?redirect=' + redirect : ''}`} className="font-bold text-brand-600 hover:underline">Create Account</Link></p>
          </div>
        </form>
      </div>
    </div>
  );
};