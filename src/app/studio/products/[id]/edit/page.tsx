import React from 'react';
import { redirect, notFound } from 'next/navigation';
import { verifyAdminSession } from '@/lib/auth';
import { getStudioProductById } from '@/lib/studio-products';
import { StudioLayout } from '@/components/studio/StudioLayout';
import { ProductForm } from '@/components/studio/ProductForm';

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export const metadata = {
  title: 'DYAD Studio — Édition Produit',
  description: 'Modifier les attributs d’un produit numérique du studio.',
};

export const revalidate = 0;

export default async function EditProductPage(props: EditProductPageProps) {
  const admin = await verifyAdminSession();
  if (!admin) {
    redirect('/studio/login');
  }

  const { id } = await props.params;
  const product = await getStudioProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <StudioLayout userEmail={admin.email}>
      <ProductForm initialProduct={product} isEditing={true} />
    </StudioLayout>
  );
}
