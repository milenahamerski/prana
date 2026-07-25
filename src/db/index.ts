import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

// This is required to access process.env in Vite/TanStack start edge runtimes or node environments
const connectionString = process.env.DATABASE_URL || import.meta.env?.VITE_DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not set');
}

const sql = neon(connectionString);
export const db = drizzle(sql, { schema });
