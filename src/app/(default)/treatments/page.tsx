import type { Metadata } from 'next';
import TreatmentsView from '@/views/TreatmentsView';
import { buildStaticPageMetadata } from '@/views/metadata';

export const metadata: Metadata = buildStaticPageMetadata('en', '/treatments/');

export default function TreatmentsPage() {
  return <TreatmentsView locale="en" />;
}
