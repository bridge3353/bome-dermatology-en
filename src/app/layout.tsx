import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import BookingProvider from '@/components/BookingProvider';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import JsonLd from '@/components/JsonLd';
import { buildClinicJsonLd } from '@/lib/seo';
import { withBasePath } from '@/lib/assetPath';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || 'https://bridge3353.github.io';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: 'BOMÉ Dermatologic Clinic | Board-certified dermatology in Apgujeong, Seoul',
    template: '%s | BOMÉ Dermatologic Clinic, Seoul',
  },
  description:
    'BOMÉ Dermatologic Clinic in Apgujeong, Seoul, led by board-certified dermatologist Dr. Hyun-jung Kwon. Diagnosis-first lifting, skin quality and regenerative care across twelve medical devices.',
  icons: { icon: withBasePath('/images/brand/favicon.png') },
  openGraph: {
    type: 'website',
    siteName: 'BOMÉ Dermatologic Clinic',
    locale: 'en_US',
    images: [{ url: withBasePath('/images/clinic/reception-wide.png') }],
  },
};

export const viewport: Viewport = {
  themeColor: '#F5F2EE',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-bg"
        >
          Skip to content
        </a>
        <JsonLd data={buildClinicJsonLd()} />
        <SmoothScrollProvider>
          <BookingProvider>
            <SiteHeader />
            <main id="main">{children}</main>
            <SiteFooter />
          </BookingProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
