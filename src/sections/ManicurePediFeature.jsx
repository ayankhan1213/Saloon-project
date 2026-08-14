import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, Calendar } from 'lucide-react';
import { servicesData } from '../data/services';

export default function ManicurePediFeature({ onBookService }) {
  const nailServices = servicesData.filter(s => s.category === "Nails");

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Dedicated Nail Lounge</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-light text-primary tracking-wide leading-tight">
              Beautiful to the <span className="italic text-accent">Fingertips</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              With over 80+ glowing client reviews praising our manicure and pedicure spa rituals, Joie Salon is DHA Karachi's premier destination for luxurious nail artistry and deep hand/foot relaxation.
            </p>

            <div className="space-y-3 pt-2">
              {[
                "Epsom Salt & Botanical Essential Oil Soaks",
                "Gentle Callus Softening & Organic Exfoliation Scrubs",
                "Deep Dermal Moisture Masks & Warm Towel Wraps",
                "High-Gloss Long Lasting Gel Polish & Custom Accent Art"
              ].map((point, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button
                onClick={() => onBookService(nailServices[0])}
                className="px-8 py-4 rounded-full bg-accent hover:bg-accent-hover text-white font-semibold text-xs uppercase tracking-widest shadow-accent-glow transition-all flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Nail Care</span>
              </button>
            </div>
          </motion.div>

          {/* Right Image Feature */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden shadow-luxury aspect-[3/4]">
                <img
                  src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800"
                  alt="Classic Luxury Manicure"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="rounded-3xl overflow-hidden shadow-luxury aspect-[3/4] pt-8">
                <img
                  src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800"
                  alt="Deluxe Pedicure Spa Soak"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
