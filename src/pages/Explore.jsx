



import React from 'react';
import { MapPin, Star, Clock, Users } from 'lucide-react';


const DESTINATIONS = [
  {
    title: "Amalfi Coast, Italy",
    tag: "Luxury Stay",
    price: "$2,400",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1633321088355-d0f81134ca3b?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Kyoto Gardens, Japan",
    tag: "Culture",
    price: "$1,850",
    rating: "5.0",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Santorini Blue",
    tag: "Relaxation",
    price: "$2,100",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Icelandic Northern Lights",
    tag: "Adventure",
    price: "$3,200",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=800&q=80"
  }
];

export default function Explore() {
  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <header className="py-20 px-6 border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <span className="text-blue-600 font-bold tracking-widest uppercase text-xs">Curated for you</span>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mt-4 mb-6 tracking-tighter">
            Discover Global <br/> <span className="text-blue-600">Masterpieces.</span>
          </h1>
          <p className="text-slate-500 text-xl max-w-2xl leading-relaxed">
            Handpicked destinations that offer more than just a trip—they offer a new perspective on the world.
          </p>
        </div>
      </header>

      {/* Grid Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {DESTINATIONS.map((dest, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative h-[500px] overflow-hidden rounded-[3rem] shadow-2xl shadow-slate-200">
                {/* Background Image */}
                <img 
                  src={dest.image} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-1000" 
                  alt={dest.title} 
                />
                
                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                
                <div className="absolute top-8 left-8">
                  <span className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border border-white/30">
                    {dest.tag}
                  </span>
                </div>

                <div className="absolute bottom-10 left-10 right-10 text-white">
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="text-yellow-400 fill-yellow-400" size={16} />
                    <span className="font-bold">{dest.rating}</span>
                    <span className="text-white/60 text-sm">(Verified Reviews)</span>
                  </div>
                  <h3 className="text-4xl font-bold mb-4">{dest.title}</h3>
                  
                  <div className="flex justify-between items-center border-t border-white/20 pt-6">
                    <div className="flex gap-4">
                      <div className="flex items-center gap-1 text-sm"><Clock size={16}/> 7 Days</div>
                      <div className="flex items-center gap-1 text-sm"><Users size={16}/> 2 Persons</div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs uppercase opacity-60">Starting at</p>
                      <p className="text-3xl font-black text-blue-400">{dest.price}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-slate-50 py-24 text-center px-6">
        <h2 className="text-4xl font-bold mb-6">Need a custom itinerary?</h2>
        <p className="text-slate-500 mb-10 text-lg">Our experts can plan your entire trip from flights to fine dining.</p>
        <button onClick={() => window.dispatchEvent(new Event('open-contact'))} className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-600 transition shadow-xl">
          Talk to a Specialist
        </button>
      </section>
    </div>
  );
}