import { initialReviews } from "../data/reviews";

const STORAGE_KEY = "joie_salon_reviews";

export const reviewService = {
  getReviews: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Error reading reviews", e);
    }
    return initialReviews;
  },

  addReview: (reviewData) => {
    const newReview = {
      id: `rev-custom-${Date.now()}`,
      name: reviewData.name,
      rating: Number(reviewData.rating),
      date: "Just now",
      serviceTags: reviewData.serviceTags && reviewData.serviceTags.length > 0 
        ? reviewData.serviceTags 
        : ["Salon Service"],
      review: reviewData.review,
      verified: true
    };

    try {
      const current = reviewService.getReviews();
      const updated = [newReview, ...current];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error("Error adding review", e);
      return [newReview, ...initialReviews];
    }
  }
};
