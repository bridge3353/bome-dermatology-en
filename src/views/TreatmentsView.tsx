import Link from 'next/link';
import { localizedPath, type LocaleCode } from '@/i18n/locales';
import { formatTemplate } from '@/i18n/types';
import { getClinicData, getTreatmentDevices, getUi } from '@/lib/i18nData';
import { toCatalogueDevices } from '@/components/catalogueDevices';
import { buildLayerDeviceMap } from '@/components/home/layerDeviceMap';
import { withBasePath } from '@/lib/assetPath';
import PageIntro from '@/components/PageIntro';
import DeviceCatalogue from '@/components/DeviceCatalogue';
import SignatureProtocols from '@/components/SignatureProtocols';
import LayerExplorer from '@/components/home/LayerExplorer';
import ConciergeRow from '@/components/ConciergeRow';
import MotionReveal from '@/components/MotionReveal';

export default function TreatmentsView({ locale }: { locale: LocaleCode }) {
  const ui = getUi(locale);
  const tUi = ui.treatmentsPage;
  const { clinic, skinLayers } = getClinicData(locale);
  const plainLayers = skinLayers.map(({ id, label, depth, target, rationale, question }) => ({
    id,
    label,
    depth,
    target,
    rationale,
    question,
  }));
  const allDevices = getTreatmentDevices(locale);
  const deviceMap = buildLayerDeviceMap(locale);
  const care = clinic.additionalMedicalCare ?? [];
  const hydra = allDevices.find((d) => d.slug === 'hydrafacial');
  const hydraCare = care.find((c) => c.id === 'hydrafacial');

  return (
    <>
      <PageIntro
        title={tUi.title}
        lead={formatTemplate(tUi.lead, { count: allDevices.length })}
      >
        <Link href={localizedPath(locale, '/pricing/')} className="link-quiet text-body font-medium text-ink">
          {tUi.feesLink}
        </Link>
      </PageIntro>

      <section className="pb-section pt-16 md:pt-24" aria-label={tUi.directoryAria}>
        <div className="page-x mx-auto max-w-page">
          <DeviceCatalogue devices={toCatalogueDevices(locale)} headingLevel="h2" />
        </div>
      </section>

      <section className="bg-surface py-section" aria-labelledby="depth-title">
        <div className="page-x mx-auto max-w-page">
          <MotionReveal className="mb-14 md:mb-20">
            <h2 id="depth-title" className="max-w-[20ch] text-h2">
              {tUi.depthTitle}
            </h2>
          </MotionReveal>
          <LayerExplorer deviceMap={deviceMap} layers={plainLayers} />
        </div>
      </section>

      <div id="signature">
        <SignatureProtocols locale={locale} />
      </div>

      {care.length > 0 ? (
        <section id="medical-care" className="py-section" aria-labelledby="medical-care-title">
          <div className="page-x mx-auto max-w-page">
            <MotionReveal className="grid gap-6 md:grid-cols-12">
              <h2 id="medical-care-title" className="text-h2 md:col-span-7">
                {tUi.medicalCareTitle}
              </h2>
              <p className="max-w-[42ch] self-end text-body text-muted md:col-span-4 md:col-start-9">
                {tUi.medicalCareLead}
              </p>
            </MotionReveal>

            {hydra ? (
              <MotionReveal className="mt-16 grid gap-8 bg-surface p-7 md:mt-20 md:grid-cols-12 md:items-center md:gap-6 md:p-10">
                <div className="md:col-span-5">
                  <div className="relative mx-auto aspect-[3/4] w-full max-w-[19rem]">
                    <img
                      src={withBasePath(hydra.image)}
                      alt={`${hydra.name} — ${hydra.manufacturer}`}
                      className="h-full w-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div className="md:col-span-6 md:col-start-7">
                  <p className="font-serif text-small italic text-bronze">
                    {ui.nav.newlyIntroduced} · {hydra.modality ? ui.modalities[hydra.modality] : ui.modalities['Medical Skincare']}
                  </p>
                  <h3 className="mt-3 text-h3">{hydra.name}</h3>
                  <p lang="ko" className="mt-2 text-label text-muted">
                    {hydra.koreanName}
                  </p>
                  <p className="mt-6 max-w-[44ch] text-lead text-ink">{hydraCare?.summary ?? hydra.headlineSummary}</p>
                  {hydraCare ? <p className="mt-4 max-w-prose text-body text-muted">{hydraCare.clinicalScope}</p> : null}
                  <Link
                    href={localizedPath(locale, `/treatments/${hydra.slug}/`)}
                    className="link-quiet mt-8 inline-block text-body font-medium"
                  >
                    {formatTemplate(tUi.viewProtocolCta, { name: hydra.name })}
                  </Link>
                </div>
              </MotionReveal>
            ) : null}

            <ul className="mt-16 grid gap-x-8 gap-y-14 md:mt-20 md:grid-cols-2">
              {care
                .filter((c) => !(hydra && c.id === hydra.slug))
                .map((c, i) => (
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

      <ConciergeRow locale={locale} />
    </>
  );
}
