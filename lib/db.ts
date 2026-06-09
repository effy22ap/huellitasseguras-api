import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

export async function query<T = unknown>(text: string, params?: unknown[]): Promise<T[]> {
   // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = await (sql as any)(text, params);
  return result as T[];
}