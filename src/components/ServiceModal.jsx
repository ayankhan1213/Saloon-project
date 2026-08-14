import React from 'react';
import Modal from './Modal';
import { Clock, Tag, CheckCircle2, Sparkles, Calendar } from 'lucide-react';

export default function ServiceModal({ service, isOpen, onClose, onBookService }) {
  if (!service) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-2xl">
      <div className="-m-6">
        {/* Hero Image Header */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-100">
          <img
            src={service.image}
            alt={service.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
          
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-accent text-white rounded-full shadow-md">
              {service.category}
            </span>
          </div>

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-wide text-white">
              {service.name}
            </h2>
            <div className="flex items-center gap-4 mt-2 text-xs font-medium text-slate-200">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-accent-light" />
                {service.duration}
              </span>
              <span>•</span>
              <span className="text-xl font-serif text-gold font-bold">
                {service.formattedPrice}
              </span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Description */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
              Overview
            </h4>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {service.description}
            </p>
          </div>

          {/* Included Features */}
          {service.included && service.included.length > 0 && (
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
              <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent" />
                What's Included in Treatment
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {service.included.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommended For */}
          {service.recommendedFor && (
            <div className="border-t border-slate-100 pt-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Recommended For:
              </span>
              <p className="text-sm text-slate-600 italic">
                "{service.recommendedFor}"
              </p>
            </div>
          )}

          {/* Booking CTA */}
          <div className="border-t border-slate-100 pt-6 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs text-slate-400 block">Total Investment</span>
              <span className="font-serif text-2xl font-bold text-primary">
                {service.formattedPrice}
              </span>
            </div>

            <button
              onClick={() => {
                onClose();
                onBookService(service);
              }}
              className="flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider px-6 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white shadow-accent-glow transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Book This Service</span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
