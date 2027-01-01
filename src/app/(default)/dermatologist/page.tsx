import type { Metadata } from 'next';
import DermatologistView from '@/views/DermatologistView';
import { buildStaticPageMetadata } from '@/views/metadata';

export const metadata: Metadata = buildStaticPageMetadata('en', '/dermatologist/');

export default function DermatologistGuidePage() {
  return <DermatologistView locale="en" />;
}
