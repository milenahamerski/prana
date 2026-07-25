export type ThemeMode = 'light' | 'dark';
export type Language = 'en' | 'pt-BR';

export type UserRole = 'student' | 'studio' | 'admin';

export interface Instructor {
  id: string;
  name: string;
  bio: string;
  photoUrl: string;
  rating: number;
  specialties: string[];
}

export interface Studio {
  id: string;
  name: string;
  tagline: string;
  description: string;
  address: string;
  city: string;
  neighborhood: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  galleryImages: string[];
  amenities: string[];
  phone: string;
  whatsapp: string;
  website: string;
  openingHours: Record<string, string>;
  latitude: number;
  longitude: number;
  instructors: Instructor[];
  isFavorite?: boolean;
}

export type ClassCategory = 'Vinyasa' | 'Hatha' | 'Yin' | 'Meditation' | 'Kundalini' | 'Ashtanga' | 'Restorative';
export type ClassLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';

export interface YogaClass {
  id: string;
  studioId: string;
  studioName: string;
  title: string;
  instructorName: string;
  instructorAvatar: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  category: ClassCategory;
  level: ClassLevel;
  capacity: number;
  bookedCount: number;
  room: string;
  price: number;
  isWaitlistEnabled: boolean;
}

export interface Workshop {
  id: string;
  studioId: string;
  studioName: string;
  title: string;
  description: string;
  guestInstructor: string;
  date: string;
  startTime: string;
  endTime: string;
  capacity: number;
  bookedCount: number;
  price: number;
  category: string;
  imageUrl: string;
}

export interface Review {
  id: string;
  studioId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  date: string;
  comment: string;
  classTitle?: string;
}

export type BookingStatus = 'confirmed' | 'waitlist' | 'canceled' | 'completed';

export interface Booking {
  id: string;
  classId: string;
  className: string;
  studioId: string;
  studioName: string;
  studioAddress: string;
  instructorName: string;
  date: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;
  qrCode: string;
  spotNumber?: number;
}

export interface ChakraAchievement {
  id: string;
  name: string;
  chakra: 'Root' | 'Sacral' | 'Solar Plexus' | 'Heart' | 'Throat' | 'Third Eye' | 'Crown';
  description: string;
  color: string;
  isUnlocked: boolean;
  unlockedDate?: string;
  progressPercent: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl: string;
  streakDays: number;
  totalPracticeHours: number;
  completedSessions: number;
  lotusPoints: number;
  savedStudioIds: string[];
  language: Language;
  theme: ThemeMode;
  notificationsEnabled: boolean;
  locationEnabled: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'booking' | 'waitlist' | 'studio' | 'system';
  isRead: boolean;
}
