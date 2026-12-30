import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

export const AUTHORIZED_ADMIN_EMAILS = [
  'admin@dyad.studio',
  'founder@dyad.studio',
  'research@dyad.studio',
  'director@dyad.studio',
];

export const SESSION_COOKIE_NAME = 'dyad_studio_session';
export const DEFAULT_ADMIN_PASSKEY = process.env.STUDIO_ADMIN_KEY || 'dyad-admin-2026';

export interface AdminUser {
  email: string;
  role: 'super_admin' | 'studio_editor';
  name: string;
  authenticatedAt: string;
}

/**
 * Validates whether an email belongs to the authorized studio administration list.
 */
export function isAuthorizedAdminEmail(email: string): boolean {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  // Allow configured list or domain @dyad.studio
  return AUTHORIZED_ADMIN_EMAILS.includes(normalized) || normalized.endsWith('@dyad.studio');
}

/**
 * Verifies admin session token on server-side requests or server components.
 */
export async function verifyAdminSession(): Promise<AdminUser | null> {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionToken) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(sessionToken, 'base64').toString('utf-8'));
    if (decoded && decoded.email && decoded.validUntil && decoded.validUntil > Date.now()) {
      return {
        email: decoded.email,
        role: decoded.role || 'super_admin',
        name: decoded.name || decoded.email.split('@')[0],
        authenticatedAt: decoded.authenticatedAt || new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Creates a base64 encoded secure session payload.
 */
export function createSessionToken(email: string, role: 'super_admin' | 'studio_editor' = 'super_admin'): string {
  const payload = {
    email: email.trim().toLowerCase(),
    role,
    name: email.split('@')[0].toUpperCase(),
    authenticatedAt: new Date().toISOString(),
    validUntil: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  return Buffer.from(JSON.stringify(payload)).toString('base64');
}

/**
 * Helper to inspect session from Request in API routes.
 */
export function getAdminFromRequest(request: NextRequest): AdminUser | null {
  const cookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!cookie) return null;

  try {
    const decoded = JSON.parse(Buffer.from(cookie, 'base64').toString('utf-8'));
    if (decoded && decoded.email && decoded.validUntil && decoded.validUntil > Date.now()) {
      return {
        email: decoded.email,
        role: decoded.role || 'super_admin',
        name: decoded.name || decoded.email.split('@')[0],
        authenticatedAt: decoded.authenticatedAt || new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}
