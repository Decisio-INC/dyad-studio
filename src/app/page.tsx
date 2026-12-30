import React from 'react';
import { getDyadCatalog } from '@/lib/dyad-sheet';
import { DyadCatalogClient } from '@/components/dyad/DyadCatalogClient';

// ISR: instant paint + refreshes from the isolated Dyad tab every 3 minutes
export const revalidate = 180;

export default async function HomePage() {
  const initialData = await getDyadCatalog();
  return <DyadCatalogClient initialData={initialData} />;
}
