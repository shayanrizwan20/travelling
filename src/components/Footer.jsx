export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-12 mb-20">
        <div className="col-span-2">
          <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter">Voyage<span className="text-blue-600">.</span></h3>
          <p className="text-slate-500 max-w-sm leading-relaxed">The world's leading platform for premium flight bookings and car rental services. Licensed in 50+ countries.</p>
        </div>
        <div>
          <h4 className="font-bold mb-6">Services</h4>
          <ul className="space-y-4 text-slate-500 text-sm">
            <li>Private Jets</li>
            <li>Luxury Sedans</li>
            <li>Travel Insurance</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-slate-500 text-sm">
            <li>Our Story</li>
            <li>Careers</li>
            <li>Press Room</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Legal</h4>
          <ul className="space-y-4 text-slate-500 text-sm">
            <li>Privacy Policy</li>
            <li>Terms of Use</li>
            <li>Cookies</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-slate-200 pt-10 text-center text-slate-400 text-xs font-medium uppercase tracking-widest">
        © 2026 Voyage International. All Rights Reserved.
      </div>
    </footer>
  );
}