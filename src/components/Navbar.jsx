


import { Link } from 'react-router-dom';
import { Globe, PhoneCall } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-[60] bg-white/80 backdrop-blur-xl border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition">
            <Globe size={24} />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase text-slate-900">Voyage<span className="text-blue-600">.</span></span>
        </Link>

        <div className="hidden md:flex items-center space-x-10 text-[13px] font-bold tracking-widest text-slate-500">
          <Link to="/whyUs" className="hover:text-blue-600 transition">WHY US</Link>
          <Link to="/booking" className="hover:text-blue-600 transition">BOOKING</Link>
          <Link to="/services" className="hover:text-blue-600 transition">SERVICES</Link>
          <Link to="/explore" className="hover:text-blue-600 transition">EXPLORE</Link>
        </div>

        <Link to="/contact" className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-900 transition flex items-center gap-2 shadow-lg shadow-blue-100">
          <PhoneCall size={16} /> Contact Us
        </Link>
      </div>
    </nav>
  );
}