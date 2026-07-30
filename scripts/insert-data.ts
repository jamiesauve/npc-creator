import { neon } from '@neondatabase/serverless';

// export const insertData = async () => {

//   const sql = neon(process.env.DATABASE_URL!);
//   const response = await sql`
//   INSERT INTO age (value)
//   VALUES
//   ('child'),
//   ('young'),
//   ('middle-aged'),
//   ('old')
//     `;

//   console.log('response', response);

//   const readResponse = await sql`SELECT * FROM age LIMIT 1000`;

//   console.log({ readResponse })

// }
