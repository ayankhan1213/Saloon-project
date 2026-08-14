import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Wand2 } from 'lucide-react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

const transformations = [
  {
    id: "tf-1",
    category: "Hair Transformation",
    title: "Layered Volume & Soft Caramel Balayage",
    description: "From flat, single-toned dark hair to dimensional warm balayage with face-framing layers.",
    beforeImage: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800",
    afterImage: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "tf-2",
    category: "Nail Transformation",
    title: "Cuticle Care & Metallic Gel Accent Art",
    description: "Revitalized dry cuticles with a pristine Russian manicured base and gel foil work.",
    beforeImage: "https://images.unsplash.com/photo-1583001809863-22bd19f77744?auto=format&fit=crop&q=80&w=800",
    afterImage: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800"
  }
];

export default function BeforeAfter() {
  const [activeId, setActiveId] = useState("tf-1");
  const selectedTf = transformations.find(t => t.id === activeId) || transformations[0];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent bg-accent-light px-3.5 py-1.5 rounded-full">
            <Wand2 className="w-3.5 h-3.5" />
            <span>Real Results</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl font-light text-primary tracking-wide">
            Beauty <span className="italic text-accent">Transformations</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base font-light">
            Slide horizontally to see the incredible before & after results achieved by our master beauticians.
          </p>

          {/* Transformation Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            {transformations.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveId(t.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeId === t.id
                    ? 'bg-primary text-white shadow-luxury'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {t.category}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Slider Box */}
        <div className="max-w-3xl mx-auto">
          <BeforeAfterSlider
            beforeImage={selectedTf.beforeImage}
            afterImage={selectedTf.afterImage}
            title={selectedTf.title}
            description={selectedTf.description}
          />
        </div>

      </div>
    </section>
  );
}
