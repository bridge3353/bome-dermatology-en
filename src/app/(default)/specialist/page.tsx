import type { Metadata } from 'next';
import SpecialistView from '@/views/SpecialistView';
import { buildStaticPageMetadata } from '@/views/metadata';

export const metadata: Metadata = buildStaticPageMetadata('en', '/specialist/');

export default function SpecialistPage() {
  return <SpecialistView locale="en" />;
}
