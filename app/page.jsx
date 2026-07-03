import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';

/**
 * Root Route Page (Server Component)
 * Instantly redirects visitors based on their active JWT cookie status.
 */
export default async function HomePage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  // Verify token server-side
  const user = token ? await verifyToken(token) : null;

  if (user) {
    redirect('/dashboard');
  } else {
    redirect('/login');
  }
}
