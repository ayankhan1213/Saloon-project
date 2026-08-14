import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Calendar, CheckCircle2 } from 'lucide-react';
import { servicesData } from '../data/services';

export default function WaxingFeature({ onBookService }) {
  const waxingService = servicesData.find(s => s.id === "srv-10") || servicesData[0];

  const waxingAreas = [
    { name: "Full Body Silk Wax", price: "PKR 7,500", desc: "Complete body hair removal with hypoallergenic aloe wax." },
    { name: "Full Arms & Legs", price: "PKR 3,800", desc: "Honey wax application for silky soft arms & legs." },
    { name: "Facial Waxing & Threading", price: "PKR 2,200", desc: "Gentle facial hair removal for sensitive skin." },
    { name: "Underarms & Precision Trim", price: "PKR 1,500", desc: "Soothing aloe vera post-wax treatment included." }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Hygienic & Pain-Free Hair Removal</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl font-light text-primary tracking-wide">
            Smooth <span className="italic text-accent">Confidence</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base font-light">
            With 97+ verified reviews praising our gentle wax formulas, Joie Salon provides maximum comfort, disposable hygiene, and velvety smoothness.
          </p>
        </div>

        {/* Waxing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {waxingAreas.map((area, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-accent hover:shadow-luxury transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent mb-2">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-primary">{area.name}</h3>
                <span className="text-xs font-bold text-accent block">{area.price}</span>
                <p className="text-xs text-slate-500 font-light leading-relaxed">{area.desc}</p>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => onBookService(waxingService)}
                  className="w-full py-2.5 rounded-xl border border-slate-300 hover:border-accent hover:bg-accent text-slate-700 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Waxing</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
