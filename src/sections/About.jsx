import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Award, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';
import Modal from '../components/Modal';
import { siteConfig } from '../config/siteConfig';

const highlights = [
  {
    icon: Award,
    title: "Experienced Professionals",
    description: "Certified beauticians trained in top international techniques."
  },
  {
    icon: Sparkles,
    title: "Premium Beauty Services",
    description: "Imported luxury skincare formulations & OPI nail care."
  },
  {
    icon: ShieldCheck,
    title: "Relaxing Environment",
    description: "Private treatment rooms with ambient tranquility & warmth."
  },
  {
    icon: HeartHandshake,
    title: "Personalized Care",
    description: "Custom consultations tailored specifically to your skin & hair needs."
  }
];

export default function About({ onOpenBooking }) {
  const [aboutModalOpen, setAboutModalOpen] = useState(false);

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Editorial Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="grid grid-cols-12 gap-4">
              {/* Main Large Image */}
              <div className="col-span-8 rounded-3xl overflow-hidden shadow-luxury aspect-[3/4]">
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800"
                  alt="Joie Beauty Spa Atmosphere"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Supporting Secondary Card / Image */}
              <div className="col-span-4 space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-md aspect-[1/1]">
                  <img
                    src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=600"
                    alt="Luxury Pedicure Treatments"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-lg border border-slate-800">
                  <span className="font-serif text-3xl font-bold text-gold block">4.8★</span>
                  <span className="text-[11px] text-slate-300 font-medium tracking-wide">
                    Karachi's Favorite Women's Salon
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full">
              <span>About Joie Salon</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-light text-primary tracking-wide leading-tight">
              A Place to Pause. <br />
              <span className="italic text-accent">A Place to Glow.</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Nestled in the heart of Bukhari Commercial Area, Phase 6 DHA Karachi, <strong>Joie Salon</strong> was born out of a passion for refined beauty and serene relaxation. We believe salon visits shouldn't be rushed routines—they should be peaceful rituals of self-care.
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              From our signature Hydra-Facials and organic waxes to meticulously crafted nail art and blowouts, every service is performed using medical-grade hygiene standards and world-class beauty products.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold text-primary uppercase tracking-wider pt-1">{item.title}</h4>
                    <p className="text-[11px] text-slate-500">{item.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Discover Joie CTA */}
            <div className="pt-4">
              <button
                onClick={() => setAboutModalOpen(true)}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-accent group transition-colors"
              >
                <span>Discover Joie Salon Story</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

          </motion.div>

        </div>
      </div>

      {/* Detailed About Modal */}
      <Modal
        isOpen={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
        title="Welcome to Joie Salon"
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <p>
            Established in Defence Housing Authority, Karachi, <strong>{siteConfig.name}</strong> stands as a benchmark for high-end boutique beauty services tailored for women.
          </p>
          <p>
            Our Philosophy revolves around three core pillars:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-slate-700">
            <li><strong>Sanitation & Hygiene:</strong> Disposable liners, autoclaved metallic tools, and sanitized gowns for every single client.</li>
            <li><strong>Artistry & Skill:</strong> Continuous training for our hair artists, skin aestheticians, and nail technicians.</li>
            <li><strong>Comfort & Respect:</strong> A respectful, quiet, and welcoming atmosphere where you can pause and re-energize.</li>
          </ul>
          <p className="pt-2">
            Visit us today at {siteConfig.address} or book your appointment online.
          </p>
          <div className="pt-4 flex justify-end">
            <button
              onClick={() => {
                setAboutModalOpen(false);
                onOpenBooking();
              }}
              className="px-6 py-2.5 rounded-xl bg-accent text-white text-xs font-semibold uppercase tracking-wider hover:bg-accent-hover transition-all shadow-accent-glow"
            >
              Book Appointment Now
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
