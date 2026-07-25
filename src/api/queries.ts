import { createServerFn } from '@tanstack/react-start';
import { db } from '../db';
import { users, studios, classes, workshops } from '../db/schema';
import { eq } from 'drizzle-orm';

export const getUserProfile = createServerFn("GET", async () => {
  const result = await db.select().from(users).where(eq(users.id, 'usr_01')).limit(1);
  return result[0];
});

export const getStudios = createServerFn("GET", async () => {
  return await db.select().from(studios);
});

export const getClasses = createServerFn("GET", async () => {
  return await db.select().from(classes);
});

export const getWorkshops = createServerFn("GET", async () => {
  return await db.select().from(workshops);
});
