import type { Metadata } from 'next';
import PageIntro from '@/components/PageIntro';
import DeviceCatalogue from '@/components/DeviceCatalogue';
import SignatureProtocols from '@/components/SignatureProtocols';
import LayerExplorer from '@/components/home/LayerExplorer';
import { buildLayerDeviceMap } from '@/components/home/layerDeviceMap';
import ConciergeRow from '@/components/ConciergeRow';
import MotionReveal from '@/components/MotionReveal';
import { toCatalogueDevices } from '@/components/catalogueDevices';

export const metadata: Metadata = {
  title: 'Treatments and medical devices',
  description:
    'Twelve medical devices at BOMÉ Dermatologic Clinic, Seoul: lifting and contour, skin quality and tone, regenerative care, diagnostics and recovery, each calibrated by a board-certified dermatologist.',
};

export default function TreatmentsPage() {
  const deviceMap = buildLayerDeviceMap();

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

      <SignatureProtocols />
      <ConciergeRow />
    </>
  );
}
