export const generateTimeSlots = () => {
  const slots = [];
  // 10:00 AM to 7:30 PM (19:30)
  const times = [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", 
    "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", 
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", 
    "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM", 
    "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM"
  ];
  return times;
};

export const formatPKR = (amount) => {
  return `PKR ${Number(amount).toLocaleString('en-PK')}`;
};

export const getMinBookingDate = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};
