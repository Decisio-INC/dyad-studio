import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getAdminFromRequest } from '@/lib/auth';
import {
  getStudioProductById,
  updateStudioProduct,
  deleteStudioProduct,
} from '@/lib/studio-products';

interface Context {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: Context) {
  const admin = getAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ error: 'Accès non autorisé.' }, { status: 401 });
  }

  const { id } = await context.params;
  const product = await getStudioProductById(id);

  if (!product) {
    return NextResponse.json({ error: 'Produit introuvable.' }, { status: 404 });
  }

  return NextResponse.json({ product });
}

export async function PUT(request: NextRequest, context: Context) {
  const admin = getAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ error: 'Accès non autorisé.' }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    const body = await request.json();

    // Partial validation if updated
    if (body.name !== undefined && !body.name.trim()) {
      return NextResponse.json({ error: 'Le nom du produit ne peut être vide.' }, { status: 400 });
    }

    if (body.url !== undefined && !body.url.trim()) {
      return NextResponse.json({ error: 'L’URL du produit ne peut être vide.' }, { status: 400 });
    }

    const updated = await updateStudioProduct(id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Produit introuvable.' }, { status: 404 });
    }

    revalidatePath('/');
    revalidatePath('/studio');
    revalidatePath('/studio/products');

    return NextResponse.json({ success: true, product: updated });
  } catch (error: any) {
    console.error('[DYAD API PUT Product Error]:', error);
    return NextResponse.json({ error: error.message || 'Erreur lors de la modification.' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: Context) {
  const admin = getAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ error: 'Accès non autorisé.' }, { status: 401 });
  }

  const { id } = await context.params;
  const success = await deleteStudioProduct(id);

  revalidatePath('/');
  revalidatePath('/studio');
  revalidatePath('/studio/products');

  return NextResponse.json({ success });
}
