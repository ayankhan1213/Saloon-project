const STORAGE_KEY = "joie_salon_contacts";

export const contactService = {
  submitContact: (formData) => {
    const message = {
      id: `msg-${Date.now()}`,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      service: formData.service || "General Inquiry",
      message: formData.message,
      submittedAt: new Date().toISOString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      localStorage.setItem(STORAGE_KEY, JSON.stringify([message, ...existing]));
    } catch (e) {
      console.error("Error saving contact message", e);
    }

    return message;
  }
};
