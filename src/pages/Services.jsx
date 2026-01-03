import React from 'react';
import { Wifi, Coffee, Music, Zap, LifeBuoy, CreditCard, ChevronRight } from 'lucide-react';

export default function Services() {
  return (
    <div className="bg-white">
      {/* Visual Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img src="https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?auto=format&fit=crop&w=1920&q=80" 
             className="absolute inset-0 w-full h-full object-cover" alt="Services" />
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6">Concierge Excellence</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">More than just a ticket provider. We are your global travel partner.</p>
        </div>
      </section>

      {/* Bento Grid Services */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <span className="bg-blue-600 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Premium</span>
              <h3 className="text-4xl font-bold mt-6 mb-4">VIP Lounge Access</h3>
              <p className="text-slate-400 max-w-sm mb-8">Access over 1,400 lounges in 140 countries. High-speed Wi-Fi, premium dining, and showers included.</p>
              <button className="flex items-center gap-2 font-bold group-hover:gap-4 transition-all">Explore Locations <ChevronRight size={20}/></button>
            </div>
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 group-hover:opacity-50 transition duration-700">
               <img src="https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="Lounge" />
            </div>
          </div>

          <div className="md:col-span-4 bg-blue-50 rounded-[3rem] p-12 group hover:bg-blue-100 transition">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm mb-6">
              <LifeBuoy size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-4">24/7 Global Support</h3>
            <p className="text-slate-600">On-the-ground support via our app or phone. No bots, just experts.</p>
          </div>

          <div className="md:col-span-4 bg-slate-100 rounded-[3rem] p-12">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-900 shadow-sm mb-6">
              <CreditCard size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Travel Insurance</h3>
            <p className="text-slate-600">Instant claims and medical coverage up to $5,000,000.</p>
          </div>

          <div className="md:col-span-8 bg-slate-900 rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center gap-10">
            <div className="flex-grow">
              <h3 className="text-3xl font-bold mb-4">Fast-Track Security</h3>
              <p className="text-slate-400">Skip the lines at 85 major international airports with our Priority Pass integration.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
              <div className="bg-slate-800 p-4 rounded-2xl text-center"><Wifi size={24} className="mx-auto mb-2 text-blue-400"/><p className="text-[10px] font-bold uppercase">Wi-Fi</p></div>
              <div className="bg-slate-800 p-4 rounded-2xl text-center"><Coffee size={24} className="mx-auto mb-2 text-blue-400"/><p className="text-[10px] font-bold uppercase">Meals</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison/Pricing Section to make page feel "Full" */}
      <section className="py-24 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-black mb-4 tracking-tighter">Membership Tiers</h2>
          <p className="text-slate-500">Elevate your travel status with our annual plans.</p>
        </div>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
           <div className="bg-white border border-slate-200 p-12 rounded-[3rem]">
              <h4 className="text-xl font-bold mb-2">Voyager</h4>
              <p className="text-5xl font-black mb-6">$199<span className="text-lg text-slate-300 font-medium">/year</span></p>
              <ul className="space-y-4 text-slate-500 text-sm mb-10">
                <li className="flex gap-2">✔ Free Travel Insurance</li>
                <li className="flex gap-2">✔ 5% Cashback on Cars</li>
                <li className="flex gap-2">✔ Priority Booking</li>
              </ul>
              <button className="w-full py-4 rounded-2xl border-2 border-slate-900 font-bold hover:bg-slate-900 hover:text-white transition">Choose Voyager</button>
           </div>
           <div className="bg-slate-900 text-white p-12 rounded-[3rem] shadow-2xl shadow-blue-200">
              <h4 className="text-xl font-bold mb-2 text-blue-400">Global Elite</h4>
              <p className="text-5xl font-black mb-6">$499<span className="text-lg text-slate-500 font-medium">/year</span></p>
              <ul className="space-y-4 text-slate-300 text-sm mb-10">
                <li className="flex gap-2 text-white">✔ Unlimited Lounge Access</li>
                <li className="flex gap-2 text-white">✔ Airport Chauffeur</li>
                <li className="flex gap-2 text-white">✔ Zero Cancellation Fees</li>
              </ul>
              <button className="w-full py-4 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition shadow-lg shadow-blue-500/20">Go Elite</button>
           </div>
        </div>
      </section>
    </div>
  );
}