import type { Metadata, Viewport } from 'next';
import '../globals.css';
import RootShell from '@/components/RootShell';
import { buildLayoutMetadata } from '@/views/metadata';

export const metadata: Metadata = buildLayoutMetadata('en');

export const viewport: Viewport = {
  themeColor: '#F5F2EE',
  width: 'device-width',
  initialScale: 1,
};

export default function DefaultRootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
