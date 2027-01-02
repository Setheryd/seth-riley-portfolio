import { IBM_Plex_Mono, IBM_Plex_Sans, Syne } from 'next/font/google';
import './globals.css';
import { site } from './data';
import Starfield from './components/Starfield';
import SiteNav from './components/SiteNav';
import Footer from './components/Footer';
import CursorFX from './components/CursorFX';

const syne = Syne({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const description =
  'Seth Riley is a data and platform engineer focused on site reliability, infrastructure, and production data systems. Open to relocation to Austin, TX.';

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.title}`,
    template: `%s | ${site.name}`,
  },
  description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    'Seth Riley',
    'Site Reliability Engineer',
    'Platform Engineer',
    'Data Engineer',
    'Infrastructure',
    'Austin TX',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: `${site.name} | ${site.title}`,
    description,
    url: '/',
    siteName: `${site.name} Portfolio`,
    images: [
      {
        url: '/og-card.png',
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.title}`,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | ${site.title}`,
    description,
    images: ['/og-card.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${syne.variable} ${plexSans.variable} ${plexMono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Starfield />
        <CursorFX />
        <SiteNav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
