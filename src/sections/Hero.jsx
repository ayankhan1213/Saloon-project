import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Sparkles, Star, MapPin, ArrowDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Hero({ onOpenBooking, onExploreServices }) {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-primary text-white">
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-rose/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Location Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-slate-200 shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-accent-light" />
              <span>{siteConfig.shortAddress}</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-wide leading-[1.05] text-white">
              Beauty, <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-accent-light via-rose to-gold">Refined.</span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-300 font-light max-w-xl mx-auto lg:mx-0 leading-relaxed">
              An elevated salon experience designed around beauty, confidence and you. Discover premier hair, skin, and spa treatments in Phase 6 DHA, Karachi.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-accent hover:bg-accent-hover text-white font-semibold text-xs sm:text-sm uppercase tracking-widest shadow-accent-glow transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Your Appointment</span>
              </button>

              <button
                onClick={onExploreServices}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm uppercase tracking-widest border border-white/20 transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-accent-light" />
                <span>Explore Services</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-center lg:justify-start gap-6">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="font-serif text-lg font-bold text-white">{siteConfig.rating} / 5</span>
              </div>
              <div className="h-4 w-[1px] bg-white/20" />
              <span className="text-xs text-slate-300 font-medium">
                <strong className="text-white font-semibold">{siteConfig.reviews.toLocaleString()}+</strong> Reviews on Google
              </span>
            </div>
          </motion.div>

          {/* Right Image Feature Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Frame Ring */}
              <div className="absolute -inset-4 rounded-3xl border border-white/10 transform rotate-2 pointer-events-none" />

              {/* Hero Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/15 aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000"
                  alt="Joie Salon Luxury Interior & Spa"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
              </div>

              {/* Floating Beauty Experience Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 sm:-left-8 glass-dark p-4 sm:p-5 rounded-2xl shadow-luxury max-w-[260px] border border-white/20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/30 flex items-center justify-center text-accent-light shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">The Joie Promise</h4>
                    <p className="text-[11px] text-slate-300 mt-0.5">100% Medical-grade hygiene & personalized care.</p>
                  </div>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About Section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-400 hover:text-white transition-colors animate-bounce hidden sm:block"
      >
        <ArrowDown className="w-5 h-5" />
      </a>
    </section>
  );
}
