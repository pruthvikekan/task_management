import { NextResponse } from 'next/server';
import { verifyToken } from './lib/auth';

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  // 1. Get token from Cookie or Authorization header
  let token = request.cookies.get('token')?.value;

  if (!token) {
    const authHeader = request.headers.get('Authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    }
  }

  // 2. Classify routes
  const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/register');
  const isDashboardRoute = pathname.startsWith('/dashboard');
  const isApiTasksRoute = pathname.startsWith('/api/tasks');

  // 3. Verify JWT
  const user = token ? await verifyToken(token) : null;

  // 4. Redirect rules
  // If unauthenticated and trying to reach dashboard, redirect to login
  if (isDashboardRoute && !user) {
    const loginUrl = new URL('/login', request.url);
    const response = NextResponse.redirect(loginUrl);
    if (token) {
      response.cookies.delete('token');
    }
    return response;
  }

  // If authenticated and trying to reach login/register, redirect to dashboard
  if (isAuthRoute && user) {
    const dashboardUrl = new URL('/dashboard', request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  // If trying to access Tasks API and unauthenticated, return 401
  if (isApiTasksRoute) {
    if (!user) {
      return new NextResponse(
        JSON.stringify({ success: false, error: 'Unauthorized. Please login first.' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Pass user context forward to the next handler by mutating request headers
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-user-id', user.id);
    requestHeaders.set('x-user-email', user.email);
    requestHeaders.set('x-user-name', user.name);

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }

  return NextResponse.next();
}

// Config matchers to control what routes this runs on
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/login',
    '/register',
    '/api/tasks/:path*',
  ],
};
