import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, UserCheck, Eye, Calendar } from 'lucide-react';
import { teamData } from '../data/team';
import TeamModal from '../components/TeamModal';

export default function Team({ onOpenBooking }) {
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <section id="team" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Master Artisans</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl font-light text-primary tracking-wide">
            Meet the <span className="italic text-accent">Joie Specialists</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base font-light">
            Our team of internationally trained beauty artists is dedicated to bringing out your inner glow.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamData.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 hover:shadow-luxury transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-72 w-full overflow-hidden bg-slate-200">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-amber-900 flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{member.rating}</span>
                  </div>
                </div>

                <div className="p-6 space-y-2">
                  <h3 className="font-serif text-2xl font-semibold text-primary">{member.name}</h3>
                  <span className="text-xs font-bold uppercase tracking-wider text-accent block">
                    {member.role}
                  </span>
                  <p className="text-xs text-slate-500 italic pt-1">"{member.specialty}"</p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedMember(member)}
                  className="w-full py-2.5 rounded-xl border border-slate-200 hover:border-accent hover:bg-accent text-slate-700 hover:text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Profile</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Staff Profile Modal */}
      <TeamModal
        member={selectedMember}
        isOpen={!!selectedMember}
        onClose={() => setSelectedMember(null)}
        onBookWithStaff={() => {
          setSelectedMember(null);
          onOpenBooking();
        }}
      />
    </section>
  );
}
