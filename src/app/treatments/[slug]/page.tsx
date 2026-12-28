import type { Metadata } from 'next';
import { Fragment, type ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { TREATMENT_DEVICES, getAllTreatmentSlugs, getTreatmentBySlug } from '@/data/treatments';
import { buildProcedureJsonLd } from '@/lib/seo';
import { withBasePath } from '@/lib/assetPath';
import JsonLd from '@/components/JsonLd';
import ConciergeRow from '@/components/ConciergeRow';
import DeviceSwitcher from '@/components/treatment/DeviceSwitcher';
import InteractiveAnatomyExplorer from '@/components/treatment/InteractiveAnatomyExplorer';
import { DirectAnswer, TreatmentHero } from '@/components/treatment/TreatmentIntro';
import {
  CandidacyProtocolSection,
  MechanismChapter,
  OverviewSection,
  SpecificationSection,
} from '@/components/treatment/TreatmentClinicalSections';
import { AftercareFaqSection, PairedDevicesSection, SpecialistEvidenceSection } from '@/components/treatment/TreatmentTrustSections';
import { assignTones, type Tone } from '@/components/treatment/tone';
import type { TreatmentDevice } from '@/types/clinic';

type Params = { params: { slug: string } };

type Band = { key: string; kind: 'light' | 'dark'; render: (tone: Tone) => ReactNode };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTreatmentSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const device = getTreatmentBySlug(params.slug);
  if (!device) return {};
  const title = `${device.name}: ${device.shortTagline}`;
  const description = device.headlineSummary;
  const images = [device.image, device.clinicalIllustrations?.mechanismImage].filter((src): src is string => Boolean(src));
  return {
    title,
    description,
    alternates: { canonical: `/treatments/${device.slug}/` },
    openGraph: {
      title: device.editorialHeadline ? `${device.name}: ${device.editorialHeadline}` : title,
      description,
      images: images.map((url) => ({ url: withBasePath(url) })),
    },
  };
}

/**
 * Builds the page as an ordered list of bands. Optional flagship sections slot in only when
 * their data exists, and tones are assigned afterwards so neighbours never share a ground.
 */
function buildBands(device: TreatmentDevice, paired: TreatmentDevice[]): Band[] {
  const bands: Band[] = [{ key: 'hero', kind: 'light', render: () => <TreatmentHero device={device} /> }];

  if (device.directAnswer) {
    bands.push({ key: 'answer', kind: 'light', render: (tone) => <DirectAnswer device={device} tone={tone} /> });
  }
  if (device.clinicalIllustrations && device.interactiveLayers?.length) {
    const { clinicalIllustrations, interactiveLayers } = device;
    bands.push({
      key: 'explorer',
      kind: 'light',
      render: (tone) => <InteractiveAnatomyExplorer layers={interactiveLayers} illustrations={clinicalIllustrations} tone={tone} />,
    });
  }

  bands.push(
    { key: 'mechanism', kind: 'dark', render: () => <MechanismChapter device={device} /> },
    { key: 'overview', kind: 'light', render: (tone) => <OverviewSection device={device} tone={tone} /> },
    { key: 'specs', kind: 'light', render: (tone) => <SpecificationSection device={device} tone={tone} /> },
    { key: 'candidacy', kind: 'light', render: (tone) => <CandidacyProtocolSection device={device} tone={tone} /> },
    { key: 'specialist', kind: 'light', render: (tone) => <SpecialistEvidenceSection device={device} tone={tone} /> },
    { key: 'aftercare', kind: 'light', render: (tone) => <AftercareFaqSection device={device} tone={tone} /> },
  );

  if (paired.length > 0) {
    bands.push({ key: 'paired', kind: 'light', render: (tone) => <PairedDevicesSection device={device} paired={paired} tone={tone} /> });
  }
  return bands;
}

export default function TreatmentDetailPage({ params }: Params) {
  const device = getTreatmentBySlug(params.slug);
  if (!device) notFound();

  const paired = device.synergySlugs
    .map((s) => TREATMENT_DEVICES.find((d) => d.slug === s))
    .filter((d): d is TreatmentDevice => Boolean(d));

  const bands = buildBands(device, paired);
  const tones = assignTones(bands.map((b) => b.kind));

  return (
    <>
      <JsonLd data={buildProcedureJsonLd(device)} />
      <div aria-hidden className="h-[var(--header-h)]" />
      <DeviceSwitcher
        items={TREATMENT_DEVICES.map(({ slug, name, category }) => ({ slug, name, category }))}
        current={device.slug}
        currentCategory={device.category}
      />
      {bands.map((band, i) => (
        <Fragment key={band.key}>{band.render(tones[i])}</Fragment>
      ))}
      <ConciergeRow />
    </>
  );
}
