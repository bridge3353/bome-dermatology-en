import Link from 'next/link';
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
import { toCatalogueDevices } from '@/components/catalogueDevices';
import { buildPhysicianJsonLd } from '@/lib/seo';
import { TREATMENT_DEVICES } from '@/data/treatments';
import type { TreatmentNavItem } from '@/types/clinic';

export default function HomePage() {
  const devices = toCatalogueDevices();
  const opticDevices: TreatmentNavItem[] = TREATMENT_DEVICES.map(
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
      <JsonLd data={buildPhysicianJsonLd()} />
      <HomeHero treatmentCount={TREATMENT_DEVICES.length} />
      <PhilosophySection />
      <CinematicOpticsStage devices={opticDevices} />
      <DepthExplorerSection />
      <SpecialistSpotlight />

      <section id="devices" className="py-section" aria-labelledby="devices-title">
        <div className="page-x mx-auto max-w-page">
          <MotionReveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
            <h2 id="devices-title" className="text-h2 md:col-span-7">
              <span className="tabular">{TREATMENT_DEVICES.length}</span> systems &amp; skin boosters, one diagnosis
            </h2>
            <div className="self-end md:col-span-4 md:col-start-9">
              <p className="max-w-[40ch] text-body text-muted">
                Medical devices, injectable skin boosters and medical skincare, each chosen for the depth it reaches.
                Open any treatment for its parameters, protocol and aftercare.
              </p>
              <Link href="/treatments/" className="link-quiet mt-5 inline-block text-body font-medium">
                The full treatment directory
              </Link>
            </div>
          </MotionReveal>
          <DeviceCatalogue devices={devices} />
        </div>
      </section>

      <SignatureProtocols />
      <ArchitecturalGallery />
      <div id="journal">
        <JournalPreview />
      </div>
      <VisitFaq />
      <ConciergeRow />
    </>
  );
}
