import type { Metadata } from 'next';
import PricingView from '@/views/PricingView';
import { buildStaticPageMetadata } from '@/views/metadata';

export const metadata: Metadata = buildStaticPageMetadata('en', '/pricing/');

export default function PricingPage() {
  return <PricingView locale="en" />;
}
