import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { site } from './data';
import Nav from './components/Nav';
import Footer from './components/Footer';
import AmbientField from './components/AmbientField';
import Spotlight from './components/Spotlight';
import ScrollProgress from './components/ScrollProgress';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

const description =
  'Seth Riley is a data and platform engineer focused on site reliability and platform infrastructure. Seeking SRE, Platform Infrastructure, Austin/Bastrop TX, open to relocation.';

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

const themeBoot = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='dark'?'dark':'light';}catch(e){document.documentElement.dataset.theme='light';}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      data-theme="light"
      suppressHydrationWarning
    >
      <body className={geistSans.className} suppressHydrationWarning>
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <AmbientField />
        <Spotlight />
        <ScrollProgress />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
