import React from 'react';
import { getDyadCatalog } from '@/lib/dyad-sheet';
import { DyadCatalogClient } from '@/components/dyad/DyadCatalogClient';

// ISR revalidation: serves cached HTML immediately and refreshes from the read-only Dyad tab every 5 min
export const revalidate = 300;

export default async function HomePage() {
  const initialData = await getDyadCatalog();
  return <DyadCatalogClient initialData={initialData} />;
}
