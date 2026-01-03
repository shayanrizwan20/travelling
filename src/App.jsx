


import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ContactPopup from './components/ContactPopup';
import Home from './pages/Home';
import WhyUs from './pages/WhyUs';
import Booking from './pages/Booking';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Explore from './pages/Explore';


const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-sans antialiased text-slate-900">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/whyUs" element={<WhyUs />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/explore" element={<Explore />} />
          </Routes>
        </main>
        <Footer />
        <ContactPopup />
      </div>
    </Router>
  );
}