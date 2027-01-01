import type { Metadata } from 'next';
import HomeView from '@/views/HomeView';
import { buildHomeMetadata } from '@/views/metadata';

export const metadata: Metadata = buildHomeMetadata('en');

export default function HomePage() {
  return <HomeView locale="en" />;
}
