import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

export const SESSION_COOKIE_NAME = 'dyad_studio_session';
export const AUTHORIZED_ADMIN_EMAILS = [
  'admin@dyad.studio',
  'founder@dyad.studio',
  'research@dyad.studio',
  'director@dyad.studio',
];

export function isAuthorizedAdminEmail(email: string): boolean {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  return AUTHORIZED_ADMIN_EMAILS.includes(normalized) || normalized.endsWith('@dyad.studio');
}

const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

export interface AdminUser {
  email: string;
  role: 'super_admin';
  name: string;
  authenticatedAt: string;
}

/**
 * Returns the configured server-side admin PIN/passkey.
 * Never exposed to client bundles.
 */
export function getConfiguredAdminPasskey(): string | null {
  const key = (process.env.STUDIO_ADMIN_KEY || '').trim();
  return key.length >= 4 ? key : null;
}

function getSigningSecret(): string {
  const explicit = (process.env.STUDIO_SESSION_SECRET || '').trim();
  if (explicit.length >= 16) return explicit;
  const passkey = getConfiguredAdminPasskey() || 'dyad-local-dev-only';
  return crypto.createHash('sha256').update(`dyad-session-v3:${passkey}`).digest('hex');
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac('sha256', getSigningSecret())
    .update(payloadB64)
    .digest('base64url');
}

export function verifyPasskeyTimingSafe(input: string): boolean {
  const expected = getConfiguredAdminPasskey();
  if (!expected || !input) return false;
  const a = Buffer.from(input.trim(), 'utf-8');
  const b = Buffer.from(expected, 'utf-8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createSessionToken(email = 'admin@dyad.studio'): string {
  const payload = {
    email: email.trim().toLowerCase(),
    role: 'super_admin' as const,
    name: 'Studio Admin',
    authenticatedAt: new Date().toISOString(),
    validUntil: Date.now() + SESSION_TTL_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url');
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

function parseAndVerifyToken(token: string | undefined): AdminUser | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payloadB64, providedSig] = parts;
  const expectedSig = signPayload(payloadB64);
  const a = Buffer.from(providedSig, 'utf-8');
  const b = Buffer.from(expectedSig, 'utf-8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf-8')) as {
      email?: string;
      role?: 'super_admin';
      name?: string;
      authenticatedAt?: string;
      validUntil?: number;
    };
    if (!decoded.email || !decoded.validUntil || decoded.validUntil <= Date.now()) {
      return null;
    }
    return {
      email: decoded.email,
      role: 'super_admin',
      name: decoded.name || 'Studio Admin',
      authenticatedAt: decoded.authenticatedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export async function verifyAdminSession(): Promise<AdminUser | null> {
  const cookieStore = await cookies();
  return parseAndVerifyToken(cookieStore.get(SESSION_COOKIE_NAME)?.value);
}

export function getAdminFromRequest(request: NextRequest): AdminUser | null {
  return parseAndVerifyToken(request.cookies.get(SESSION_COOKIE_NAME)?.value);
}
