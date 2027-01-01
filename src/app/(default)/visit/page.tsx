import type { Metadata } from 'next';
import VisitView from '@/views/VisitView';
import { buildStaticPageMetadata } from '@/views/metadata';

export const metadata: Metadata = buildStaticPageMetadata('en', '/visit/');

export default function VisitPage() {
  return <VisitView locale="en" />;
}
