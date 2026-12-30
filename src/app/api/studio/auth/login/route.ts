import { NextResponse } from 'next/server';
import {
  isAuthorizedAdminEmail,
  createSessionToken,
  SESSION_COOKIE_NAME,
  DEFAULT_ADMIN_PASSKEY,
} from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, passkey } = body;

    if (!email) {
      return NextResponse.json(
        { error: 'Adresse email requise.' },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    // Verification: Must either be an authorized email address OR provide the studio admin passkey
    const emailAuthorized = isAuthorizedAdminEmail(cleanEmail);
    const passkeyValid = passkey && passkey.trim() === DEFAULT_ADMIN_PASSKEY;

    if (!emailAuthorized && !passkeyValid) {
      return NextResponse.json(
        { error: 'Accès refusé. Cette adresse n’est pas habilitée pour l’administration DYAD Studio.' },
        { status: 403 }
      );
    }

    // Create session token
    const token = createSessionToken(cleanEmail, 'super_admin');

    const response = NextResponse.json({
      success: true,
      message: 'Authentification réussie.',
      user: {
        email: cleanEmail,
        role: 'super_admin',
      },
    });

    // Set secure HTTP-only cookie
    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error: any) {
    console.error('[DYAD Studio Auth Error]:', error);
    return NextResponse.json(
      { error: 'Erreur interne lors de l’authentification.' },
      { status: 500 }
    );
  }
}
