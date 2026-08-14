import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedCounter } from '../components/Counter';
import { siteConfig } from '../config/siteConfig';

export default function Stats() {
  const statItems = [
    {
      value: siteConfig.rating,
      suffix: "★",
      label: "Google Rating",
      subText: "Based on real client feedback"
    },
    {
      value: siteConfig.reviews,
      suffix: "+",
      label: "Verified Reviews",
      subText: "Top-rated in Phase 6 DHA"
    },
    {
      value: siteConfig.waxingReviews,
      suffix: "+",
      label: "Waxing Reviews",
      subText: "Praised for pain-free precision"
    },
    {
      value: siteConfig.maniPediReviews,
      suffix: "+",
      label: "Mani & Pedi Reviews",
      subText: "Highlighted for care & shine"
    }
  ];

  return (
    <section className="py-16 bg-primary text-white relative border-y border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {statItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="space-y-1"
            >
              <div className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-tight">
                {typeof item.value === 'number' && item.value % 1 !== 0 ? (
                  <span>{item.value}{item.suffix}</span>
                ) : (
                  <AnimatedCounter end={item.value} suffix={item.suffix} />
                )}
              </div>
              <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-accent-light pt-1">
                {item.label}
              </h3>
              <p className="text-[11px] text-slate-400 font-light hidden sm:block">
                {item.subText}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
