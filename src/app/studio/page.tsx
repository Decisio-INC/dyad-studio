import React from 'react';
import { redirect } from 'next/navigation';
import { verifyAdminSession } from '@/lib/auth';
import { getDyadCatalog } from '@/lib/dyad-sheet';
import { DyadStudioClient } from '@/components/dyad/DyadStudioClient';

export const metadata = {
  title: 'Dyad Studio — Back-Office Bidirectionnel',
  description: 'Gestion authentifiée des 171 micro-SaaS et URL synchronisés avec l’onglet Dyad.',
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function StudioDashboardPage() {
  const admin = await verifyAdminSession();
  if (!admin) {
    redirect('/studio/login');
  }

  const initialData = await getDyadCatalog({ bypassCache: true });

  return <DyadStudioClient initialData={initialData} userEmail={admin.email} />;
}
