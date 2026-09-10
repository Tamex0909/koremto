import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';

const WhatsAppButton = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  // Default contact information matching the website
  const phoneNumber = '251929900654'; 
  const message = encodeURIComponent("Hello Koremto General Trading, I'm interested in your products and solutions!");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  // Show tooltip after a slight delay, and auto-dismiss on mobile
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 2000);

    const autoDismiss = setTimeout(() => {
      setShowTooltip(false);
    }, 9000);

    return () => {
      clearTimeout(timer);
      clearTimeout(autoDismiss);
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2.5 pointer-events-none pb-safe">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto bg-white text-slate-800 px-3.5 py-2.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2.5 max-w-[240px] sm:max-w-[280px]"
          >
            <div className="flex-1">
              <p className="text-[10px] font-black text-[#1E7F38] uppercase tracking-wider">Chat with us</p>
              <p className="text-xs text-slate-600 font-semibold leading-snug">Questions? We are online on WhatsApp.</p>
            </div>
            <button 
              onClick={() => setShowTooltip(false)}
              className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-full hover:bg-slate-100"
              aria-label="Dismiss chat prompt"
            >
              <X size={13} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        aria-label="Chat with Koremto on WhatsApp"
        className="pointer-events-auto w-13 h-13 sm:w-14 sm:h-14 bg-[#25D366] text-white rounded-full shadow-xl flex items-center justify-center relative overflow-hidden group hover:shadow-[#25D366]/40 hover:shadow-2xl transition-all duration-300"
      >
        <span className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
        <MessageCircle size={26} className="relative z-10 animate-pulse" />
      </motion.a>
    </div>
  );
};

export default WhatsAppButton;
