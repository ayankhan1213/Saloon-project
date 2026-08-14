import React from 'react';
import { motion } from 'framer-motion';
import { Tag, Sparkles, Check, Calendar } from 'lucide-react';
import { offersData } from '../data/offers';
import { servicesData } from '../data/services';

export default function Offers({ onBookService }) {
  const handleBookOffer = (offer) => {
    // Map offer to dummy service format for booking flow
    const packageService = {
      id: offer.id,
      name: `PACKAGE: ${offer.title}`,
      category: "Special Package",
      price: offer.price,
      formattedPrice: offer.formattedPrice,
      duration: "120 mins",
      description: offer.description
    };
    onBookService(packageService);
  };

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full">
            <Tag className="w-3.5 h-3.5" />
            <span>Limited Time Spa Rituals</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl font-light text-primary tracking-wide">
            Special <span className="italic text-accent">Offers & Bundles</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base font-light">
            Enjoy exclusive combination packages crafted for total head-to-toe pampering at incredible values.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offersData.map((offer, idx) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-luxury border border-slate-200/80 hover:border-accent flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Top Discount Badge */}
              <div className="flex items-center justify-between mb-6">
                <span className="px-3.5 py-1 bg-accent-light text-accent text-xs font-bold uppercase tracking-wider rounded-full">
                  {offer.badge}
                </span>
                <span className="px-3 py-1 bg-rose-100 text-rose-700 text-xs font-bold rounded-full">
                  {offer.discount}
                </span>
              </div>

              <div className="space-y-4">
                <h3 className="font-serif text-3xl font-light text-primary">{offer.title}</h3>
                
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-4xl font-bold text-primary">{offer.formattedPrice}</span>
                  <span className="text-xs text-slate-400 line-through">{offer.originalPrice}</span>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">{offer.description}</p>

                {/* Included List */}
                <div className="pt-2 space-y-2 border-t border-slate-100">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block">
                    Package Includes:
                  </span>
                  {offer.included.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => handleBookOffer(offer)}
                  className="w-full py-3.5 rounded-2xl bg-accent hover:bg-accent-hover text-white font-semibold text-xs uppercase tracking-widest shadow-accent-glow transition-all flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Package</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
