import React from 'react';
import { redirect } from 'next/navigation';
import { verifyAdminSession } from '@/lib/auth';
import { listMediaAssets } from '@/lib/storage';
import { StudioLayout } from '@/components/studio/StudioLayout';
import { MediaClient } from './MediaClient';

export const metadata = {
  title: 'DYAD Studio — Médiathèque',
  description: 'Gestion des captures d’écrans des produits numériques.',
};

export const revalidate = 0;

export default async function StudioMediaPage() {
  const admin = await verifyAdminSession();
  if (!admin) {
    redirect('/studio/login');
  }

  const assets = await listMediaAssets();

  return (
    <StudioLayout userEmail={admin.email}>
      <MediaClient initialAssets={assets} />
    </StudioLayout>
  );
}
