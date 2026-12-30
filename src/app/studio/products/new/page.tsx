import React from 'react';
import { redirect } from 'next/navigation';
import { verifyAdminSession } from '@/lib/auth';
import { StudioLayout } from '@/components/studio/StudioLayout';
import { ProductForm } from '@/components/studio/ProductForm';

export const metadata = {
  title: 'DYAD Studio — Nouveau Produit',
  description: 'Créer et publier un nouveau produit numérique dans le studio.',
};

export default async function NewProductPage() {
  const admin = await verifyAdminSession();
  if (!admin) {
    redirect('/studio/login');
  }

  return (
    <StudioLayout userEmail={admin.email}>
      <ProductForm isEditing={false} />
    </StudioLayout>
  );
}
