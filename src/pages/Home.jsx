

import { ArrowRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TOP_DESTINATIONS = [
  {
    city: 'Switzerland',
    price: '$1,299',
    img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80'
  },
  {
    city: 'Tokyo',
    price: '$950',
    img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80'
  },
  {
    city: 'Bali',
    price: '$799',
    img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80'
  },
  {
    city: 'Rome',
    price: '$1,100',
    img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
  }
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center px-6 overflow-hidden bg-slate-900">
        <img 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80" 
          className="absolute inset-0 w-full h-full object-cover opacity-60" 
          alt="Hero background" 
        />
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <h1 className="text-5xl md:text-8xl font-black text-white leading-tight">
            Travel <br/> Beyond Limits.
          </h1>
          <p className="text-slate-200 text-xl mt-6 max-w-xl leading-relaxed">
            Book exclusive flights and premium car rentals with 24/7 concierge service.
          </p>
          <div className="mt-10 flex gap-4">
            <button 
              onClick={() => navigate('/explore')} 
              className="group bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20"
            >
              Explore Now 
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-blue-600 font-bold uppercase tracking-widest text-xs">Recommended</span>
            <h2 className="text-4xl md:text-5xl font-black mt-2">Top Destinations</h2>
            <p className="text-slate-500 mt-4 text-lg">Handpicked for the curious traveler.</p>
          </div>
          <button 
            onClick={() => navigate('/explore')}
            className="hidden md:block text-blue-600 font-bold hover:underline"
          >
            View all destinations
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {TOP_DESTINATIONS.map((item, i) => (
            <div 
              key={i} 
              onClick={() => navigate('/explore')}
              className="group cursor-pointer relative"
            >
              <div className="relative h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200">
                <img 
                  src={item.img} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-1000" 
                  alt={item.city}
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent" />
                
                {/* Content over image */}
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-80 mb-2 group-hover:text-blue-400 transition">
                    Starting at {item.price}
                  </p>
                  <h3 className="text-3xl font-bold tracking-tight">{item.city}</h3>
                  
                  {/* Subtle Rating */}
                  <div className="flex items-center gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Star size={14} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">4.9 / 5.0</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}