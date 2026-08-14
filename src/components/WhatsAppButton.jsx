import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false);

  const encodedMsg = encodeURIComponent("Hello Joie Salon, I would like to book an appointment.");
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodedMsg}`;

  return (
    <div className="fixed bottom-6 right-6 z-[9980] flex items-center gap-3">
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            className="hidden sm:block bg-primary text-white text-xs font-medium px-3 py-2 rounded-lg shadow-lg border border-white/10 whitespace-nowrap"
          >
            Chat with Joie Salon (+92 300 2033143)
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Contact Joie Salon on WhatsApp"
        className="relative group flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-luxury transition-all duration-300 hover:scale-105 active:scale-95"
      >
        {/* Pulsing Outer Ring */}
        <span className="absolute inset-0 rounded-full bg-emerald-500 opacity-75 animate-ping group-hover:animate-none pointer-events-none" />
        
        {/* WhatsApp Icon */}
        <MessageCircle className="w-7 h-7 relative z-10 fill-current" />
      </a>
    </div>
  );
}
