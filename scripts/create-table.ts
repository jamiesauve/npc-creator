import { neon } from '@neondatabase/serverless';

export const createTable = async () => {

  const sql = neon(process.env.DATABASE_URL!);
  const response = await sql`
  CREATE TABLE IF NOT EXISTS age (
    id SERIAL PRIMARY KEY,
    value TEXT UNIQUE
    );
    `;

  console.log('response', response);

  const readResponse = await sql`SELECT * FROM age LIMIT 1000`;

  console.log({ readResponse })

}
