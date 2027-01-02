import { Geist, Geist_Mono, IBM_Plex_Mono, IBM_Plex_Sans, Syne } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { site } from "./data";
import { ThemeProvider } from "./components/ThemeProvider";
import ThemeSwitcher from "./components/ThemeSwitcher";
import SiteChrome from "./components/SiteChrome";
import ThemeBackdrop from "./components/ThemeBackdrop";
import JsonLd from "./components/JsonLd";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex-sans", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });
const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-syne", display: "swap" });

const ogImage = {
  url: "https://seth-riley.com/og.jpg",
  secureUrl: "https://seth-riley.com/og.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Seth Riley, Director of Data Engineering and AI Solutions",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#070b12" },
  ],
};

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Seth Riley | Director of Data Engineering & AI Solutions",
    template: "%s | Seth Riley",
  },
  description: site.description,
  applicationName: "Seth Riley",
  authors: [{ name: "Seth Riley", url: site.url }],
  creator: "Seth Riley",
  publisher: "Seth Riley",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    other: [{ rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#171717" }],
  },
  openGraph: {
    type: "profile",
    firstName: "Seth",
    lastName: "Riley",
    locale: "en_US",
    siteName: "Seth Riley",
    title: "Seth Riley | Director of Data Engineering & AI Solutions",
    description: site.description,
    url: "https://seth-riley.com/",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Seth Riley | Director of Data Engineering & AI Solutions",
    description: site.description,
    images: [{ url: "https://seth-riley.com/og.jpg", alt: ogImage.alt }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Seth Riley",
  },
  other: {
    "apple-mobile-web-app-status-bar-style": "default",
  },
};

const themeBoot = `(function(){try{var p=new URLSearchParams(location.search).get('theme');var s=localStorage.getItem('seth-look');var t=(p==='clean'||p==='cinematic'||p==='console')?p:((s==='clean'||s==='cinematic'||s==='console')?s:'clean');document.documentElement.dataset.look=t;var dark=t!=='clean';var meta=document.querySelector('meta[name="theme-color"]');if(!meta){meta=document.createElement('meta');meta.name='theme-color';document.head.appendChild(meta);}meta.content=dark?'#070b12':'#fafafa';var bar=document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');if(bar)bar.content=dark?'black-translucent':'default';}catch(e){document.documentElement.dataset.look='clean';}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${plexSans.variable} ${plexMono.variable} ${syne.variable}`} data-look="clean" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <meta name="description" content={site.description} />
        <Script id="look-boot" strategy="beforeInteractive">{themeBoot}</Script>
        <JsonLd />
        <a href="#main" className="skip-link">Skip to content</a>
        <ThemeProvider>
          <ThemeBackdrop />
          <SiteChrome>{children}</SiteChrome>
          <ThemeSwitcher />
        </ThemeProvider>
        {process.env.VERCEL ? <Analytics /> : null}
        {process.env.VERCEL ? <SpeedInsights /> : null}
      </body>
    </html>
  );
}
