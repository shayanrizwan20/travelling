import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-20">
        <div>
          <h1 className="text-6xl font-black tracking-tighter mb-6 text-slate-900">Get in <br/> touch.</h1>
          <p className="text-lg text-slate-500 mb-12">Have a question about a booking or a custom car rental? Our team is here to help you 24/7.</p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center"><Mail /></div>
              <div><p className="text-xs font-bold text-slate-400 uppercase">Email us</p><p className="font-bold">support@voyage.travel</p></div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center"><Phone /></div>
              <div><p className="text-xs font-bold text-slate-400 uppercase">Call us</p><p className="font-bold">+1 (555) 000-WAY-GO</p></div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center"><MapPin /></div>
              <div><p className="text-xs font-bold text-slate-400 uppercase">Visit us</p><p className="font-bold">123 Travel Plaza, Dubai, UAE</p></div>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input type="text" placeholder="First Name" className="w-full p-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-600 transition outline-none" />
              <input type="text" placeholder="Last Name" className="w-full p-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-600 transition outline-none" />
            </div>
            <input type="email" placeholder="Email Address" className="w-full p-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-600 transition outline-none" />
            <textarea placeholder="How can we help?" rows="5" className="w-full p-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-600 transition outline-none"></textarea>
            <button className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-blue-600 transition shadow-xl">
              <Send size={20} /> SEND MESSAGE
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}