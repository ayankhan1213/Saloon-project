import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, MessageSquarePlus, Quote, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Reviews({ reviews, onOpenWriteReview }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying || !reviews || reviews.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, reviews]);

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  if (!reviews || reviews.length === 0) return null;

  const currentReview = reviews[currentIndex];

  return (
    <section id="reviews" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full">
              <Star className="w-3.5 h-3.5 fill-accent" />
              <span>Real Client Experiences</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-light text-primary tracking-wide">
              What Our <span className="italic text-accent">Clients Say</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base font-light">
              Trusted by over {siteConfig.reviews.toLocaleString()}+ women across Defence Housing Authority and Karachi.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-3">
              <div className="text-center">
                <span className="font-serif text-3xl font-bold text-primary">{siteConfig.rating}</span>
                <div className="flex text-amber-400 justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400" />
                  ))}
                </div>
              </div>
              <div className="h-8 w-[1px] bg-slate-200" />
              <div className="text-xs text-slate-500 font-medium">
                <strong>{siteConfig.reviews.toLocaleString()}+</strong><br />Google Reviews
              </div>
            </div>

            <button
              onClick={onOpenWriteReview}
              className="px-5 py-3 rounded-2xl bg-accent hover:bg-accent-hover text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-accent-glow shrink-0"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span className="hidden sm:inline">Write a Review</span>
            </button>
          </div>
        </div>

        {/* Carousel Box */}
        <div
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          className="relative max-w-4xl mx-auto bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-luxury"
        >
          <Quote className="w-12 h-12 text-accent/15 absolute top-6 right-8 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentReview.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Star Rating */}
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(currentReview.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="font-serif text-xl sm:text-2xl text-slate-800 leading-relaxed font-light italic">
                "{currentReview.review}"
              </blockquote>

              {/* Reviewer Details */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
                <div>
                  <h4 className="font-serif text-xl font-bold text-primary flex items-center gap-2">
                    <span>{currentReview.name}</span>
                    {currentReview.verified && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" title="Verified Customer" />
                    )}
                  </h4>
                  <span className="text-xs text-slate-400">{currentReview.date}</span>
                </div>

                {/* Service Tags */}
                {currentReview.serviceTags && (
                  <div className="flex flex-wrap gap-2">
                    {currentReview.serviceTags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-white text-slate-700 text-xs font-semibold rounded-full border border-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Navigation Buttons */}
          <div className="flex items-center justify-between pt-8 mt-6 border-t border-slate-200/60">
            {/* Pagination Dots */}
            <div className="flex items-center gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setCurrentIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    currentIndex === idx ? 'w-8 bg-accent' : 'w-2 bg-slate-300'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Prev / Next Arrows */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-accent hover:text-white hover:border-accent transition-colors"
                aria-label="Previous Review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-accent hover:text-white hover:border-accent transition-colors"
                aria-label="Next Review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
