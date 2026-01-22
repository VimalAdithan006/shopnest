import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle, MessageSquare, Clock, Globe } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Contact: React.FC = () => {
  const { sendContactMessage } = useShop();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await sendContactMessage(formData);
      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: any) {
      setError('Logistics failure: Could not transmit message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 py-16 px-4 sm:px-6 lg:px-8 reveal-on-scroll transition-colors">
      <div className="max-w-[1600px] mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-gray-900 dark:text-white tracking-tight">Support ShopNest</h1>
          <p className="mt-4 text-xl text-gray-500 dark:text-slate-400 font-medium">Send your queries directly to our logistics HQ.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Information Channels */}
          <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-xl p-10 sm:p-14 border border-gray-100 dark:border-slate-800 flex flex-col theme-transition">
            <div>
              <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-10 tracking-tight">Access Channels</h2>
              
              <div className="space-y-12">
                <div className="flex items-start group">
                  <div className="bg-brand-50 dark:bg-brand-900/20 p-4 rounded-2xl text-brand-600 dark:text-brand-400 group-hover:scale-110 transition-transform">
                    <Mail className="h-7 w-7" />
                  </div>
                  <div className="ml-6">
                    <h3 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-widest text-[10px] mb-2 opacity-50">Direct Email</h3>
                    <p className="text-xl font-black text-gray-800 dark:text-slate-200">support@shopnest.in</p>
                    <p className="text-brand-600 dark:text-brand-400 font-bold text-sm">priority@shopnest.in</p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-2xl text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                    <Phone className="h-7 w-7" />
                  </div>
                  <div className="ml-6">
                    <h3 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-widest text-[10px] mb-2 opacity-50">Voice Link</h3>
                    <p className="text-xl font-black text-gray-800 dark:text-slate-200">+91 98765 43210</p>
                    <div className="flex items-center mt-1 text-slate-400 font-bold text-xs">
                      <Clock className="w-3.5 h-3.5 mr-2" />
                      <span>Mon - Sat, 09:00 - 21:00 IST</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                    <MapPin className="h-7 w-7" />
                  </div>
                  <div className="ml-6">
                    <h3 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-widest text-[10px] mb-2 opacity-50">Logistics HQ</h3>
                    <p className="text-xl font-black text-gray-800 dark:text-slate-200 leading-tight">
                      ShopNest Tech Park, ORR,<br />
                      Bangalore, KA 560103
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-2xl text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                    <Globe className="h-7 w-7" />
                  </div>
                  <div className="ml-6">
                    <h3 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-widest text-[10px] mb-2 opacity-50">Global Presence</h3>
                    <p className="text-xl font-black text-gray-800 dark:text-slate-200">Available across 28 States</p>
                    <p className="text-slate-400 font-bold text-xs uppercase tracking-tighter">19,000+ PIN Codes Serviced</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-10 border-t border-gray-100 dark:border-slate-800">
               <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl">
                  <p className="text-xs font-bold text-gray-500 dark:text-slate-400 leading-relaxed italic">
                    "Our goal is 100% logistical transparency. Every query transmitted via this portal is assigned a unique ticket ID within our Django Admin Nexus."
                  </p>
               </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-xl p-10 sm:p-14 border border-gray-100 dark:border-slate-800 theme-transition">
            <div className="flex items-center space-x-4 mb-10">
              <div className="bg-brand-600 p-2 rounded-xl">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight uppercase">Contact Us</h2>
            </div>
            
            {success ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-fade-in">
                <div className="bg-emerald-50 dark:bg-emerald-900/20 p-8 rounded-[2rem] mb-8">
                  <CheckCircle className="h-16 w-16 text-emerald-500" />
                </div>
                <h3 className="text-3xl font-black text-gray-900 dark:text-white">Contact Message</h3>
                <p className="text-gray-500 dark:text-slate-400 mt-2 font-medium">Our responders will acknowledge via your provided email shortly.</p>
                <button onClick={() => setSuccess(false)} className="mt-8 text-brand-600 dark:text-brand-400 font-black uppercase tracking-widest text-xs hover:underline underline-offset-8">Send New Message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {error && <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-2xl text-xs font-black border border-red-100 dark:border-red-900/30 animate-shake">{error}</div>}
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-3">Origin Identity</label>
                    <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full rounded-2xl border-2 border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 p-4 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all font-bold text-gray-700 dark:text-slate-200" placeholder="Your Name" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-3">Contact Path</label>
                    <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full rounded-2xl border-2 border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 p-4 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all font-bold text-gray-700 dark:text-slate-200" placeholder="Email Address" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-3">Subject Protocol</label>
                  <input type="text" required value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} className="w-full rounded-2xl border-2 border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 p-4 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all font-bold text-gray-700 dark:text-slate-200" placeholder="e.g. Order Status, Bulk Query" />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-3">Message Content</label>
                  <textarea required rows={6} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full rounded-2xl border-2 border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 p-4 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all font-bold text-gray-700 dark:text-slate-200 resize-none" placeholder="Provide full details for faster resolution..." />
                </div>

                <button type="submit" disabled={loading} className="w-full py-5 bg-brand-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-brand-700 transition-all shadow-2xl shadow-brand-500/20 flex justify-center items-center disabled:opacity-50 active:scale-[0.98]">
                  {loading ? <Loader2 className="animate-spin h-6 w-6 mr-3" /> : <Send className="w-6 h-6 mr-3" />}
                  Sent Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};