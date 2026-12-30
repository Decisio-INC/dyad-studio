import React from 'react';
import { redirect } from 'next/navigation';
import { verifyAdminSession, AUTHORIZED_ADMIN_EMAILS } from '@/lib/auth';
import { StudioLayout } from '@/components/studio/StudioLayout';
import { SettingsClient } from './SettingsClient';

export const metadata = {
  title: 'DYAD Studio — Paramètres',
  description: 'Configuration du studio et gestion des habilitations administratives.',
};

export const revalidate = 0;

export default async function StudioSettingsPage() {
  const admin = await verifyAdminSession();
  if (!admin) {
    redirect('/studio/login');
  }

  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  return (
    <StudioLayout userEmail={admin.email}>
      <SettingsClient
        user={admin}
        authorizedEmails={AUTHORIZED_ADMIN_EMAILS}
        supabaseConfigured={supabaseConfigured}
      />
    </StudioLayout>
  );
}
