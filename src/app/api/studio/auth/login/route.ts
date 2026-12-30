import { NextResponse } from 'next/server';
import {
  createSessionToken,
  getConfiguredAdminPasskey,
  SESSION_COOKIE_NAME,
  verifyPasskeyTimingSafe,
} from '@/lib/auth';

export async function POST(request: Request) {
  try {
    if (!getConfiguredAdminPasskey()) {
      return NextResponse.json(
        {
          error:
            'Clé STUDIO_ADMIN_KEY absente côté serveur. Ajoutez STUDIO_ADMIN_KEY dans .env.local (local) ou dans les variables d’environnement Vercel.',
        },
        { status: 503 }
      );
    }

    const body = (await request.json()) as { passkey?: string; email?: string };
    const passkey = typeof body.passkey === 'string' ? body.passkey : '';

    if (!verifyPasskeyTimingSafe(passkey)) {
      return NextResponse.json(
        { error: 'Code d’accès invalide.' },
        { status: 401 }
      );
    }

    const cleanEmail = (typeof body.email === 'string' && body.email.trim()) || 'admin@dyad.studio';
    const token = createSessionToken(cleanEmail);

    const response = NextResponse.json({
      success: true,
      user: { email: cleanEmail, role: 'super_admin' },
    });

    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: 'Erreur interne lors de l’authentification.' },
      { status: 500 }
    );
  }
}
