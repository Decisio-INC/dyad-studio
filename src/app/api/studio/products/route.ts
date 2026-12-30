import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getAdminFromRequest } from '@/lib/auth';
import { getAllStudioProducts, createStudioProduct } from '@/lib/studio-products';
import { ProductInput } from '@/types/database';

export async function GET(request: NextRequest) {
  const admin = getAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ error: 'Accès non autorisé.' }, { status: 401 });
  }

  try {
    const products = await getAllStudioProducts();

    // Calculate quick studio metrics
    const metrics = {
      total: products.length,
      published: products.filter(p => p.status === 'published').length,
      draft: products.filter(p => p.status === 'draft').length,
      archived: products.filter(p => p.status === 'archived').length,
    };

    return NextResponse.json({ products, metrics });
  } catch (error: any) {
    console.error('[DYAD API GET Products Error]:', error);
    return NextResponse.json({ error: 'Erreur lors de la récupération des produits.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const admin = getAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ error: 'Accès non autorisé.' }, { status: 401 });
  }

  try {
    const body: ProductInput = await request.json();

    // Server-side validation
    if (!body.name || !body.name.trim()) {
      return NextResponse.json({ error: 'Le nom du produit est requis.' }, { status: 400 });
    }

    if (!body.url || !body.url.trim()) {
      return NextResponse.json({ error: 'L’URL du produit est requise.' }, { status: 400 });
    }

    if (!body.job_to_be_done || !body.job_to_be_done.trim()) {
      return NextResponse.json({ error: 'Le champ "Job to be done" est requis.' }, { status: 400 });
    }

    const b1 = body.business_value_1 || body.business_values?.[0];
    const b2 = body.business_value_2 || body.business_values?.[1];
    const b3 = body.business_value_3 || body.business_values?.[2];

    if (!b1?.trim() || !b2?.trim() || !b3?.trim()) {
      return NextResponse.json(
        { error: 'Les trois valeurs business internes sont requises.' },
        { status: 400 }
      );
    }

    const c1 = body.customer_benefit_1 || body.customer_benefits?.[0];
    const c2 = body.customer_benefit_2 || body.customer_benefits?.[1];
    const c3 = body.customer_benefit_3 || body.customer_benefits?.[2];

    if (!c1?.trim() || !c2?.trim() || !c3?.trim()) {
      return NextResponse.json(
        { error: 'Les trois bénéfices clients sont requis.' },
        { status: 400 }
      );
    }

    const created = await createStudioProduct(body);

    // Instant Next.js cache revalidation for front-office & back-office
    revalidatePath('/');
    revalidatePath('/studio');
    revalidatePath('/studio/products');

    return NextResponse.json({ success: true, product: created }, { status: 201 });
  } catch (error: any) {
    console.error('[DYAD API POST Product Error]:', error);
    return NextResponse.json({ error: error.message || 'Erreur lors de la création du produit.' }, { status: 500 });
  }
}
