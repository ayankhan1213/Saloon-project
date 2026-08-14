import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LightboxModal({ item, isOpen, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center p-4 sm:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary/95 backdrop-blur-lg"
          />

          {/* Lightbox Controls */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-[9999] p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {onPrev && (
            <button
              onClick={onPrev}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-[9999] p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {onNext && (
            <button
              onClick={onNext}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-[9999] p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Lightbox Content Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center z-10"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-black max-h-[70vh] flex justify-center">
              <img
                src={item.image}
                alt={item.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="mt-4 text-center text-white max-w-xl">
              <span className="text-[10px] uppercase tracking-widest px-3 py-1 bg-accent/80 rounded-full font-semibold">
                {item.category}
              </span>
              <h3 className="font-serif text-2xl font-light tracking-wide mt-2">
                {item.title}
              </h3>
              {item.caption && (
                <p className="text-xs text-slate-300 mt-1 font-light">
                  {item.caption}
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
