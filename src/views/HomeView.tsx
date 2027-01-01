import Link from 'next/link';
import { localizedPath, type LocaleCode } from '@/i18n/locales';
import { formatTemplate } from '@/i18n/types';
import { getClinicData, getTreatmentDevices, getUi } from '@/lib/i18nData';
import { toCatalogueDevices } from '@/components/catalogueDevices';
import { buildPhysicianJsonLd } from '@/lib/seo';
import HomeHero from '@/components/home/HomeHero';
import PhilosophySection, { DepthExplorerSection } from '@/components/home/PhilosophySection';
import CinematicOpticsStage from '@/components/home/CinematicOpticsStage';
import SpecialistSpotlight from '@/components/SpecialistSpotlight';
import DeviceCatalogue from '@/components/DeviceCatalogue';
import SignatureProtocols from '@/components/SignatureProtocols';
import ArchitecturalGallery from '@/components/ArchitecturalGallery';
import JournalPreview from '@/components/journal/JournalPreview';
import VisitFaq from '@/components/VisitFaq';
import ConciergeRow from '@/components/ConciergeRow';
import MotionReveal from '@/components/MotionReveal';
import JsonLd from '@/components/JsonLd';
import type { TreatmentNavItem } from '@/types/clinic';

export default function HomeView({ locale }: { locale: LocaleCode }) {
  const ui = getUi(locale);
  const { clinic, doctors } = getClinicData(locale);
  const allDevices = getTreatmentDevices(locale);
  const devices = toCatalogueDevices(locale);
  const opticDevices: TreatmentNavItem[] = allDevices.map(
    ({ slug, name, manufacturer, category, modality, isNew, image }) => ({
      slug,
      name,
      manufacturer,
      category,
      modality,
      isNew,
      image,
    }),
  );

  return (
    <>
      <JsonLd data={buildPhysicianJsonLd(locale, doctors)} />
      <HomeHero
        treatmentCount={allDevices.length}
        doctorCount={doctors.length}
        specialistStatLabel={clinic.specialistHighlight.statLabel}
      />
      <PhilosophySection locale={locale} />
      <CinematicOpticsStage devices={opticDevices} />
      <DepthExplorerSection locale={locale} />
      <SpecialistSpotlight locale={locale} />

      <section id="devices" className="py-section" aria-labelledby="devices-title">
        <div className="page-x mx-auto max-w-page">
          <MotionReveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
            <h2 id="devices-title" className="text-h2 md:col-span-7">
              {formatTemplate(ui.home.devices.title, { count: allDevices.length })}
            </h2>
            <div className="self-end md:col-span-4 md:col-start-9">
              <p className="max-w-[40ch] text-body text-muted">{ui.home.devices.intro}</p>
              <Link
                href={localizedPath(locale, '/treatments/')}
                className="link-quiet mt-5 inline-block text-body font-medium"
              >
                {ui.home.devices.directoryLink}
              </Link>
            </div>
          </MotionReveal>
          <DeviceCatalogue devices={devices} />
        </div>
      </section>

      <SignatureProtocols locale={locale} />
      <ArchitecturalGallery locale={locale} />
      <div id="journal">
        <JournalPreview locale={locale} />
      </div>
      <VisitFaq locale={locale} />
      <ConciergeRow locale={locale} />
    </>
  );
}
