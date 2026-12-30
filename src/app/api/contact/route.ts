import { NextResponse } from 'next/server';
import { getServerSupabaseClient } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, organization, topic, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants (nom, email, message).' },
        { status: 400 }
      );
    }

    const supabase = getServerSupabaseClient();
    if (supabase) {
      const { error } = await supabase.from('contact_messages').insert([
        {
          name,
          email,
          organization: organization || null,
          topic: topic || 'Contact général',
          message,
        },
      ]);

      if (error) {
        console.warn('[DYAD Supabase Contact Error]:', error.message);
      }
    } else {
      console.log('[DYAD Contact Submission Received in local/seed mode]:', {
        name,
        email,
        organization,
        topic,
        message,
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json({ success: true, message: 'Message reçu par le studio DYAD.' });
  } catch (error) {
    console.error('[DYAD Contact API Exception]:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur lors du traitement du message.' },
      { status: 500 }
    );
  }
}
