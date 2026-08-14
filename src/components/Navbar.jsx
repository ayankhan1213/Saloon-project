import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Calendar, Search, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenBooking, onOpenMyAppointments }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Determine active section
      const sections = navItems.map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetEl = document.querySelector(href);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[9900] transition-all duration-300 ${
        scrolled
          ? 'glass-nav shadow-luxury py-3'
          : 'bg-gradient-to-b from-primary/80 via-primary/30 to-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#hero" className="group flex flex-col focus:outline-none">
            <span className={`font-serif text-2xl md:text-3xl font-light tracking-[0.25em] transition-colors ${
              scrolled ? 'text-primary' : 'text-white'
            }`}>
              JOIE
            </span>
            <span className={`text-[9px] tracking-[0.3em] font-medium uppercase -mt-1 ${
              scrolled ? 'text-accent' : 'text-accent-light'
            }`}>
              Salon & Beauty
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              const sectionId = item.href.substring(1);
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative text-xs tracking-widest uppercase font-medium transition-all duration-200 py-1 ${
                    scrolled
                      ? isActive
                        ? 'text-accent font-semibold'
                        : 'text-slate-700 hover:text-accent'
                      : isActive
                        ? 'text-white font-semibold'
                        : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full ${
                        scrolled ? 'bg-accent' : 'bg-white'
                      }`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* My Appointment lookup */}
            <button
              onClick={onOpenMyAppointments}
              className={`text-xs font-medium tracking-wider uppercase px-4 py-2 rounded-full border transition-all ${
                scrolled
                  ? 'border-slate-300 text-slate-700 hover:border-accent hover:text-accent'
                  : 'border-white/30 text-white hover:bg-white/10'
              }`}
            >
              My Booking
            </button>

            {/* Book Appointment CTA */}
            <button
              onClick={() => onOpenBooking()}
              className="group relative flex items-center gap-2 text-xs font-semibold tracking-wider uppercase px-5 py-2.5 rounded-full bg-accent hover:bg-accent-hover text-white shadow-accent-glow hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Calendar className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex items-center gap-2 sm:hidden">
            <button
              onClick={onOpenMyAppointments}
              className={`p-2 rounded-lg text-xs font-medium ${
                scrolled ? 'text-primary' : 'text-white'
              }`}
              aria-label="My Appointments"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg focus:outline-none ${
                scrolled ? 'text-primary' : 'text-white'
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-dark text-white border-t border-white/10 overflow-hidden shadow-luxury"
          >
            <div className="px-6 py-8 space-y-5">
              <div className="flex flex-col gap-4">
                {navItems.map((item) => {
                  const sectionId = item.href.substring(1);
                  const isActive = activeSection === sectionId;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`text-base font-serif tracking-widest uppercase transition-colors ${
                        isActive ? 'text-accent-light font-bold pl-2 border-l-2 border-accent' : 'text-slate-200 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenMyAppointments();
                  }}
                  className="w-full text-xs font-medium uppercase tracking-wider py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  Look Up My Booking
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full text-xs font-semibold uppercase tracking-wider py-3 rounded-xl bg-accent text-white shadow-accent-glow flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Book Appointment Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
