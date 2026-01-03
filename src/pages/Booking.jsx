import React, { useState } from 'react';
import { Plane, Car, Filter, ChevronDown, Clock, Luggage, Fuel, ShieldCheck } from 'lucide-react';

export default function Booking() {
  const [activeTab, setActiveTab] = useState('flights');

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header Area */}
      <div className="bg-white border-b border-slate-200 pt-10 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-black tracking-tight mb-2">Search & Book</h1>
          <p className="text-slate-500">Real-time availability for 500+ global partners.</p>
        </div>
      </div>

      {/* Floating Search Console */}
      <div className="max-w-7xl mx-auto px-6 -mt-16">
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 p-8 border border-slate-100">
          <div className="flex gap-8 mb-8 border-b border-slate-100 pb-4">
            <button 
              onClick={() => setActiveTab('flights')}
              className={`flex items-center gap-2 pb-4 font-bold transition ${activeTab === 'flights' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'}`}>
              <Plane size={20} /> Flights
            </button>
            <button 
              onClick={() => setActiveTab('cars')}
              className={`flex items-center gap-2 pb-4 font-bold transition ${activeTab === 'cars' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'}`}>
              <Car size={20} /> Car Rentals
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-2">Location</label>
              <input type="text" placeholder="London (LHR)" className="w-full bg-slate-50 p-4 rounded-2xl outline-none focus:ring-2 ring-blue-500 transition" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-2">Destination</label>
              <input type="text" placeholder="New York (JFK)" className="w-full bg-slate-50 p-4 rounded-2xl outline-none focus:ring-2 ring-blue-500 transition" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-2">Date</label>
              <input type="date" className="w-full bg-slate-50 p-4 rounded-2xl outline-none" />
            </div>
            <div className="flex items-end pb-1">
              <button className="w-full bg-blue-600 text-white h-[58px] rounded-2xl font-black shadow-lg shadow-blue-200 hover:bg-blue-700 transition active:scale-95">
                FIND {activeTab.toUpperCase()}
              </button>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="mt-12 flex flex-col lg:flex-row gap-10">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-72 space-y-8">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200/60">
              <h3 className="font-black text-lg mb-6 flex items-center gap-2">
                <Filter size={18} /> Filters
              </h3>
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase mb-3">Price Range</p>
                  <input type="range" className="w-full accent-blue-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase mb-3">Stops</p>
                  <label className="flex items-center gap-3 text-sm font-medium"><input type="checkbox" className="w-4 h-4 rounded" /> Non-stop</label>
                  <label className="flex items-center gap-3 text-sm font-medium mt-2"><input type="checkbox" className="w-4 h-4 rounded" /> 1 Stop</label>
                </div>
              </div>
            </div>
          </aside>

          {/* List of Cards */}
          <div className="flex-grow space-y-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white border border-slate-200/60 rounded-[2.5rem] p-8 hover:shadow-xl transition-all group">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-white text-xs font-black italic">BRITISH</div>
                    <div>
                      <h4 className="text-xl font-bold">14:40 — 17:25</h4>
                      <p className="text-slate-400 text-sm">Heathrow (LHR) to JFK</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-bold text-slate-300 uppercase">Duration</p>
                    <p className="font-bold">7h 45m</p>
                    <div className="w-24 h-0.5 bg-slate-100 mt-2 relative">
                      <div className="absolute top-[-3px] left-0 w-2 h-2 rounded-full bg-slate-300"></div>
                      <div className="absolute top-[-3px] right-0 w-2 h-2 rounded-full bg-blue-600"></div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-slate-400 line-through">$1,200</p>
                    <p className="text-3xl font-black text-slate-900 font-mono">$849</p>
                    <button className="mt-2 bg-slate-100 px-6 py-2 rounded-xl font-bold group-hover:bg-blue-600 group-hover:text-white transition">Select</button>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-50 flex gap-6 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  <span className="flex items-center gap-1"><Clock size={14}/> On-time</span>
                  <span className="flex items-center gap-1"><Luggage size={14}/> 23kg Baggage</span>
                  <span className="flex items-center gap-1"><ShieldCheck size={14}/> Refundable</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}