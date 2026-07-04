import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';

const WhatsAppButton = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  // Default contact information matching the website
  const phoneNumber = '251929900654'; 
  const message = encodeURIComponent("Hello Koremto General Trading, I'm interested in your products and solutions!");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-auto bg-white text-slate-800 px-4 py-3 rounded-2xl shadow-2xl border border-slate-100 flex items-center gap-3 max-w-[280px]"
          >
            <div className="flex-1">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">Chat with us</p>
              <p className="text-sm text-slate-600 font-medium">How can we help you today?</p>
            </div>
            <button 
              onClick={() => setShowTooltip(false)}
              className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-full hover:bg-slate-50"
            >
              <X size={14} />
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
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="pointer-events-auto w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center relative overflow-hidden group hover:shadow-[#25D366]/40 hover:shadow-xl transition-all duration-300"
      >
        <span className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
        <MessageCircle size={28} className="relative z-10 animate-pulse" />
      </motion.a>
    </div>
  );
};

export default WhatsAppButton;
