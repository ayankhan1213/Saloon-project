import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, MessageCircle, ExternalLink } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Location() {
  const encodedMsg = encodeURIComponent("Hello Joie Salon, I am asking about your location in Phase 6 DHA.");
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodedMsg}`;

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-light bg-white/10 px-3.5 py-1.5 rounded-full border border-white/10">
              <MapPin className="w-3.5 h-3.5 text-accent-light" />
              <span>Salon Location</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-light tracking-wide text-white leading-tight">
              Visit <span className="italic text-accent-light">Joie Salon</span>
            </h2>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <MapPin className="w-6 h-6 text-accent-light shrink-0 mt-1" />
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-300">Address</h4>
                  <p className="text-sm font-medium text-white mt-0.5 leading-relaxed">
                    {siteConfig.address}
                  </p>
                  <span className="text-xs text-slate-400 block mt-1">
                    Google Plus Code: {siteConfig.googlePlusCode}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <Phone className="w-5 h-5 text-accent-light shrink-0" />
                  <div>
                    <h4 className="text-[11px] uppercase font-bold text-slate-400">Phone Hotline</h4>
                    <a href={`tel:${siteConfig.phoneRaw}`} className="text-sm font-bold text-white hover:text-accent-light transition-colors">
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <Clock className="w-5 h-5 text-accent-light shrink-0" />
                  <div>
                    <h4 className="text-[11px] uppercase font-bold text-slate-400">Opening Hours</h4>
                    <span className="text-sm font-bold text-emerald-400">
                      {siteConfig.hours}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all shadow-accent-glow"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider border border-white/20 flex items-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Call Salon</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Right Google Maps Interactive Card Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/15 aspect-[4/3] bg-slate-800">
              <iframe
                title="Joie Salon Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.579483017772!2d67.0673!3d24.8094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33cf8527a089d%3A0xb35e38fa2e0225d3!2sBukhari%20Commercial%20Area%20Phase%206%20Defence%20Housing%20Authority%2C%20Karachi!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'contrast(1.1)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              
              <div className="absolute bottom-4 right-4 bg-primary/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20 text-[11px] font-medium text-slate-200 flex items-center gap-1.5">
                <span>Phase 6 DHA Karachi</span>
                <ExternalLink className="w-3 h-3 text-accent-light" />
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
