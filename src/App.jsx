import React, { useState } from 'react';
import Preloader from './components/Preloader';
import Toast from './components/Toast';
import WhatsAppButton from './components/WhatsAppButton';
import { ScrollProgress, BackToTop } from './components/ScrollProgress';
import Navbar from './components/Navbar';
import ServiceModal from './components/ServiceModal';
import BookingModal from './components/BookingModal';
import MyAppointmentModal from './components/MyAppointmentModal';
import ReviewModal from './components/ReviewModal';
import PolicyModal from './components/PolicyModal';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Stats from './sections/Stats';
import Services from './sections/Services';
import Experience from './sections/Experience';
import ManicurePediFeature from './sections/ManicurePediFeature';
import FacialFeature from './sections/FacialFeature';
import WaxingFeature from './sections/WaxingFeature';
import Offers from './sections/Offers';
import Team from './sections/Team';
import BeforeAfter from './sections/BeforeAfter';
import Reviews from './sections/Reviews';
import Gallery from './sections/Gallery';
import FAQ from './sections/FAQ';
import Location from './sections/Location';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

// Services
import { reviewService } from './services/reviewService';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState([]);
  
  // Modals state
  const [selectedService, setSelectedService] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingInitialService, setBookingInitialService] = useState(null);
  const [myAppointmentsOpen, setMyAppointmentsOpen] = useState(false);
  const [writeReviewOpen, setWriteReviewOpen] = useState(false);
  const [policyType, setPolicyType] = useState(null);

  // Reviews state
  const [reviewsList, setReviewsList] = useState(() => reviewService.getReviews());

  // Toast Helper
  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Open booking with optional preselected service
  const handleOpenBooking = (service = null) => {
    setBookingInitialService(service);
    setBookingOpen(true);
  };

  const handleExploreServices = () => {
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-primary-light text-neutral-dark selection:bg-accent selection:text-white">
      {/* 1. Preloader */}
      <Preloader onComplete={() => setLoading(false)} />

      {/* 2. Scroll Progress Bar */}
      <ScrollProgress />

      {/* 3. Floating Toasts */}
      <Toast toasts={toasts} removeToast={removeToast} />

      {/* 4. Floating WhatsApp CTA */}
      <WhatsAppButton />

      {/* 5. Back To Top Floating Button */}
      <BackToTop />

      {/* 6. Sticky Navbar */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onOpenMyAppointments={() => setMyAppointmentsOpen(true)}
      />

      {/* Main Page Content */}
      <main>
        {/* HERO SECTION */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onExploreServices={handleExploreServices}
        />

        {/* ABOUT SECTION */}
        <About onOpenBooking={() => handleOpenBooking()} />

        {/* TRUST & STATS COUNTER SECTION */}
        <Stats />

        {/* SERVICES & FILTER SECTION */}
        <Services
          onSelectService={(srv) => setSelectedService(srv)}
          onBookService={(srv) => handleOpenBooking(srv)}
        />

        {/* FEATURED EXPERIENCE SECTION */}
        <Experience onOpenBooking={() => handleOpenBooking()} />

        {/* MANICURE & PEDICURE DEDICATED FEATURE */}
        <ManicurePediFeature onBookService={(srv) => handleOpenBooking(srv)} />

        {/* FACIAL & SKINCARE FEATURE */}
        <FacialFeature onBookService={(srv) => handleOpenBooking(srv)} />

        {/* WAXING FEATURE */}
        <WaxingFeature onBookService={(srv) => handleOpenBooking(srv)} />

        {/* SPECIAL OFFERS & PACKAGES */}
        <Offers onBookService={(srv) => handleOpenBooking(srv)} />

        {/* TEAM & BEAUTY SPECIALISTS */}
        <Team onOpenBooking={() => handleOpenBooking()} />

        {/* BEFORE & AFTER TRANSFORMATIONS */}
        <BeforeAfter />

        {/* REVIEWS & CAROUSEL */}
        <Reviews
          reviews={reviewsList}
          onOpenWriteReview={() => setWriteReviewOpen(true)}
        />

        {/* LUXURY GALLERY & LIGHTBOX */}
        <Gallery />

        {/* FAQ ACCORDION */}
        <FAQ />

        {/* LOCATION & GOOGLE MAPS */}
        <Location />

        {/* CONTACT FORM */}
        <Contact addToast={addToast} />
      </main>

      {/* FOOTER */}
      <Footer
        onOpenPolicy={(type) => setPolicyType(type)}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* ALL MODALS */}
      {/* 1. Service Details Modal */}
      <ServiceModal
        service={selectedService}
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(srv) => handleOpenBooking(srv)}
      />

      {/* 2. Multi-Step Booking Modal */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialService={bookingInitialService}
        addToast={addToast}
      />

      {/* 3. My Appointment Lookup Modal */}
      <MyAppointmentModal
        isOpen={myAppointmentsOpen}
        onClose={() => setMyAppointmentsOpen(false)}
        addToast={addToast}
      />

      {/* 4. Write a Review Modal */}
      <ReviewModal
        isOpen={writeReviewOpen}
        onClose={() => setWriteReviewOpen(false)}
        onReviewAdded={(newList) => setReviewsList(newList)}
        addToast={addToast}
      />

      {/* 5. Policy & Terms Modal */}
      <PolicyModal
        type={policyType}
        isOpen={!!policyType}
        onClose={() => setPolicyType(null)}
      />
    </div>
  );
}
