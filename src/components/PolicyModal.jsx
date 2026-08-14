import React from 'react';
import Modal from './Modal';
import { siteConfig } from '../config/siteConfig';

export default function PolicyModal({ type, isOpen, onClose }) {
  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isPrivacy ? "Privacy Policy" : "Terms & Conditions"}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
        <p className="font-medium text-slate-800">
          Last Updated: August 2026 | {siteConfig.name} - Phase 6 DHA, Karachi
        </p>

        {isPrivacy ? (
          <>
            <h4 className="font-serif text-lg font-bold text-primary mt-4">1. Information We Collect</h4>
            <p>
              At {siteConfig.name}, we value your privacy. We collect personal information such as your name, contact phone number, email address, and service preferences solely for managing your appointment bookings and providing tailored beauty recommendations.
            </p>

            <h4 className="font-serif text-lg font-bold text-primary mt-4">2. Use of Your Data</h4>
            <p>
              Your contact details are used to confirm appointments, send WhatsApp or SMS reminders, and provide customer support. We do not sell, rent, or trade your personal information to third parties.
            </p>

            <h4 className="font-serif text-lg font-bold text-primary mt-4">3. Local Data Persistence</h4>
            <p>
              This web application utilizes browser LocalStorage to retain your active booking records and reviews locally on your device for seamless appointment management.
            </p>
          </>
        ) : (
          <>
            <h4 className="font-serif text-lg font-bold text-primary mt-4">1. Appointment Booking & Punctuality</h4>
            <p>
              We kindly ask clients to arrive 10 minutes prior to their scheduled appointment time. If you are running more than 15 minutes late, we may need to reschedule or adjust treatment duration to accommodate subsequent guests.
            </p>

            <h4 className="font-serif text-lg font-bold text-primary mt-4">2. Cancellations & Rescheduling</h4>
            <p>
              If you need to cancel or reschedule, please notify us at least 2 hours in advance via our "My Booking" tool on the website or via WhatsApp at {siteConfig.phone}.
            </p>

            <h4 className="font-serif text-lg font-bold text-primary mt-4">3. Hygiene & Safety Standards</h4>
            <p>
              All salon instruments undergo medical-grade sterilization prior to each use. Single-use towels and disposable tools are utilized for all waxing and facial treatments.
            </p>
          </>
        )}
      </div>
    </Modal>
  );
}
