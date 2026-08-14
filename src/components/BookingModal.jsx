import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { servicesData } from '../data/services';
import { generateTimeSlots, getMinBookingDate } from '../utils/helpers';
import { bookingService } from '../services/bookingService';
import { Check, Calendar, Clock, User, Phone, Mail, FileText, Sparkles, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';

export default function BookingModal({ isOpen, onClose, initialService, addToast }) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(getMinBookingDate());
  const [selectedTime, setSelectedTime] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  
  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    phone: "",
    email: "",
    notes: ""
  });

  const [createdBooking, setCreatedBooking] = useState(null);
  const [errors, setErrors] = useState({});

  const timeSlots = generateTimeSlots();
  const categories = ["All", "Hair", "Nails", "Skin", "Waxing", "Beauty"];

  useEffect(() => {
    if (isOpen) {
      if (initialService) {
        setSelectedService(initialService);
        setStep(2); // Jump directly to Date selection if service is pre-selected
      } else {
        setStep(1);
      }
      setCreatedBooking(null);
      setErrors({});
    }
  }, [isOpen, initialService]);

  const filteredServices = categoryFilter === "All"
    ? servicesData
    : servicesData.filter(s => s.category.toLowerCase() === categoryFilter.toLowerCase());

  const handleNextStep = () => {
    setErrors({});

    if (step === 1) {
      if (!selectedService) {
        setErrors({ service: "Please select a service to continue." });
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!selectedDate) {
        setErrors({ date: "Please choose a booking date." });
        return;
      }
      setStep(3);
    } else if (step === 3) {
      if (!selectedTime) {
        setErrors({ time: "Please pick an available time slot." });
        return;
      }
      setStep(4);
    } else if (step === 4) {
      const newErr = {};
      if (!customerDetails.name.trim()) newErr.name = "Full name is required.";
      if (!customerDetails.phone.trim()) newErr.phone = "Phone number is required.";
      
      if (Object.keys(newErr).length > 0) {
        setErrors(newErr);
        return;
      }
      setStep(5);
    }
  };

  const handleConfirmBooking = () => {
    const bookingResult = bookingService.createBooking({
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      price: selectedService.price,
      formattedPrice: selectedService.formattedPrice,
      duration: selectedService.duration,
      date: selectedDate,
      time: selectedTime,
      customerName: customerDetails.name,
      customerPhone: customerDetails.phone,
      customerEmail: customerDetails.email,
      notes: customerDetails.notes
    });

    setCreatedBooking(bookingResult);
    if (addToast) {
      addToast(`Appointment ${bookingResult.id} confirmed!`, 'success');
    }
  };

  const resetBookingForm = () => {
    setStep(1);
    setSelectedService(null);
    setSelectedDate(getMinBookingDate());
    setSelectedTime("");
    setCustomerDetails({ name: "", phone: "", email: "", notes: "" });
    setCreatedBooking(null);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={createdBooking ? "Appointment Confirmed" : `Book Appointment - Step ${step} of 5`}
      maxWidth="max-w-3xl"
    >
      {/* SUCCESS CONFIRMATION SCREEN */}
      {createdBooking ? (
        <div className="text-center py-6 px-4 space-y-6">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <h2 className="font-serif text-3xl font-bold text-primary">
              Your Appointment is Confirmed!
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              We look forward to pampering you at Joie Salon.
            </p>
          </div>

          {/* Booking Summary Box */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 max-w-md mx-auto text-left space-y-3">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200">
              <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Booking ID</span>
              <span className="font-mono text-sm font-bold text-accent px-2.5 py-1 bg-accent-light rounded-md">
                {createdBooking.id}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block font-medium">Service</span>
                <span className="text-slate-800 font-semibold">{createdBooking.serviceName}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Amount</span>
                <span className="text-primary font-bold">{createdBooking.formattedPrice}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Date</span>
                <span className="text-slate-800 font-medium">{createdBooking.date}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Time</span>
                <span className="text-slate-800 font-medium">{createdBooking.time}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Client Name</span>
                <span className="text-slate-800 font-medium">{createdBooking.customerName}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Phone</span>
                <span className="text-slate-800 font-medium">{createdBooking.customerPhone}</span>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Please save your Booking ID <span className="font-semibold text-primary">{createdBooking.id}</span> to view or cancel your appointment at any time under "My Booking".
          </p>

          <div className="flex items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                onClose();
                resetBookingForm();
              }}
              className="px-6 py-3 rounded-xl bg-slate-900 text-white font-medium text-xs uppercase tracking-wider hover:bg-primary transition-all"
            >
              Done
            </button>
            <button
              onClick={resetBookingForm}
              className="px-6 py-3 rounded-xl bg-accent text-white font-medium text-xs uppercase tracking-wider hover:bg-accent-hover transition-all"
            >
              Book Another
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Progress Bar Header */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    step === i
                      ? 'bg-accent text-white ring-4 ring-accent-light'
                      : step > i
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {step > i ? <Check className="w-4 h-4" /> : i}
                </div>
                <span className="text-[10px] text-slate-400 hidden sm:block mt-1 font-medium">
                  {i === 1 ? "Service" : i === 2 ? "Date" : i === 3 ? "Time" : i === 4 ? "Details" : "Confirm"}
                </span>
              </div>
            ))}
          </div>

          {/* STEP 1: SELECT SERVICE */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h4 className="font-serif text-xl font-semibold text-primary">Select Your Service</h4>
                <p className="text-xs text-slate-500">Filter by category or browse all available treatments.</p>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      categoryFilter === cat
                        ? 'bg-primary text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {errors.service && (
                <p className="text-xs text-rose-500 font-medium">{errors.service}</p>
              )}

              {/* Service Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[350px] overflow-y-auto pr-1">
                {filteredServices.map((srv) => {
                  const isSelected = selectedService?.id === srv.id;
                  return (
                    <div
                      key={srv.id}
                      onClick={() => {
                        setSelectedService(srv);
                        setErrors({});
                      }}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${
                        isSelected
                          ? 'border-accent bg-accent-light/40 shadow-sm ring-1 ring-accent'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <img
                        src={srv.image}
                        alt={srv.name}
                        className="w-14 h-14 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 truncate">{srv.name}</span>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />}
                        </div>
                        <span className="text-[11px] text-slate-500 block truncate">{srv.duration}</span>
                        <span className="text-xs font-serif font-bold text-primary block mt-0.5">{srv.formattedPrice}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: CHOOSE DATE */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h4 className="font-serif text-xl font-semibold text-primary">Choose Appointment Date</h4>
                <p className="text-xs text-slate-500">Selected Service: <span className="font-semibold text-primary">{selectedService?.name}</span> ({selectedService?.formattedPrice})</p>
              </div>

              {errors.date && (
                <p className="text-xs text-rose-500 font-medium">{errors.date}</p>
              )}

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center max-w-md mx-auto space-y-4">
                <Calendar className="w-10 h-10 text-accent mx-auto" />
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Select Date
                </label>
                <input
                  type="date"
                  min={getMinBookingDate()}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-medium text-slate-800 focus:ring-2 focus:ring-accent focus:outline-none"
                />
                <p className="text-xs text-slate-400">
                  Our salon is open 7 days a week from 10:00 AM to 7:30 PM.
                </p>
              </div>
            </div>
          )}

          {/* STEP 3: CHOOSE TIME */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h4 className="font-serif text-xl font-semibold text-primary">Choose Preferred Time Slot</h4>
                <p className="text-xs text-slate-500">Date: <span className="font-semibold text-primary">{selectedDate}</span></p>
              </div>

              {errors.time && (
                <p className="text-xs text-rose-500 font-medium">{errors.time}</p>
              )}

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-h-[300px] overflow-y-auto p-1">
                {timeSlots.map((slot) => {
                  const isSelected = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      onClick={() => {
                        setSelectedTime(slot);
                        setErrors({});
                      }}
                      className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-all flex items-center justify-center gap-1.5 ${
                        isSelected
                          ? 'bg-accent text-white border-accent shadow-md'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>{slot}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: CUSTOMER DETAILS */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <h4 className="font-serif text-xl font-semibold text-primary">Your Contact Details</h4>
                <p className="text-xs text-slate-500">We will send booking reminders to your provided phone number.</p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      placeholder="e.g. Mahnoor Faisal"
                      value={customerDetails.name}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, name: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none"
                    />
                  </div>
                  {errors.name && <p className="text-[11px] text-rose-500 mt-0.5">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number (WhatsApp) *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="tel"
                      placeholder="e.g. 0300 1234567"
                      value={customerDetails.phone}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, phone: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none"
                    />
                  </div>
                  {errors.phone && <p className="text-[11px] text-rose-500 mt-0.5">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address (Optional)</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="email"
                      placeholder="e.g. name@example.com"
                      value={customerDetails.email}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, email: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Special Notes / Preferences</label>
                  <div className="relative">
                    <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <textarea
                      rows={2}
                      placeholder="Any specific requests or sensitivities..."
                      value={customerDetails.notes}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, notes: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: CONFIRMATION SUMMARY */}
          {step === 5 && (
            <div className="space-y-4">
              <div>
                <h4 className="font-serif text-xl font-semibold text-primary">Review & Confirm</h4>
                <p className="text-xs text-slate-500">Please review your appointment summary before finalizing.</p>
              </div>

              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div>
                    <span className="text-xs text-slate-400 uppercase tracking-wider block">Service</span>
                    <span className="font-serif text-lg font-bold text-primary">{selectedService?.name}</span>
                  </div>
                  <span className="font-serif text-xl font-bold text-accent">{selectedService?.formattedPrice}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block font-medium">Date</span>
                    <span className="text-slate-800 font-semibold">{selectedDate}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Time Slot</span>
                    <span className="text-slate-800 font-semibold">{selectedTime}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Client Name</span>
                    <span className="text-slate-800 font-semibold">{customerDetails.name}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Phone</span>
                    <span className="text-slate-800 font-semibold">{customerDetails.phone}</span>
                  </div>
                </div>

                {customerDetails.notes && (
                  <div className="pt-2 border-t border-slate-200 text-xs">
                    <span className="text-slate-400 block font-medium">Notes</span>
                    <p className="text-slate-600 italic">{customerDetails.notes}</p>
                  </div>
                )}
              </div>

              <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-xs text-amber-800 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Payment is made at Joie Salon upon arrival. Cash & Cards accepted.</span>
              </div>
            </div>
          )}

          {/* Navigation Control Footer Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            {step > 1 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {step < 5 ? (
              <button
                onClick={handleNextStep}
                className="px-6 py-2.5 rounded-xl bg-accent text-white font-semibold text-xs uppercase tracking-wider hover:bg-accent-hover flex items-center gap-1.5 transition-all shadow-accent-glow"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleConfirmBooking}
                className="px-8 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg"
              >
                <Check className="w-4 h-4" />
                <span>Confirm Appointment</span>
              </button>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
