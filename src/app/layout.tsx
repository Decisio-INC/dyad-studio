import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const viewport: Viewport = {
  themeColor: '#09090B',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'Dyad — Venture Studio en dynamiques sociales & systèmes relationnels',
  description:
    'Catalogue vivant de 171 SaaS répartis en 7 catégories dédiés aux dynamiques sociales, à la psychologie relationnelle et aux systèmes comportementaux.',
  keywords: [
    'Dyad',
    'Venture Studio',
    'Dynamiques sociales',
    'Psychologie relationnelle',
    'Systèmes comportementaux',
    'Attachement',
    'Sociologie H/F',
    'SaaS Portfolio',
  ],
  authors: [{ name: 'Dyad Studio' }],
  creator: 'Dyad Studio',
  publisher: 'Dyad Studio',
  metadataBase: new URL('https://dyad-vert.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://dyad-vert.vercel.app',
    siteName: 'Dyad',
    title: 'Dyad — Venture Studio en dynamiques sociales & systèmes relationnels',
    description:
      '171 SaaS répartis en 7 catégories : rencontres, couple, théories H/F, attachement, reconstruction, communication et intimité.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dyad — Venture Studio',
    description:
      'Catalogue interactif de 171 SaaS dédiés aux dynamiques sociales et à la psychologie relationnelle.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth bg-[#09090B]`}
    >
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body className="min-h-screen bg-[#09090B] text-[#FAFAFA] font-sans antialiased selection:bg-[#FAFAFA] selection:text-[#09090B]">
        {children}
      </body>
    </html>
  );
}
