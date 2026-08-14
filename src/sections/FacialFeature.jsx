import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Heart, Shield } from 'lucide-react';
import { servicesData } from '../data/services';

export default function FacialFeature({ onBookService }) {
  const skinService = servicesData.find(s => s.id === "srv-8") || servicesData[0];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-luxury border border-white/15 aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1000"
                alt="Hydra Glow Skincare Facial"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Right Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-light bg-white/10 px-3.5 py-1.5 rounded-full border border-white/10">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Advanced Skincare Rituals</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-light tracking-wide text-white leading-tight">
              Your Skin Deserves <br />
              <span className="italic text-accent-light">a Little More</span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
              Revitalize your skin’s natural moisture barrier with our non-invasive facial treatments. Designed specifically to counter urban pollution, heat, and sun exposure in Karachi.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <Shield className="w-5 h-5 text-accent-light mb-2" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">Ultrasonic Extraction</h4>
                <p className="text-[11px] text-slate-400 mt-1">Deep pore unclogging without irritation.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <Heart className="w-5 h-5 text-rose mb-2" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">Hydro Jelly Infusion</h4>
                <p className="text-[11px] text-slate-400 mt-1">Locks in hyaluronic moisture & glow.</p>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => onBookService(skinService)}
                className="px-8 py-4 rounded-full bg-accent hover:bg-accent-hover text-white font-semibold text-xs uppercase tracking-widest shadow-accent-glow transition-all flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Explore Skin Treatments</span>
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
