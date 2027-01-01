import type { Metadata } from 'next';
import AboutView from '@/views/AboutView';
import { buildStaticPageMetadata } from '@/views/metadata';

export const metadata: Metadata = buildStaticPageMetadata('en', '/about/');

export default function AboutPage() {
  return <AboutView locale="en" />;
}
