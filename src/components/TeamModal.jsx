import React from 'react';
import Modal from './Modal';
import { Star, Award, CheckCircle2, Calendar } from 'lucide-react';

export default function TeamModal({ member, isOpen, onClose, onBookWithStaff }) {
  if (!member) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-xl">
      <div className="-m-6">
        <div className="relative h-60 w-full overflow-hidden bg-slate-100">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="px-3 py-1 bg-accent/90 text-white rounded-full text-[10px] uppercase font-bold tracking-widest">
              {member.experience} Experience
            </span>
            <h3 className="font-serif text-3xl font-light tracking-wide text-white mt-1">
              {member.name}
            </h3>
            <p className="text-xs text-accent-light font-medium">{member.role}</p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Specialty</span>
              <span className="text-xs font-bold text-slate-800">{member.specialty}</span>
            </div>
            <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-3 py-1 rounded-lg">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-xs font-bold text-amber-900">{member.rating}</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">About & Background</h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{member.bio}</p>
          </div>

          {member.certifications && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-accent" />
                Certifications & Training
              </h4>
              <div className="space-y-1.5">
                {member.certifications.map((cert, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              onClick={() => {
                onClose();
                if (onBookWithStaff) onBookWithStaff();
              }}
              className="px-6 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all shadow-accent-glow"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
