import { auth } from '@/lib/auth/server';
import Link from 'next/link';
import { neon } from '@neondatabase/serverless';

async function getData() {
  const sql = neon(process.env.DATABASE_URL!);
  const response = await sql`SELECT version()`;
  return response[0].version;


}

async function getAges() {
  const sql = neon(process.env.DATABASE_URL!);
  const ages = await sql`SELECT * FROM age`;
  console.log({ ages })

  return ages;
}

// Server components using auth methods must be rendered dynamically
export const dynamic = 'force-dynamic';

export default async function Home() {
  const { data: session } = await auth.getSession();
  const data = await getData();

  const ages = await getAges();

  console.log({ data })

  if (session?.user) {
    return (
      <div className="flex flex-col gap-2 min-h-screen items-center justify-center bg-gray-900">
        <h1 className="mb-4 text-4xl">
          Logged in as <span className="font-bold underline">{session.user.name}</span>
        </h1>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 min-h-screen items-center justify-center bg-gray-900">
      <h1 className="mb-4 text-4xl font-bold">Not logged in</h1>
      <div className="flex item-center gap-2">
        <Link
          href="/auth/sign-up"
          className="inline-flex text-lg text-indigo-400 hover:underline"
        >
          Sign-up
        </Link>
        <Link
          href="/auth/sign-in"
          className="inline-flex text-lg text-indigo-400 hover:underline"
        >
          Sign-in
        </Link>
      </div>

      <br />

      {ages.map(ageEntry => (
        <div key={ageEntry.id}>{ageEntry.value}</div>
      ))}
    </div>
  );
}