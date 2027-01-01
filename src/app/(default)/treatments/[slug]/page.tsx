import type { Metadata } from 'next';
import { getAllTreatmentSlugs } from '@/data/treatments';
import TreatmentDetailView from '@/views/TreatmentDetailView';
import { buildTreatmentMetadata } from '@/views/metadata';

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTreatmentSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  return buildTreatmentMetadata('en', params.slug);
}

export default function TreatmentDetailPage({ params }: Params) {
  return <TreatmentDetailView locale="en" slug={params.slug} />;
}
