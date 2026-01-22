import React from 'react';
import { Shield, Lock, Eye, Server, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PrivacyProtocol: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 py-16 px-4 sm:px-6 lg:px-8 reveal-on-scroll theme-transition">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center text-red-600 dark:text-red-400 font-black uppercase tracking-widest text-[10px] mb-8 hover:underline underline-offset-8">
          <ArrowLeft className="w-4 h-4 mr-2" /> Return to HQ
        </Link>
        
        <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl border border-gray-100 dark:border-slate-800 p-8 sm:p-14">
          <div className="flex items-center space-x-4 mb-10">
            <div className="bg-red-600 p-3 rounded-2xl shadow-lg">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight uppercase">Privacy Protocol</h1>
              <p className="text-gray-400 dark:text-slate-500 font-bold text-xs sm:text-sm uppercase tracking-widest mt-1">Version 2.5 - Logistical Data Protection</p>
            </div>
          </div>

          <div className="space-y-12">
            <section className="animate-fade-in">
              <div className="flex items-center space-x-3 mb-4">
                <Lock className="w-5 h-5 text-red-600" />
                <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">01. Data Encryption</h2>
              </div>
              <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
                At ShopNest, your personal identification is encrypted using 256-bit SSL protocols. We do not store raw credit card details; all financial transactions are processed through verified PCI-DSS compliant gateways.
              </p>
            </section>

            <section className="animate-fade-in delay-100">
              <div className="flex items-center space-x-3 mb-4">
                <Eye className="w-5 h-5 text-red-600" />
                <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">02. Observational Limits</h2>
              </div>
              <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
                We monitor ecosystem interactions only to enhance your logistical experience. This includes browsing history, cart additions, and device fingerprints to prevent fraudulent access. We never sell your identity to third-party data harvesters.
              </p>
            </section>

            <section className="animate-fade-in delay-200">
              <div className="flex items-center space-x-3 mb-4">
                <Server className="w-5 h-5 text-red-600" />
                <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">03. Server-Side Retention</h2>
              </div>
              <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
                Your order history is archived for a period of 7 years to comply with Indian taxation laws. You may request a complete "Identity Purge" (right to be forgotten) by contacting our Logistics Support HQ, subject to pending financial obligations.
              </p>
            </section>

            <div className="pt-10 border-t border-gray-100 dark:border-slate-800">
              <div className="bg-red-50 dark:bg-red-900/10 p-6 rounded-2xl border border-red-100 dark:border-red-900/20">
                <h3 className="text-sm font-black text-red-600 dark:text-red-400 uppercase tracking-[0.2em] mb-2">Consent Acknowledgment</h3>
                <p className="text-xs text-red-800 dark:text-red-300/70 font-bold italic">
                  By accessing the ShopNest Nexus, you automatically signal your acceptance of these protocols.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};