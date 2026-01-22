import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { Search, Package, MapPin, CreditCard, CheckCircle, Clock, Truck, XCircle, AlertCircle, Loader2, ArrowLeft, ChevronRight } from 'lucide-react';
import { Order } from '../types';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { getPublicUrl } from '../lib/supabase';

export const OrderTracking: React.FC = () => {
  const { fetchOrderById, user, loading: authLoading, orders } = useShop();
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Show loader while checking authentication status
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-brand-600" />
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/login?redirect=/track-order" replace />;
  }

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    trackSpecificOrder(orderId);
  };

  const trackSpecificOrder = async (id: string) => {
    if (!id.trim()) return;

    setLoading(true);
    setError('');
    setOrder(null);

    try {
      const data = await fetchOrderById(id.trim());
      if (data) {
        if (data.userId !== user.id) {
            setError('Order not found or access denied.');
        } else {
            setOrder(data);
            setOrderId(id);
        }
      } else {
        setError('Order not found. Please check the Order ID and try again.');
      }
    } catch (err) {
      setError('An error occurred while tracking the order.');
    } finally {
      setLoading(false);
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
    { label: 'Order Placed', icon: Clock },
    { label: 'Confirmed', icon: CheckCircle },
    { label: 'Shipped', icon: Truck },
    { label: 'Delivered', icon: Package }
  ];

  const currentStep = order ? getStatusStep(order.status) : 0;
  const activeOrders = orders.filter(o => ['Pending', 'Confirmed', 'Shipped'].includes(o.status));

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Prominent Back Button */}
        <div className="mb-8 flex items-center justify-between">
          <button 
            onClick={() => navigate('/dashboard')}
            className="group flex items-center px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-200 text-slate-600 font-bold hover:bg-brand-50 hover:text-brand-600 transition-all"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Dashboard
          </button>
          
          {order && (
             <button 
               onClick={() => { setOrder(null); setOrderId(''); }}
               className="text-sm font-bold text-slate-400 hover:text-brand-600 transition-colors"
             >
               Track another order
             </button>
          )}
        </div>

        <div className="text-center mb-10 reveal-on-scroll">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Real-time Tracking</h1>
          <p className="mt-3 text-slate-500 text-lg font-medium">Keep an eye on your ShopNest deliveries.</p>
        </div>

        {/* Search Box */}
        {!order && (
          <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-white p-8 mb-10 reveal-on-scroll">
            <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-6 w-6 text-slate-300" />
                </div>
                <input
                  type="text"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="Paste your Order ID here..."
                  className="block w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-50 outline-none transition-all font-medium"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex justify-center items-center px-10 py-4 border border-transparent text-lg font-black rounded-2xl text-white bg-brand-600 hover:bg-brand-700 focus:outline-none shadow-xl shadow-brand-100 disabled:opacity-50 transition-all transform hover:scale-[1.02]"
              >
                {loading ? <Loader2 className="animate-spin h-6 w-6 mr-3" /> : 'Locate Order'}
              </button>
            </form>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 rounded-2xl border border-red-100 p-6 mb-10 flex items-center animate-shake">
             <div className="p-3 bg-red-100 rounded-xl mr-4">
               <AlertCircle className="h-6 w-6 text-red-600" />
             </div>
             <div>
               <p className="text-red-900 font-bold">Something went wrong</p>
               <p className="text-red-700 text-sm font-medium">{error}</p>
             </div>
             <button onClick={() => setError('')} className="ml-auto text-red-400 hover:text-red-600 font-black">✕</button>
          </div>
        )}

        {/* Active Orders List */}
        {!order && !loading && (
            <div className="space-y-6 reveal-on-scroll">
                <h2 className="text-xl font-black text-slate-900 mb-4 px-2">Active Shipments ({activeOrders.length})</h2>
                {activeOrders.length === 0 ? (
                    <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-200">
                        <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                          <Package className="h-12 w-12 text-slate-200" />
                        </div>
                        <p className="text-slate-400 text-xl font-bold">No active shipments at the moment.</p>
                        <Link to="/shop" className="mt-4 text-brand-600 font-black hover:underline underline-offset-8">Shop Trending Products</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                      {activeOrders.map(activeOrder => (
                          <button
                              key={activeOrder.id}
                              onClick={() => trackSpecificOrder(activeOrder.id)}
                              className="w-full bg-white p-8 rounded-3xl shadow-sm border border-slate-200 hover:border-brand-500 hover:shadow-xl transition-all flex items-center justify-between group text-left"
                          >
                              <div className="flex items-center space-x-6">
                                  <div className="bg-brand-50 p-4 rounded-2xl text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all shadow-sm">
                                      <Clock className="w-8 h-8" />
                                  </div>
                                  <div>
                                      <div className="flex items-center space-x-3 mb-1">
                                          <span className="font-black text-slate-900 text-lg">Order #{activeOrder.id.slice(0, 8)}</span>
                                          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                              activeOrder.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                                              activeOrder.status === 'Confirmed' ? 'bg-blue-100 text-blue-800' :
                                              activeOrder.status === 'Shipped' ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-800'
                                          }`}>
                                              {activeOrder.status}
                                          </span>
                                      </div>
                                      <p className="text-slate-500 font-bold text-sm">
                                          {new Date(activeOrder.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} • ₹{activeOrder.totalAmount.toLocaleString('en-IN')}
                                      </p>
                                  </div>
                              </div>
                              <ChevronRight className="w-8 h-8 text-slate-200 group-hover:text-brand-600 group-hover:translate-x-2 transition-all" />
                          </button>
                      ))}
                    </div>
                )}
            </div>
        )}

        {/* Detailed Tracking View */}
        {order && (
          <div className="space-y-8 animate-fade-in">
            {/* Status Timeline Card */}
            <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-white p-10 reveal-on-scroll overflow-hidden relative">
              <div className="absolute top-0 right-0 p-10 opacity-[0.03] pointer-events-none">
                 <Truck className="w-48 h-48 -rotate-12" />
              </div>

              <div className="flex items-center justify-between mb-12 relative z-10">
                 <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">Current Progress</h2>
                    <p className="text-slate-500 font-bold mt-1 uppercase tracking-widest text-xs">Tracking ID: {order.id}</p>
                 </div>
                 <div className={`px-6 py-2 rounded-full text-sm font-black uppercase tracking-widest border-2 ${
                   order.status === 'Cancelled' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-brand-50 text-brand-600 border-brand-100'
                 }`}>
                    {order.status}
                 </div>
              </div>

              {order.status === 'Cancelled' ? (
                <div className="text-center py-10">
                   <div className="bg-red-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                      <XCircle className="h-12 w-12 text-red-500" />
                   </div>
                   <h3 className="text-2xl font-black text-slate-900">Shipment Cancelled</h3>
                   <p className="text-slate-500 font-medium mt-2">The logistical process for this order has been halted.</p>
                </div>
              ) : (
                <div className="relative mt-8">
                  {/* Progress Line */}
                  <div className="hidden sm:block absolute top-10 left-[10%] right-[10%] h-1 bg-slate-100 rounded-full z-0"></div>
                  <div className="hidden sm:block absolute top-10 left-[10%] h-1 bg-brand-500 rounded-full z-0 transition-all duration-1000 shadow-[0_0_15px_rgba(234,88,12,0.5)]" style={{ width: `${Math.max(0, (currentStep - 1) / 3 * 80)}%` }}></div>
                  
                  <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-12 sm:space-y-0">
                    {steps.map((step, index) => {
                      const StepIcon = step.icon;
                      const isActive = index + 1 <= currentStep;
                      const isProcessing = index + 1 === currentStep;

                      return (
                        <div key={index} className="flex sm:flex-col items-center w-full sm:w-auto">
                          <div className={`flex items-center justify-center w-20 h-20 rounded-3xl border-4 transition-all duration-500 ${
                            isActive 
                              ? 'bg-brand-600 border-brand-100 text-white shadow-xl shadow-brand-100 scale-110' 
                              : 'bg-white border-slate-50 text-slate-300'
                          }`}>
                            <StepIcon className="w-10 h-10" />
                          </div>
                          <div className="ml-6 sm:ml-0 sm:mt-6 text-left sm:text-center">
                            <p className={`text-sm font-black uppercase tracking-widest ${isActive ? 'text-slate-900' : 'text-slate-300'}`}>{step.label}</p>
                            {isProcessing && (
                              <div className="flex items-center justify-center mt-1">
                                <span className="flex h-2 w-2 rounded-full bg-brand-500 animate-ping mr-2"></span>
                                <span className="text-[10px] text-brand-600 font-black uppercase tracking-tighter">Updating...</span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Shipment Context Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="bg-white rounded-[2rem] border border-slate-200 p-8 reveal-on-scroll">
                  <div className="bg-brand-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                    <MapPin className="w-6 h-6 text-brand-600" />
                  </div>
                  <h3 className="font-black text-slate-900 text-xl mb-4">Delivery Destination</h3>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-slate-600 font-bold leading-relaxed">{order.deliveryAddress}</p>
                  </div>
               </div>
               <div className="bg-white rounded-[2rem] border border-slate-200 p-8 reveal-on-scroll">
                  <div className="bg-emerald-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                    <CreditCard className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h3 className="font-black text-slate-900 text-xl mb-4">Transaction Summary</h3>
                  <div className="space-y-4">
                     <div className="flex justify-between items-center text-sm">
                       <span className="text-slate-400 font-bold">Billing Mode</span>
                       <span className="font-black text-slate-700 uppercase tracking-widest">{order.paymentMethod}</span>
                     </div>
                     <div className="flex justify-between items-center text-sm">
                       <span className="text-slate-400 font-bold">Order Value</span>
                       <span className="text-xl font-black text-brand-600">₹{order.totalAmount.toLocaleString('en-IN')}</span>
                     </div>
                  </div>
               </div>
            </div>

            {/* Consignment Contents */}
            <div className="bg-white rounded-[2rem] border border-slate-200 p-8 reveal-on-scroll">
               <div className="flex items-center justify-between mb-8">
                 <h3 className="font-black text-slate-900 text-xl">Package Contents</h3>
                 <span className="text-slate-400 font-bold text-sm uppercase tracking-widest">{order.items.length} Product(s)</span>
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-6 p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-lg transition-all group">
                       <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl border-2 border-white shadow-sm">
                         <img src={getPublicUrl(item.image)} alt={item.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                       </div>
                       <div className="flex-1 min-w-0">
                          <p className="text-lg font-black text-slate-900 truncate">{item.name}</p>
                          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">{item.category}</p>
                          <div className="flex items-center justify-between mt-1">
                             <span className="font-black text-brand-600">₹{item.price}</span>
                             <span className="text-[10px] font-black bg-slate-200 text-slate-600 px-2 py-0.5 rounded uppercase tracking-tighter">Qty: {item.quantity}</span>
                          </div>
                       </div>
                    </div>
                 ))}
               </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};