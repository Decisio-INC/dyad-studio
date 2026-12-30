import { NextRequest, NextResponse } from 'next/server';
import { getAdminFromRequest } from '@/lib/auth';
import { saveScreenshot } from '@/lib/storage';

export async function POST(request: NextRequest) {
  const admin = getAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ error: 'Accès non autorisé.' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'Aucun fichier transmis.' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await saveScreenshot(buffer, file.name, file.type);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('[DYAD Studio Upload Error]:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur lors du téléversement.' },
      { status: 500 }
    );
  }
}
