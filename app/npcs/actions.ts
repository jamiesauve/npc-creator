'use server'

import { neon } from '@neondatabase/serverless';

export async function getAges() {
  const sql = neon(process.env.DATABASE_URL!);
  const ages = await sql`SELECT * FROM age`;

  return ages;
}