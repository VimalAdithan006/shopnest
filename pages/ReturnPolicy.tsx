import React from 'react';
import { RotateCcw, PackageCheck, Banknote, ShieldAlert, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ReturnPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 py-16 px-4 sm:px-6 lg:px-8 reveal-on-scroll theme-transition">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center text-red-600 dark:text-red-400 font-black uppercase tracking-widest text-[10px] mb-8 hover:underline underline-offset-8">
          <ArrowLeft className="w-4 h-4 mr-2" /> Return to HQ
        </Link>
        
        <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl border border-gray-100 dark:border-slate-800 p-8 sm:p-14">
          <div className="flex items-center space-x-4 mb-10">
            <div className="bg-red-600 p-3 rounded-2xl shadow-lg">
              <RotateCcw className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight uppercase">Return Policy</h1>
              <p className="text-gray-400 dark:text-slate-500 font-bold text-xs sm:text-sm uppercase tracking-widest mt-1">Consignment Reversal Protocol</p>
            </div>
          </div>

          <div className="space-y-12">
            <section className="animate-fade-in">
              <div className="flex items-center space-x-3 mb-4">
                <PackageCheck className="w-5 h-5 text-red-600" />
                <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">01. Eligibility Timeline</h2>
              </div>
              <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
                Products can be flagged for return within 7 solar days of delivery. The item must be in its original state, with all nexus tags attached and packaging intact.
              </p>
            </section>

            <section className="animate-fade-in delay-100">
              <div className="flex items-center space-x-3 mb-4">
                <ShieldAlert className="w-5 h-5 text-red-600" />
                <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">02. Non-Returnable Assets</h2>
              </div>
              <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
                For health and hygiene reasons, innerwear, beauty products, and custom-tailored apparel cannot be returned. Software licenses and digital vouchers are also non-reversible once transmitted.
              </p>
            </section>

            <section className="animate-fade-in delay-200">
              <div className="flex items-center space-x-3 mb-4">
                <Banknote className="w-5 h-5 text-red-600" />
                <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">03. Refund Nexus</h2>
              </div>
              <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
                Once the returned asset reaches our Logistics Hub and passes quality inspection, the refund will be initiated to your original payment mode within 5-7 business days.
              </p>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
               <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700">
                  <h3 className="font-black text-gray-900 dark:text-white mb-2 uppercase text-xs">Pickup Protocol</h3>
                  <p className="text-gray-500 dark:text-slate-400 text-xs font-bold">Our logistics partner will attempt pickup twice. Ensure the item is ready.</p>
               </div>
               <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700">
                  <h3 className="font-black text-gray-900 dark:text-white mb-2 uppercase text-xs">Self-Ship Option</h3>
                  <p className="text-gray-500 dark:text-slate-400 text-xs font-bold">In certain zones, you may need to ship the item. Shipping costs are reimbursed via ShopNest credits.</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};