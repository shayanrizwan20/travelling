


import React from 'react';
import { Shield, Zap, Heart, Award, Star, Globe, TrendingUp, Check, X } from 'lucide-react';

export default function WhyUs() {
  return (
    <div className="bg-white min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <span className="text-blue-600 font-black tracking-[0.3em] uppercase text-xs">The Voyage Standard</span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 mt-4 text-slate-900">
            Built for <span className="text-blue-600">Reliability.</span>
          </h2>
          <p className="text-slate-500 text-xl max-w-3xl mx-auto leading-relaxed">
            We combine military-grade technology with 24/7 human concierge expertise to ensure your journey is flawless from takeoff to touchdown.
          </p>
        </div>

        {/* 2. CORE VALUE CARDS (Bento Style) */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 mb-32">
          <div className="bg-slate-50 p-12 rounded-[3.5rem] border border-slate-100 hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-500 group">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-8 group-hover:scale-110 transition">
              <Shield className="text-blue-600" size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-4">Unmatched Security</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              Your data and payments are protected by AES-256 military-grade encryption and biometric 2FA authentication. We are PCI-DSS Level 1 certified.
            </p>
          </div>

          <div className="bg-blue-600 p-12 rounded-[3.5rem] text-white shadow-2xl shadow-blue-200 hover:-translate-y-2 transition-all duration-500">
            <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-8">
              <Zap className="text-white" size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-4">Instant Confirmation</h3>
            <p className="text-blue-100 text-lg leading-relaxed">
              Our direct fiber-optic links with 500+ global airlines ensure your booking is confirmed in less than 2 seconds. No waiting, no "pending" status.
            </p>
          </div>
        </div>
      </section>

      {/* 3. THE "WHY WE ARE DIFFERENT" COMPARISON TABLE (This makes the site look big) */}
      <section className="bg-slate-50 py-24 px-6 border-y border-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter">The Comparison</h2>
            <p className="text-slate-500">See how we stack up against traditional travel agencies.</p>
          </div>
          
          <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-slate-200">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-8 text-lg">Feature</th>
                  <th className="p-8 text-lg">Others</th>
                  <th className="p-8 text-lg text-blue-400">Voyage.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <ComparisonRow label="Hidden Booking Fees" other={<Check className="text-red-500"/>} voyage={<X className="text-green-500"/>} />
                <ComparisonRow label="24/7 Human Support" other={<X className="text-red-500"/>} voyage={<Check className="text-green-500"/>} />
                <ComparisonRow label="Instant Car Rental Sync" other={<X className="text-red-500"/>} voyage={<Check className="text-green-500"/>} />
                <ComparisonRow label="Price Match Guarantee" other={<X className="text-red-500"/>} voyage={<Check className="text-green-500"/>} />
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. RECOGNITION SECTION */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center opacity-50 grayscale hover:grayscale-0 transition duration-500">
            <div className="flex flex-col items-center gap-2"><Award size={40}/><span className="font-bold">Forbes Travel</span></div>
            <div className="flex flex-col items-center gap-2"><Globe size={40}/><span className="font-bold">Global 500</span></div>
            <div className="flex flex-col items-center gap-2"><TrendingUp size={40}/><span className="font-bold">Fast Company</span></div>
            <div className="flex flex-col items-center gap-2"><Heart size={40}/><span className="font-bold">Travelers Choice</span></div>
        </div>
      </section>

      {/* 5. TRUST/TESTIMONIAL SECTION */}
      <section className="pb-32 px-6">
        <div className="bg-slate-900 rounded-[4rem] py-24 px-12 text-center text-white max-w-5xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <img src="https://www.transparenttextures.com/patterns/cubes.png" alt="pattern" />
          </div>
          
          <div className="relative z-10">
            <div className="flex justify-center gap-1 mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={28} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <blockquote className="text-3xl md:text-4xl font-medium italic leading-snug mb-10 max-w-4xl mx-auto">
              "The best travel experience I've had in 10 years. The car was waiting at the arrival gate, and the flight was perfectly tracked via their real-time dashboard."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-600 border-2 border-white overflow-hidden">
                <img src="https://i.pravatar.cc/150?u=sarah" alt="Sarah" />
              </div>
              <div className="text-left">
                <p className="font-bold text-blue-400 text-xl tracking-tight">Sarah Jenkins</p>
                <p className="text-slate-400 text-sm uppercase tracking-widest font-bold">Global Travel Editor</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Sub-component for the table rows
function ComparisonRow({ label, other, voyage }) {
  return (
    <tr className="hover:bg-slate-50 transition">
      <td className="p-8 font-bold text-slate-700">{label}</td>
      <td className="p-8">{other}</td>
      <td className="p-8 bg-blue-50/30">{voyage}</td>
    </tr>
  );
}