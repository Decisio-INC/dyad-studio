import { NextRequest, NextResponse } from 'next/server';
import { getAdminFromRequest } from '@/lib/auth';
import { createDyadSaas, getDyadCatalog } from '@/lib/dyad-sheet';
import { DyadStudioMutationInput } from '@/types/dyad';

export const dynamic = 'force-dynamic';

/**
 * Authenticated GET returning live Dyad catalog + sync/write status for the Studio Back-Office.
 */
export async function GET(request: NextRequest) {
  const admin = getAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ error: 'Authentification requise.' }, { status: 401 });
  }

  const refresh = request.nextUrl.searchParams.get('refresh') === '1';
  const catalog = await getDyadCatalog({ bypassCache: refresh });

  return NextResponse.json(catalog, {
    status: 200,
    headers: { 'Cache-Control': 'no-store' },
  });
}

/**
 * Authenticated POST creating a new SaaS strictly in the `Dyad` tab (gid=1674239507).
 */
export async function POST(request: NextRequest) {
  const admin = getAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ error: 'Authentification requise.' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as DyadStudioMutationInput;
    const result = await createDyadSaas(body);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erreur lors de la création.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
