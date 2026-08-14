import React, { useState, useRef, useCallback, useEffect } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({ beforeImage, afterImage, title, description }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPos(percentage);
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleTouchStart = () => setIsDragging(true);

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    const handleMouseMove = (e) => {
      if (isDragging) handleMove(e.clientX);
    };
    const handleTouchMove = (e) => {
      if (isDragging && e.touches[0]) handleMove(e.touches[0].clientX);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMove]);

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-luxury border border-slate-100 flex flex-col space-y-4">
      {/* Slider Container */}
      <div
        ref={containerRef}
        onClick={(e) => handleMove(e.clientX)}
        className="relative w-full h-[320px] sm:h-[400px] rounded-xl overflow-hidden select-none cursor-ew-resize touch-none"
      >
        {/* AFTER Image (Background) */}
        <img
          src={afterImage}
          alt="After Transformation"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <span className="absolute top-4 right-4 bg-primary/80 backdrop-blur-md text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full z-10 shadow-md">
          AFTER
        </span>

        {/* BEFORE Image (Clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={beforeImage}
            alt="Before Transformation"
            className="absolute inset-0 w-full h-full object-cover max-w-none"
            style={{ width: containerRef.current ? containerRef.current.clientWidth : '100%' }}
          />
          <span className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full z-10 shadow-md">
            BEFORE
          </span>
        </div>

        {/* Vertical Drag Handle Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-20"
          style={{ left: `${sliderPos}%` }}
        >
          <button
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            aria-label="Drag before and after slider"
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-accent text-white shadow-luxury flex items-center justify-center border-2 border-white cursor-ew-resize hover:scale-110 active:scale-95 transition-transform"
          >
            <MoveHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Description Meta */}
      {title && (
        <div className="pt-2">
          <h4 className="font-serif text-xl font-bold text-primary">{title}</h4>
          {description && <p className="text-xs text-slate-500 mt-1">{description}</p>}
        </div>
      )}
    </div>
  );
}
