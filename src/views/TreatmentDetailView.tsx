import { Fragment, type ReactNode } from 'react';
import { notFound } from 'next/navigation';
import type { LocaleCode } from '@/i18n/locales';
import { getTreatmentBySlugLocalized, getTreatmentDevices, getUi } from '@/lib/i18nData';
import { buildProcedureJsonLd } from '@/lib/seo';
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
import {
  AftercareFaqSection,
  PairedDevicesSection,
  SpecialistEvidenceSection,
} from '@/components/treatment/TreatmentTrustSections';
import { assignTones, type Tone } from '@/components/treatment/tone';
import type { TreatmentDevice } from '@/types/clinic';

type Band = { key: string; kind: 'light' | 'dark'; render: (tone: Tone) => ReactNode };

function buildBands(device: TreatmentDevice, paired: TreatmentDevice[], locale: LocaleCode): Band[] {
  const bands: Band[] = [{ key: 'hero', kind: 'light', render: () => <TreatmentHero device={device} locale={locale} /> }];

  if (device.directAnswer) {
    bands.push({
      key: 'answer',
      kind: 'light',
      render: (tone) => <DirectAnswer device={device} tone={tone} locale={locale} />,
    });
  }
  if (device.clinicalIllustrations && device.interactiveLayers?.length) {
    const { clinicalIllustrations, interactiveLayers } = device;
    bands.push({
      key: 'explorer',
      kind: 'light',
      render: (tone) => (
        <InteractiveAnatomyExplorer layers={interactiveLayers} illustrations={clinicalIllustrations} tone={tone} />
      ),
    });
  }

  bands.push(
    { key: 'mechanism', kind: 'dark', render: () => <MechanismChapter device={device} /> },
    { key: 'overview', kind: 'light', render: (tone) => <OverviewSection device={device} tone={tone} locale={locale} /> },
    { key: 'specs', kind: 'light', render: (tone) => <SpecificationSection device={device} tone={tone} locale={locale} /> },
    {
      key: 'candidacy',
      kind: 'light',
      render: (tone) => <CandidacyProtocolSection device={device} tone={tone} locale={locale} />,
    },
    {
      key: 'specialist',
      kind: 'light',
      render: (tone) => <SpecialistEvidenceSection device={device} tone={tone} locale={locale} />,
    },
    {
      key: 'aftercare',
      kind: 'light',
      render: (tone) => <AftercareFaqSection device={device} tone={tone} locale={locale} />,
    },
  );

  if (paired.length > 0) {
    bands.push({
      key: 'paired',
      kind: 'light',
      render: (tone) => <PairedDevicesSection device={device} paired={paired} tone={tone} locale={locale} />,
    });
  }
  return bands;
}

export default function TreatmentDetailView({ locale, slug }: { locale: LocaleCode; slug: string }) {
  const ui = getUi(locale);
  const allDevices = getTreatmentDevices(locale);
  const device = getTreatmentBySlugLocalized(locale, slug);
  if (!device) notFound();

  const paired = device.synergySlugs
    .map((s) => allDevices.find((d) => d.slug === s))
    .filter((d): d is TreatmentDevice => Boolean(d));

  const bands = buildBands(device, paired, locale);
  const tones = assignTones(bands.map((b) => b.kind));

  return (
    <>
      <JsonLd data={buildProcedureJsonLd(device, locale, ui)} />
      <div aria-hidden className="h-[var(--header-h)]" />
      <DeviceSwitcher
        items={allDevices.map(({ slug: s, name, category }) => ({ slug: s, name, category }))}
        current={device.slug}
        currentCategory={device.category}
      />
      {bands.map((band, i) => (
        <Fragment key={band.key}>{band.render(tones[i])}</Fragment>
      ))}
      <ConciergeRow locale={locale} />
    </>
  );
}
