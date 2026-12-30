import { NextRequest, NextResponse } from 'next/server';
import { getAdminFromRequest } from '@/lib/auth';
import { updateDyadSaas } from '@/lib/dyad-sheet';
import { DyadStudioMutationInput } from '@/types/dyad';

export const dynamic = 'force-dynamic';

/**
 * Authenticated PATCH updating a SaaS record (URL, text, category, is_active, screenshot_url)
 * strictly within the `Dyad` tab (gid=1674239507).
 */
export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = getAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ error: 'Authentification requise.' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as Partial<DyadStudioMutationInput>;
    const result = await updateDyadSaas(id, body);
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erreur lors de la mise à jour.';
    const status = message.includes('introuvable') ? 404 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
