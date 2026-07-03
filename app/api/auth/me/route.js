import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(request) {
  try {
    const token = request.cookies.get('token')?.value;
    
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'No active session found' },
        { status: 401 }
      );
    }

    const decoded = await verifyToken(token);
    if (!decoded) {
      return NextResponse.json(
        { success: false, error: 'Session expired or invalid' },
        { status: 401 }
      );
    }

    // Verify user exists in the active database instance
    const dbUser = await prisma.user.findUnique({
      where: { id: decoded.id }
    });

    if (!dbUser) {
      // Clear token cookie since user does not exist in the database
      const response = NextResponse.json(
        { success: false, error: 'Session invalid. Please login again.' },
        { status: 401 }
      );
      
      response.cookies.set('token', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 0 // Expire immediately
      });
      
      return response;
    }

    return NextResponse.json({
      success: true,
      user: {
        id: dbUser.id,
        name: dbUser.name,
        email: dbUser.email
      }
    });
  } catch (error) {
    console.error('Fetch Current User Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error checking session' },
      { status: 500 }
    );
  }
}
