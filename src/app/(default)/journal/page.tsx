import type { Metadata } from 'next';
import JournalListView from '@/views/JournalListView';
import { buildStaticPageMetadata } from '@/views/metadata';

export const metadata: Metadata = buildStaticPageMetadata('en', '/journal/');

export default function JournalPage() {
  return <JournalListView locale="en" />;
}
