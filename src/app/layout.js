import { Geist, Geist_Mono, IBM_Plex_Mono, IBM_Plex_Sans, Syne } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { site } from "./data";
import { ThemeProvider } from "./components/ThemeProvider";
import ThemeSwitcher from "./components/ThemeSwitcher";
import SiteChrome from "./components/SiteChrome";
import ThemeBackdrop from "./components/ThemeBackdrop";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex-sans", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });
const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-syne", display: "swap" });

const description =
  "Seth Riley is Director of Data Engineering & AI Solutions. He builds the Autosync platform, the AutoSync-API data layer, and the reliability practices around them.";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.title}`, template: `%s | ${site.name}` },
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
  openGraph: {
    title: `${site.name} | ${site.title}`,
    description,
    url: "/",
    images: [{ url: "/og-card.png", width: 1200, height: 630, alt: `${site.name}` }],
  },
};

const themeBoot = `(function(){try{var p=new URLSearchParams(location.search).get('theme');var s=localStorage.getItem('seth-look');var t=(p==='clean'||p==='cinematic'||p==='console')?p:((s==='clean'||s==='cinematic'||s==='console')?s:'clean');document.documentElement.dataset.look=t;}catch(e){document.documentElement.dataset.look='clean';}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${plexSans.variable} ${plexMono.variable} ${syne.variable}`} data-look="clean" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Script id="look-boot" strategy="beforeInteractive">{themeBoot}</Script>
        <a href="#main" className="skip-link">Skip to content</a>
        <ThemeProvider>
          <ThemeBackdrop />
          <SiteChrome>{children}</SiteChrome>
          <ThemeSwitcher />
        </ThemeProvider>
      </body>
    </html>
  );
}
