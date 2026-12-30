import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif-display',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF9F7' },
    { media: '(prefers-color-scheme: dark)', color: '#070D19' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'Dyad — Comprendre vos relations. Choisir avec clarté.',
  description:
    '171 micro-SaaS spécialisés en dynamiques sociales, psychologie relationnelle et systèmes comportementaux. Décodez les signaux, sortez des boucles et décidez avec lucidité.',
  keywords: [
    'Dyad',
    'Venture Studio',
    'Psychologie relationnelle',
    'Dynamiques sociales',
    'Attachement',
    'Couple',
    'Séduction',
    'Communication',
  ],
  authors: [{ name: 'Dyad Studio' }],
  creator: 'Dyad Studio',
  publisher: 'Dyad Studio',
  metadataBase: new URL('https://dyad-studio.vercel.app'),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://dyad-studio.vercel.app',
    siteName: 'Dyad',
    title: 'Dyad — Comprendre vos relations. Choisir avec clarté.',
    description:
      '171 outils concrets répartis en 7 moments relationnels : rencontres, couple, théories H/F, attachement, rupture, communication et intimité.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dyad — Venture Studio Relationnel',
    description:
      '171 micro-SaaS conçus pour éclairer vos décisions affectives et sociales.',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg',
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('dyad-theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}else{document.documentElement.setAttribute('data-theme','light');}}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
