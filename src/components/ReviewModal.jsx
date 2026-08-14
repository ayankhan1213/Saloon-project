import React, { useState } from 'react';
import Modal from './Modal';
import { Star, Send } from 'lucide-react';
import { reviewService } from '../services/reviewService';

export default function ReviewModal({ isOpen, onClose, onReviewAdded, addToast }) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [serviceCategory, setServiceCategory] = useState("Manicure & Pedicure");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!reviewText.trim()) {
      setError("Please write a brief review.");
      return;
    }

    const updatedReviews = reviewService.addReview({
      name: name.trim(),
      rating,
      serviceTags: [serviceCategory],
      review: reviewText.trim()
    });

    if (onReviewAdded) onReviewAdded(updatedReviews);
    if (addToast) addToast("Thank you! Your review has been submitted.", "success");

    setName("");
    setRating(5);
    setReviewText("");
    setError("");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Share Your Experience" maxWidth="max-w-lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Your Rating *</label>
          <div className="flex items-center gap-1.5 py-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                className="p-1 focus:outline-none transition-transform hover:scale-110"
              >
                <Star
                  className={`w-7 h-7 ${
                    (hoverRating || rating) >= star
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-slate-300'
                  }`}
                />
              </button>
            ))}
            <span className="ml-2 text-xs font-semibold text-slate-600">
              {rating} / 5 Stars
            </span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
          <input
            type="text"
            placeholder="e.g. Mahnoor Faisal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Service Received</label>
          <select
            value={serviceCategory}
            onChange={(e) => setServiceCategory(e.target.value)}
            className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none"
          >
            <option value="Manicure & Pedicure">Manicure & Pedicure</option>
            <option value="Facial & Skincare">Facial & Skincare</option>
            <option value="Hair Cut & Blow Dry">Hair Cut & Blow Dry</option>
            <option value="Waxing Service">Waxing Service</option>
            <option value="Bridal & Event Glam">Bridal & Event Glam</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Your Review *</label>
          <textarea
            rows={4}
            placeholder="Tell us about your salon experience at Joie Salon..."
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none"
          />
        </div>

        {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all shadow-accent-glow"
          >
            <Send className="w-4 h-4" />
            <span>Submit Review</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}
