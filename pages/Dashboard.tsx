import React, { useState, useEffect, useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { Package, User as UserIcon, LogOut, Clock, MapPin, Truck, Save, Loader2, Edit3, ChevronRight, LayoutDashboard, Settings, ShoppingBag, CheckCircle2, AlertCircle, Search, ChevronDown, CheckCircle, XCircle } from 'lucide-react';
import { Navigate, Link } from 'react-router-dom';
import { getPublicUrl } from '../lib/supabase';

export const Dashboard: React.FC = () => {
  const { user, orders, logout, updateProfile, loading } = useShop();
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'profile'>('overview');
  const [isSaving, setIsSaving] = useState(false);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [orderSearchTerm, setOrderSearchTerm] = useState('');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  const [profileData, setProfileData] = useState({ address: '', city: '', state: '', pincode: '' });

  useEffect(() => {
    if (user) {
      setProfileData({
        address: user.address || '',
        city: user.city || '',
        state: user.state || '',
        pincode: user.pincode || ''
      });
    }
  }, [user]);

  const filteredOrders = useMemo(() => {
    if (!orderSearchTerm.trim()) return orders;
    return orders.filter(order => 
      order.items.some(item => 
        item.name.toLowerCase().includes(orderSearchTerm.toLowerCase())
      ) || order.id.toLowerCase().includes(orderSearchTerm.toLowerCase())
    );
  }, [orders, orderSearchTerm]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-600">
        <Loader2 className="w-8 h-8 animate-spin text-white" />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" />;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateProfile(profileData);
      setIsEditingAddress(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const getStatusStep = (status: string) => {
    switch (status) {
      case 'Pending': return 1;
      case 'Confirmed': return 2;
      case 'Shipped': return 3;
      case 'Delivered': return 4;
      case 'Cancelled': return 0;
      default: return 1;
    }
  };

  const steps = [
    { label: 'Placed', icon: Clock },
    { label: 'Confirmed', icon: CheckCircle2 },
    { label: 'Shipped', icon: Truck },
    { label: 'Delivered', icon: Package }
  ];

  const NavItem = ({ id, icon: Icon, label }: { id: typeof activeTab, icon: any, label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center px-4 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-widest transition-all duration-300 ${
        activeTab === id 
          ? 'bg-brand-600 text-white shadow-lg scale-105' 
          : 'bg-white text-gray-600 hover:bg-brand-50 hover:text-brand-600'
      }`}
    >
      <Icon className={`w-4 h-4 sm:mr-3 ${activeTab === id ? 'text-white' : 'text-gray-400'}`} />
      <span className="ml-2 sm:ml-0">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-brand-600 py-6 sm:py-10 px-4 sm:px-6">
      <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row gap-6">
        
        {/* SIDEBAR */}
        <aside className="w-full lg:w-80 flex-shrink-0">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
            <div className="p-6 sm:p-8 bg-brand-600 text-white relative">
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-3 rounded-2xl border border-white/30 backdrop-blur-md">
                  <UserIcon className="h-8 w-8 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-brand-100 text-[10px] font-bold uppercase tracking-widest">My Account</p>
                  <p className="text-xl font-bold truncate">{user.name}</p>
                </div>
              </div>
            </div>
            
            <nav className="p-4 sm:p-6 space-y-2 flex lg:flex-col overflow-x-auto no-scrollbar gap-2 lg:gap-0">
              <NavItem id="overview" icon={LayoutDashboard} label="Home" />
              <NavItem id="orders" icon={ShoppingBag} label="My Orders" />
              <NavItem id="profile" icon={Settings} label="My Profile" />
              <div className="hidden lg:block pt-4 mt-4 border-t border-gray-100">
                <button onClick={logout} className="w-full flex items-center px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-brand-600 hover:bg-brand-50 transition-all">
                  <LogOut className="w-4 h-4 mr-3" /> Logout
                </button>
              </div>
            </nav>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0">
          <div className="bg-white rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl p-5 sm:p-10 min-h-[600px] text-gray-900">
            
            {activeTab === 'overview' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">Welcome, {user.name.split(' ')[0]}!</h1>
                  <p className="text-gray-500 font-medium">Here is a quick look at your account.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-brand-50 p-6 rounded-3xl border border-brand-100 shadow-sm">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Orders</p>
                    <p className="text-3xl font-bold text-brand-600">{orders.length}</p>
                  </div>
                  <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 shadow-sm">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Money Spent</p>
                    <p className="text-3xl font-bold text-emerald-600">₹{orders.reduce((a, b) => a + b.totalAmount, 0).toLocaleString('en-IN')}</p>
                  </div>
                  <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 shadow-sm">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Current Orders</p>
                    <p className="text-3xl font-bold text-amber-600">{orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length}</p>
                  </div>
                </div>

                <div className="pt-6">
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-4 px-2">Recently Ordered Items</h3>
                  {orders.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {orders.slice(0, 4).map((order) => (
                        <div key={order.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="bg-white p-2.5 rounded-xl shadow-sm"><Package className="w-5 h-5 text-brand-600" /></div>
                            <div>
                              <p className="font-bold text-xs uppercase">Order #{order.id.slice(0, 8)}</p>
                              <p className="text-[9px] text-gray-400 font-bold uppercase">{new Date(order.date).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <span className={`text-[9px] font-bold uppercase px-2 py-1 rounded ${order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' : 'bg-brand-100 text-brand-600'}`}>{order.status}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-20 text-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                      <p className="text-gray-400 font-bold">No orders found.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">Order History</h1>
                    <p className="text-gray-500 font-medium">List of all your purchases.</p>
                  </div>
                  
                  <div className="relative group w-full sm:w-72">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-600" />
                    <input 
                      type="text" 
                      placeholder="Search by product name..." 
                      value={orderSearchTerm}
                      onChange={(e) => setOrderSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
                    />
                  </div>
                </div>

                {filteredOrders.length > 0 ? (
                  <div className="space-y-4">
                    {filteredOrders.map((order) => {
                      const isExpanded = expandedOrderId === order.id;
                      const currentStep = getStatusStep(order.status);
                      
                      return (
                        <div key={order.id} className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all">
                          <div 
                            className="p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 cursor-pointer"
                            onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                          >
                            <div className="flex items-center gap-4">
                              <div className="p-3 bg-brand-50 rounded-2xl"><Package className="w-6 h-6 text-brand-600" /></div>
                              <div>
                                <p className="font-bold text-sm uppercase tracking-tighter">Order #{order.id.slice(0, 12)}</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{new Date(order.date).toLocaleString()}</p>
                              </div>
                            </div>
                            <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                              <div className="text-right">
                                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Total Price</p>
                                <p className="text-base font-bold text-brand-600">₹{order.totalAmount.toLocaleString('en-IN')}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-lg ${order.status === 'Cancelled' ? 'bg-red-100 text-red-600' : 'bg-brand-600 text-white'}`}>
                                  {order.status}
                                </span>
                                <ChevronDown className={`w-5 h-5 text-gray-300 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                              </div>
                            </div>
                          </div>

                          {isExpanded && (
                            <div className="px-5 sm:px-8 pb-8 pt-4 border-t border-slate-50 bg-slate-50/50 animate-slide-in-down">
                              <div className="mb-8">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-6">Delivery Progress</p>
                                {order.status === 'Cancelled' ? (
                                  <div className="flex items-center text-red-600 space-x-2 bg-red-50 p-4 rounded-2xl border border-red-100">
                                    <XCircle className="w-5 h-5" />
                                    <span className="font-bold uppercase text-xs">Order Cancelled</span>
                                  </div>
                                ) : (
                                  <div className="relative flex items-center justify-between px-2 sm:px-6">
                                    <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
                                    <div className="absolute top-1/2 left-0 h-0.5 bg-brand-500 -translate-y-1/2 z-0 transition-all duration-700" style={{ width: `${((currentStep - 1) / 3) * 100}%` }}></div>
                                    
                                    {steps.map((step, idx) => {
                                      const StepIcon = step.icon;
                                      const active = idx + 1 <= currentStep;
                                      return (
                                        <div key={idx} className="relative z-10 flex flex-col items-center">
                                          <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 transition-all ${active ? 'bg-brand-600 border-brand-100 text-white shadow-lg' : 'bg-white border-slate-200 text-slate-300'}`}>
                                            <StepIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                                          </div>
                                          <span className={`absolute -bottom-6 text-[8px] sm:text-[10px] font-bold uppercase tracking-tighter whitespace-nowrap ${active ? 'text-brand-600' : 'text-gray-300'}`}>{step.label}</span>
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>

                              <div className="mt-12 space-y-4">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Ordered Items (Click to view)</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  {order.items.map((item, idx) => (
                                    <Link key={idx} to={`/product/${item.id}`} className="flex items-center space-x-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:border-brand-500 hover:shadow-md transition-all group">
                                      <div className="w-14 h-14 flex-shrink-0 rounded-xl overflow-hidden border border-slate-50 bg-slate-50 p-1">
                                        <img src={getPublicUrl(item.image)} alt={item.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform" />
                                      </div>
                                      <div className="min-w-0 flex-1">
                                        <p className="text-xs font-bold text-gray-900 line-clamp-1 group-hover:text-brand-600 transition-colors uppercase tracking-tight">{item.name}</p>
                                        <div className="flex items-center gap-3 mt-1">
                                          <span className="text-[10px] text-gray-400 font-bold">Qty: {item.quantity}</span>
                                          <span className="text-[10px] font-bold text-brand-600">₹{item.price.toLocaleString('en-IN')}</span>
                                        </div>
                                      </div>
                                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-brand-600 group-hover:translate-x-1 transition-all" />
                                    </Link>
                                  ))}
                                </div>
                                <div className="mt-4 p-4 bg-brand-50 rounded-2xl border border-brand-100 flex items-center">
                                  <MapPin className="w-4 h-4 text-brand-600 mr-3 flex-shrink-0" />
                                  <p className="text-[11px] font-bold text-gray-700 leading-relaxed">{order.deliveryAddress}</p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-24 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
                    <ShoppingBag className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No past orders found</p>
                    <button onClick={() => setOrderSearchTerm('')} className="mt-4 text-brand-600 font-bold hover:underline underline-offset-8">Clear Search</button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="max-w-4xl animate-fade-in space-y-8">
                <div>
                  <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">My Profile</h1>
                  <p className="text-gray-500 font-medium">Manage your personal and address details.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-50 p-6 sm:p-8 rounded-[2rem] border border-slate-100 space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white rounded-xl shadow-sm text-brand-600"><UserIcon className="w-6 h-6" /></div>
                      <div>
                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Full Name</p>
                        <p className="text-lg font-bold">{user.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white rounded-xl shadow-sm text-brand-600"><Clock className="w-6 h-6" /></div>
                      <div>
                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Email Address</p>
                        <p className="text-base font-bold truncate max-w-[200px]">{user.email}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-brand-50 p-6 sm:p-8 rounded-[2rem] border border-brand-100 relative group">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-brand-600 uppercase tracking-widest text-xs flex items-center">
                        <MapPin className="w-4 h-4 mr-2" /> Saved Address
                      </h3>
                      {!isEditingAddress && (
                        <button onClick={() => setIsEditingAddress(true)} className="p-2 bg-white rounded-lg text-brand-600 shadow-sm hover:scale-110 transition-transform">
                          <Edit3 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    
                    {profileData.address ? (
                      <div className="space-y-2">
                        <p className="text-sm font-bold text-gray-700 leading-relaxed">{profileData.address}</p>
                        <p className="text-sm font-bold text-brand-600 uppercase tracking-widest">{profileData.city}, {profileData.state}</p>
                        <p className="text-[10px] font-bold text-gray-400">PIN: {profileData.pincode}</p>
                      </div>
                    ) : (
                      <p className="text-sm font-bold text-gray-400 italic">No address saved.</p>
                    )}
                  </div>
                </div>

                {isEditingAddress && (
                  <div className="mt-8 bg-white p-6 sm:p-10 rounded-[2.5rem] border-2 border-brand-100 shadow-2xl animate-slide-in-up">
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-xl font-bold uppercase tracking-tight">Edit Address</h2>
                      <button onClick={() => setIsEditingAddress(false)} className="text-gray-400 hover:text-brand-600"><AlertCircle className="w-6 h-6" /></button>
                    </div>
                    <form onSubmit={handleSaveProfile} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Street Address</label>
                          <textarea required value={profileData.address} onChange={e => setProfileData({...profileData, address: e.target.value})} className="w-full rounded-2xl border-2 border-slate-50 bg-slate-50 p-4 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all font-bold text-sm" rows={2} />
                        </div>
                        <input type="text" placeholder="City" required value={profileData.city} onChange={e => setProfileData({...profileData, city: e.target.value})} className="w-full rounded-2xl border-2 border-slate-50 bg-slate-50 p-4 font-bold text-sm outline-none focus:border-brand-500" />
                        <input type="text" placeholder="State" required value={profileData.state} onChange={e => setProfileData({...profileData, state: e.target.value})} className="w-full rounded-2xl border-2 border-slate-50 bg-slate-50 p-4 font-bold text-sm outline-none focus:border-brand-500" />
                        <input type="text" placeholder="Pincode (6 digits)" pattern="[0-9]{6}" required value={profileData.pincode} onChange={e => setProfileData({...profileData, pincode: e.target.value})} className="w-full rounded-2xl border-2 border-slate-50 bg-slate-50 p-4 font-bold text-sm outline-none focus:border-brand-500" />
                      </div>
                      <div className="flex gap-4">
                        <button type="submit" disabled={isSaving} className="flex-1 flex items-center justify-center bg-brand-600 text-white py-4 rounded-2xl font-bold uppercase tracking-widest hover:bg-brand-700 transition-all shadow-xl">
                          {isSaving ? <Loader2 className="w-5 h-5 animate-spin mr-3" /> : <Save className="w-5 h-5 mr-3" />} Save Changes
                        </button>
                        <button type="button" onClick={() => setIsEditingAddress(false)} className="px-6 py-4 bg-slate-100 text-gray-500 rounded-2xl font-bold uppercase tracking-widest">Cancel</button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};