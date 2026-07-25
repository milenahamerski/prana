import { YogaClass, Workshop, Booking } from '../types';
import { MOCK_CLASSES, MOCK_WORKSHOPS, MOCK_BOOKINGS } from '../data/mockData';

let currentBookings = [...MOCK_BOOKINGS];

export const bookingService = {
  async getClasses(studioId?: string, date?: string, category?: string): Promise<YogaClass[]> {
    await new Promise((res) => setTimeout(res, 200));
    let result = [...MOCK_CLASSES];
    if (studioId) {
      result = result.filter((c) => c.studioId === studioId);
    }
    if (date) {
      result = result.filter((c) => c.date === date);
    }
    if (category && category !== 'All Styles') {
      result = result.filter((c) => c.category === category);
    }
    return result;
  },

  async getWorkshops(): Promise<Workshop[]> {
    await new Promise((res) => setTimeout(res, 200));
    return MOCK_WORKSHOPS;
  },

  async getUserBookings(): Promise<Booking[]> {
    await new Promise((res) => setTimeout(res, 200));
    return currentBookings;
  },

  async createBooking(targetClass: YogaClass): Promise<Booking> {
    await new Promise((res) => setTimeout(res, 400));
    const isFull = targetClass.bookedCount >= targetClass.capacity;
    const newBooking: Booking = {
      id: `bk_${Date.now()}`,
      classId: targetClass.id,
      className: targetClass.title,
      studioId: targetClass.studioId,
      studioName: targetClass.studioName,
      studioAddress: 'Studio Location',
      instructorName: targetClass.instructorName,
      date: targetClass.date,
      startTime: targetClass.startTime,
      endTime: targetClass.endTime,
      status: isFull ? 'waitlist' : 'confirmed',
      qrCode: `PRANA-BK-${Math.floor(10000 + Math.random() * 90000)}`,
      spotNumber: isFull ? 1 : targetClass.bookedCount + 1,
    };
    currentBookings = [newBooking, ...currentBookings];
    return newBooking;
  },

  async cancelBooking(bookingId: string): Promise<boolean> {
    await new Promise((res) => setTimeout(res, 300));
    currentBookings = currentBookings.filter((b) => b.id !== bookingId);
    return true;
  },
};
