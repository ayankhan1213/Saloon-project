import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Flower2, RefreshCw, Wand2 } from 'lucide-react';

const experiences = [
  {
    title: "Relax",
    subtitle: "Take a moment for yourself.",
    description: "Step away from daily chaos into an oasis of tranquility. Soft acoustic soundscapes, herbal teas, and gentle spa touch points.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800",
    icon: Flower2
  },
  {
    title: "Refresh",
    subtitle: "Professional beauty treatments.",
    description: "Reinvigorate your skin and body with medical-grade hydra-cleansing, cuticle renewal, and nourishing organic serums.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800",
    icon: RefreshCw
  },
  {
    title: "Transform",
    subtitle: "Leave feeling your best.",
    description: "Walk out with renewed confidence—whether it's a signature layered haircut, flawless balayage, or event glam makeup.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    icon: Wand2
  }
];

export default function Experience({ onOpenBooking }) {
  return (
    <section id="experience" className="py-24 bg-primary text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-light bg-white/10 px-3.5 py-1.5 rounded-full border border-white/10">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Pure Elegance</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl font-light tracking-wide text-white">
            The Joie <span className="italic text-accent-light">Experience</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base font-light max-w-xl mx-auto">
            Crafted for women who appreciate luxury, privacy, and impeccable salon care in Phase 6 DHA.
          </p>
        </div>

        {/* 3 Editorial Experience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="group relative rounded-3xl overflow-hidden glass-dark border border-white/15 shadow-luxury flex flex-col h-[460px]"
              >
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />

                {/* Card Content */}
                <div className="relative z-10 p-8 mt-auto space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-accent/30 backdrop-blur-md border border-white/20 flex items-center justify-center text-accent-light mb-4">
                    <Icon className="w-6 h-6" />
                  </div>

                  <span className="text-xs uppercase tracking-widest font-bold text-accent-light">
                    {item.title}
                  </span>

                  <h3 className="font-serif text-3xl font-light text-white leading-tight">
                    {item.subtitle}
                  </h3>

                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    {item.description}
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={onOpenBooking}
                      className="text-xs font-bold uppercase tracking-wider text-white hover:text-accent-light underline underline-offset-4 transition-colors"
                    >
                      Reserve Experience →
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
