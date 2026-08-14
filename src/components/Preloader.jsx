import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onComplete) onComplete();
    }, 1800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9999] bg-primary text-white flex flex-col items-center justify-center p-4"
        >
          <div className="text-center max-w-sm w-full px-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-3"
            >
              <h1 className="font-serif text-5xl md:text-6xl tracking-[0.2em] font-light text-white uppercase">
                JOIE
              </h1>
              <p className="text-xs md:text-sm tracking-[0.4em] text-accent-light uppercase mt-2 font-medium">
                Salon & Beauty
              </p>
            </motion.div>

            {/* Glowing progress line */}
            <div className="w-full bg-white/10 h-[2px] rounded-full overflow-hidden mt-8 relative">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="w-full h-full bg-gradient-to-r from-accent via-rose to-gold shadow-glow"
              />
            </div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 0.5 }}
              className="text-[11px] tracking-widest text-slate-300 mt-4 uppercase font-light"
            >
              DHA Phase 6 · Karachi
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
