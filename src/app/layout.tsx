import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight, Oswald, Playfair_Display } from 'next/font/google';
import { Toaster } from "@/components/ui/toaster";
import 'lenis/dist/lenis.css';
import './globals.css';
import { ClientProviders } from '@/components/providers/ClientProviders';
import { metadata as siteMetadata, globalJsonLd } from './metadata';

// Configure fonts
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// Display font for headings (Tailwind `font-display`). Self-hosted via next/font
// to kill the render-blocking Google Fonts @import that was in globals.css.
const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  weight: ['600', '700', '800', '900'],
  display: 'swap',
});

// Cinematic display font - bold and impactful for hero
const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
  weight: ['200', '300', '400', '500', '600', '700'],
  display: 'swap',
});

// Elegant serif for sophisticated touch
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

// Export metadata from centralized config
export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#050505',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${oswald.variable} ${playfair.variable}`}>
      <head>
        {/* Persistent entity graph — Person + WebSite (every page) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
        {/* Without JavaScript: no preloader, and reveal-on-scroll content shows at rest. */}
        <noscript>
          <style>{'.preloader{display:none!important}[style*="opacity:0"],.section-fade-in,.section-enter,.scroll-scale,.stagger-children>*{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </head>
      <body className="antialiased bg-bg-void text-text-primary selection:bg-accent-primary selection:text-bg-void">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[9999] px-4 py-2 bg-white text-black font-mono">
          Skip to content
        </a>
        <ClientProviders>
          {children}
          <Toaster />
        </ClientProviders>
      </body>
    </html>
  );
}
