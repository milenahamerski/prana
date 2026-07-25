import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';
import * as dotenv from 'dotenv';
import { INITIAL_USER_PROFILE, MOCK_STUDIOS, MOCK_CLASSES, MOCK_WORKSHOPS } from '../data/mockData';

dotenv.config();

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

async function seed() {
  console.log('Seeding database...');
  try {
    // 1. Seed Users
    await db.insert(schema.users).values({
      id: INITIAL_USER_PROFILE.id,
      name: INITIAL_USER_PROFILE.name,
      email: INITIAL_USER_PROFILE.email,
      phone: INITIAL_USER_PROFILE.phone,
      avatarUrl: INITIAL_USER_PROFILE.avatarUrl,
      streakDays: INITIAL_USER_PROFILE.streakDays,
      totalPracticeHours: INITIAL_USER_PROFILE.totalPracticeHours,
      completedSessions: INITIAL_USER_PROFILE.completedSessions,
      lotusPoints: INITIAL_USER_PROFILE.lotusPoints,
      savedStudioIds: INITIAL_USER_PROFILE.savedStudioIds,
      language: INITIAL_USER_PROFILE.language,
      theme: INITIAL_USER_PROFILE.theme,
      notificationsEnabled: INITIAL_USER_PROFILE.notificationsEnabled,
      locationEnabled: INITIAL_USER_PROFILE.locationEnabled,
    }).onConflictDoNothing();
    console.log('Users seeded');

    // 2. Seed Studios
    for (const studio of MOCK_STUDIOS) {
      await db.insert(schema.studios).values({
        id: studio.id,
        name: studio.name,
        tagline: studio.tagline,
        description: studio.description,
        address: studio.address,
        city: studio.city,
        neighborhood: studio.neighborhood,
        distanceKm: studio.distanceKm,
        rating: studio.rating,
        reviewCount: studio.reviewCount,
        imageUrl: studio.imageUrl,
        galleryImages: studio.galleryImages,
        amenities: studio.amenities,
        phone: studio.phone,
        whatsapp: studio.whatsapp,
        website: studio.website,
        openingHours: studio.openingHours,
        latitude: studio.latitude,
        longitude: studio.longitude,
        instructors: studio.instructors,
      }).onConflictDoNothing();
    }
    console.log('Studios seeded');

    // 3. Seed Classes
    for (const cls of MOCK_CLASSES) {
      await db.insert(schema.classes).values({
        id: cls.id,
        studioId: cls.studioId,
        studioName: cls.studioName,
        title: cls.title,
        instructorName: cls.instructorName,
        instructorAvatar: cls.instructorAvatar,
        date: cls.date,
        startTime: cls.startTime,
        endTime: cls.endTime,
        category: cls.category,
        level: cls.level,
        capacity: cls.capacity,
        bookedCount: cls.bookedCount,
        room: cls.room,
        price: cls.price,
        isWaitlistEnabled: cls.isWaitlistEnabled,
      }).onConflictDoNothing();
    }
    console.log('Classes seeded');

    // 4. Seed Workshops
    for (const wk of MOCK_WORKSHOPS) {
      await db.insert(schema.workshops).values({
        id: wk.id,
        studioId: wk.studioId,
        studioName: wk.studioName,
        title: wk.title,
        description: wk.description,
        guestInstructor: wk.guestInstructor,
        date: wk.date,
        startTime: wk.startTime,
        endTime: wk.endTime,
        capacity: wk.capacity,
        bookedCount: wk.bookedCount,
        price: wk.price,
        category: wk.category,
        imageUrl: wk.imageUrl,
      }).onConflictDoNothing();
    }
    console.log('Workshops seeded');
    console.log('Seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

seed();
