import React from 'react';
import { ScrollText, Gavel, UserCheck, AlertTriangle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 py-16 px-4 sm:px-6 lg:px-8 reveal-on-scroll theme-transition">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center text-red-600 dark:text-red-400 font-black uppercase tracking-widest text-[10px] mb-8 hover:underline underline-offset-8">
          <ArrowLeft className="w-4 h-4 mr-2" /> Return to HQ
        </Link>
        
        <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl border border-gray-100 dark:border-slate-800 p-8 sm:p-14">
          <div className="flex items-center space-x-4 mb-10">
            <div className="bg-red-600 p-3 rounded-2xl shadow-lg">
              <ScrollText className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight uppercase">Terms of Service</h1>
              <p className="text-gray-400 dark:text-slate-500 font-bold text-xs sm:text-sm uppercase tracking-widest mt-1">Governance Document v1.2</p>
            </div>
          </div>

          <div className="space-y-12">
            <section className="animate-fade-in">
              <div className="flex items-center space-x-3 mb-4">
                <UserCheck className="w-5 h-5 text-red-600" />
                <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">01. Account Authorization</h2>
              </div>
              <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
                Users must provide authentic identification details. Creation of dummy accounts or automated interaction via scripts ("bots") is strictly prohibited within the ShopNest Nexus and may lead to immediate termination of access.
              </p>
            </section>

            <section className="animate-fade-in delay-100">
              <div className="flex items-center space-x-3 mb-4">
                <Gavel className="w-5 h-5 text-red-600" />
                <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">02. Transactional Integrity</h2>
              </div>
              <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
                Once an order is "Confirmed" in our system, it represents a legally binding intent to purchase. We reserve the right to cancel orders suspected of exploiting pricing glitches or system anomalies.
              </p>
            </section>

            <section className="animate-fade-in delay-200">
              <div className="flex items-center space-x-3 mb-4">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">03. Liability Limitations</h2>
              </div>
              <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
                ShopNest is a logistical platform. While we strive for 100% accuracy, we are not liable for minor color discrepancies in physical products compared to digital displays, or minor logistical delays caused by third-party courier services.
              </p>
            </section>

            <div className="pt-10 border-t border-gray-100 dark:border-slate-800">
               <p className="text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest leading-loose">
                 Jurisdiction: All legal disputes are subject to the exclusive jurisdiction of the courts of Bangalore, Karnataka, India.
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};