import type { Metadata } from 'next';
import PageIntro from '@/components/PageIntro';
import DeviceCatalogue from '@/components/DeviceCatalogue';
import SignatureProtocols from '@/components/SignatureProtocols';
import LayerExplorer from '@/components/home/LayerExplorer';
import { buildLayerDeviceMap } from '@/components/home/layerDeviceMap';
import ConciergeRow from '@/components/ConciergeRow';
import MotionReveal from '@/components/MotionReveal';
import { toCatalogueDevices } from '@/components/catalogueDevices';
import { CLINIC_PROFILE } from '@/data/clinic';

export const metadata: Metadata = {
  title: 'Treatments and medical devices',
  description:
    'Twelve medical devices at BOMÉ Dermatologic Clinic, Seoul: lifting and contour, skin quality and tone, regenerative care, diagnostics and recovery, each calibrated by a board-certified dermatologist.',
};

export default function TreatmentsPage() {
  const deviceMap = buildLayerDeviceMap();
  const care = CLINIC_PROFILE.additionalMedicalCare ?? [];

  return (
    <>
      <PageIntro
        title="Treatments chosen by depth, not by trend"
        lead="Twelve medical systems, each matched to the layer of the face it reaches. Your plan is set only after Dr. Kwon has examined your skin in person."
      />

      <section className="pb-section pt-16 md:pt-24" aria-label="Device directory">
        <div className="page-x mx-auto max-w-page">
          <DeviceCatalogue devices={toCatalogueDevices()} headingLevel="h2" />
        </div>
      </section>

      <section className="bg-surface py-section" aria-labelledby="depth-title">
        <div className="page-x mx-auto max-w-page">
          <MotionReveal className="mb-14 md:mb-20">
            <h2 id="depth-title" className="max-w-[20ch] text-h2">
              Start from the layer instead
            </h2>
          </MotionReveal>
          <LayerExplorer deviceMap={deviceMap} />
        </div>
      </section>

      <div id="signature">
        <SignatureProtocols />
      </div>

      {care.length > 0 ? (
        <section id="medical-care" className="py-section" aria-labelledby="medical-care-title">
          <div className="page-x mx-auto max-w-page">
            <MotionReveal className="grid gap-6 md:grid-cols-12">
              <h2 id="medical-care-title" className="text-h2 md:col-span-7">
                Medical dermatology, beyond the devices
              </h2>
              <p className="max-w-[42ch] self-end text-body text-muted md:col-span-4 md:col-start-9">
                Lesions, injectables, inflamed acne and recovering skin are examined and treated by the same
                board-certified dermatologist.
              </p>
            </MotionReveal>

            <ul className="mt-16 grid gap-x-8 gap-y-14 md:mt-20 md:grid-cols-2">
              {care.map((c, i) => (
                <MotionReveal
                  key={c.id}
                  as="li"
                  className={`bg-surface p-7 md:p-10 ${i % 2 === 1 ? 'md:mt-16' : ''}`}
                >
                  <article id={`care-${c.id}`}>
                    <p className="text-label text-muted">{c.category}</p>
                    <h3 className="mt-3 text-h3">{c.name}</h3>
                    <p lang="ko" className="mt-2 text-label text-muted">
                      {c.koreanName}
                    </p>
                    <p className="mt-6 text-lead text-ink">{c.summary}</p>
                    <p className="mt-4 max-w-prose text-body text-muted">{c.clinicalScope}</p>
                  </article>
                </MotionReveal>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <ConciergeRow />
    </>
  );
}
