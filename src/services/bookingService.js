const STORAGE_KEY = "joie_salon_bookings";

export const bookingService = {
  getAllBookings: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Error reading bookings from LocalStorage", e);
      return [];
    }
  },

  getBookingById: (id) => {
    if (!id) return null;
    const cleanId = id.trim().toUpperCase();
    const bookings = bookingService.getAllBookings();
    return bookings.find(b => b.id === cleanId) || null;
  },

  createBooking: (details) => {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const bookingId = `JOIE-${new Date().getFullYear()}-${randomNum}`;
    
    const newBooking = {
      id: bookingId,
      serviceId: details.serviceId,
      serviceName: details.serviceName,
      price: details.price,
      formattedPrice: details.formattedPrice,
      duration: details.duration,
      date: details.date,
      time: details.time,
      customerName: details.customerName,
      customerPhone: details.customerPhone,
      customerEmail: details.customerEmail || "Not provided",
      notes: details.notes || "",
      status: "Confirmed",
      createdAt: new Date().toISOString()
    };

    try {
      const existing = bookingService.getAllBookings();
      const updated = [newBooking, ...existing];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Error saving booking to LocalStorage", e);
    }

    return newBooking;
  },

  cancelBooking: (id) => {
    const cleanId = id.trim().toUpperCase();
    try {
      const bookings = bookingService.getAllBookings();
      const updated = bookings.map(b => {
        if (b.id === cleanId) {
          return { ...b, status: "Cancelled", cancelledAt: new Date().toISOString() };
        }
        return b;
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return true;
    } catch (e) {
      console.error("Error cancelling booking", e);
      return false;
    }
  }
};
