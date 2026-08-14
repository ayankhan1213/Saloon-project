import React, { useState } from 'react';
import Modal from './Modal';
import { bookingService } from '../services/bookingService';
import { Search, Calendar, Clock, User, Phone, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

export default function MyAppointmentModal({ isOpen, onClose, addToast }) {
  const [searchId, setSearchId] = useState("");
  const [appointment, setAppointment] = useState(null);
  const [searched, setSearched] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    const found = bookingService.getBookingById(searchId);
    setAppointment(found);
    setSearched(true);
    setShowCancelConfirm(false);
  };

  const handleCancelBooking = () => {
    if (!appointment) return;
    const success = bookingService.cancelBooking(appointment.id);
    if (success) {
      setAppointment({ ...appointment, status: "Cancelled" });
      setShowCancelConfirm(false);
      if (addToast) addToast("Appointment has been cancelled.", "info");
    }
  };

  const handleReset = () => {
    setSearchId("");
    setAppointment(null);
    setSearched(false);
    setShowCancelConfirm(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="My Appointment Status" maxWidth="max-w-xl">
      <div className="space-y-6">
        {/* Search Input Bar */}
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Enter Booking ID e.g. JOIE-2026-48291"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none uppercase font-mono"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-primary text-white font-semibold text-xs uppercase tracking-wider hover:bg-primary-dark transition-all"
          >
            Track
          </button>
        </form>

        {/* Appointment Result Card */}
        {searched && appointment ? (
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-start pb-3 border-b border-slate-200">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Booking ID</span>
                <h4 className="font-mono text-base font-bold text-accent">{appointment.id}</h4>
              </div>

              {/* Status Badge */}
              <span
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  appointment.status === 'Confirmed'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-rose-100 text-rose-700'
                }`}
              >
                {appointment.status === 'Confirmed' ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <XCircle className="w-3.5 h-3.5" />
                )}
                {appointment.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-400 block font-medium">Service</span>
                <span className="text-slate-900 font-bold">{appointment.serviceName}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Price</span>
                <span className="text-primary font-bold">{appointment.formattedPrice}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Date</span>
                <span className="text-slate-800 font-medium">{appointment.date}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Time</span>
                <span className="text-slate-800 font-medium">{appointment.time}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Client</span>
                <span className="text-slate-800 font-medium">{appointment.customerName}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Phone</span>
                <span className="text-slate-800 font-medium">{appointment.customerPhone}</span>
              </div>
            </div>

            {/* Cancel Action */}
            {appointment.status === 'Confirmed' && !showCancelConfirm && (
              <div className="pt-4 border-t border-slate-200 flex justify-end">
                <button
                  onClick={() => setShowCancelConfirm(true)}
                  className="text-xs text-rose-600 hover:text-rose-700 font-semibold underline underline-offset-4"
                >
                  Cancel Appointment
                </button>
              </div>
            )}

            {/* Cancel Confirmation Prompt */}
            {showCancelConfirm && (
              <div className="bg-rose-50 p-4 rounded-xl border border-rose-200 space-y-3 mt-4">
                <div className="flex items-center gap-2 text-rose-800 text-xs font-semibold">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>Are you sure you want to cancel this booking?</span>
                </div>
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={() => setShowCancelConfirm(false)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-200"
                  >
                    Keep Booking
                  </button>
                  <button
                    onClick={handleCancelBooking}
                    className="px-4 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700"
                  >
                    Confirm Cancellation
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : searched && !appointment ? (
          <div className="text-center py-8 bg-slate-50 rounded-2xl border border-slate-200">
            <XCircle className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <h4 className="text-sm font-semibold text-slate-700">No Booking Found</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
              We couldn't find any appointment matching "{searchId}". Please check your booking code.
            </p>
          </div>
        ) : (
          <div className="text-center py-6 text-xs text-slate-400">
            Enter your booking reference above to track status or cancel your appointment.
          </div>
        )}
      </div>
    </Modal>
  );
}
