import React, { useState } from 'react';
import { MessageCircle, X, Send, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

const ContactPopup = () => {
  const [isOpen, setIsOpen] = useState(false);



  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-contact', handleOpen);
    return () => window.removeEventListener('open-contact', handleOpen);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
          >
            <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
              <div>
                <h3 className="font-bold">Chat with us!</h3>
                <p className="text-xs opacity-80">We usually reply in minutes.</p>
              </div>
              <button onClick={() => setIsOpen(false)}><X size={20}/></button>
            </div>
            <div className="p-4 space-y-4">
              <div className="bg-gray-100 p-3 rounded-lg text-sm text-gray-700">
                Hi there! How can we help you with your booking today?
              </div>
              <input type="text" placeholder="Type your message..." className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 ring-blue-500" />
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition">
                <Send size={16} /> Send Message
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </button>
    </div>
  );
};

export default ContactPopup;