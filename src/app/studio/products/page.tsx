import React from 'react';
import { redirect } from 'next/navigation';
import { verifyAdminSession } from '@/lib/auth';
import { getAllStudioProducts } from '@/lib/studio-products';
import { StudioLayout } from '@/components/studio/StudioLayout';
import { ProductsClientList } from './ProductsClientList';

export const metadata = {
  title: 'DYAD Studio — Catalogue des Produits',
  description: 'Gestion et organisation du portefeuille de produits numériques.',
};

export const revalidate = 0;

export default async function StudioProductsPage() {
  const admin = await verifyAdminSession();
  if (!admin) {
    redirect('/studio/login');
  }

  const products = await getAllStudioProducts();

  return (
    <StudioLayout userEmail={admin.email}>
      <ProductsClientList initialProducts={products} />
    </StudioLayout>
  );
}
