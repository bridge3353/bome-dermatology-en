import Link from 'next/link';
import { localizedPath, type LocaleCode } from '@/i18n/locales';
import { getPricingForTreatmentLocalized, getUi } from '@/lib/i18nData';
import type { TreatmentDevice } from '@/types/clinic';
import { formatKrw } from '@/data/pricing';
import { withBasePath } from '@/lib/assetPath';
import MotionReveal from '@/components/MotionReveal';
import MechanismMotionMedia from './MechanismMotionMedia';
import { raisedClass, toneClass, uniqueParagraphs, type Tone } from './tone';

type Section = { device: TreatmentDevice; tone: Tone; locale?: LocaleCode };

/** Dark chapter: how the energy works, the acoustic diagram when there is one, and what sets it apart. */
export function MechanismChapter({ device }: { device: TreatmentDevice }) {
  const illus = device.clinicalIllustrations;
  const description = device.mechanismDescription !== device.headlineSummary ? device.mechanismDescription : null;
  const advantages = device.advantages;

  const advantageList = (layout: 'row' | 'stack') => (
    <MotionReveal
      as="ol"
      stagger
      className={
        layout === 'row'
          ? 'col-span-4 grid list-none gap-x-8 gap-y-10 sm:grid-cols-2 md:col-span-12 lg:mt-6 lg:grid-cols-3'
          : 'col-span-4 flex list-none flex-col gap-10 md:col-span-12 lg:col-span-6 lg:col-start-7'
      }
    >
      {advantages.map((a, i) => (
        <li key={a.title} className="grid grid-cols-[2.75rem_1fr] gap-x-3">
          <span className="tabular font-serif text-h3 leading-none text-field-muted">{i + 1}</span>
          <div>
            <p className="text-body font-medium text-field-ink">{a.title}</p>
            <p className="mt-2 max-w-[38ch] text-body text-field-ink/80">{a.description}</p>
          </div>
        </li>
      ))}
    </MotionReveal>
  );

  const textSpan = illus ? 'lg:col-span-6' : advantages.length > 0 ? 'lg:col-span-5' : 'lg:col-span-8';

  return (
    <section className={`${toneClass.field} py-section`} aria-labelledby="mechanism-title">
      <div className="page-grid items-center gap-y-12">
        <MotionReveal className={`col-span-4 md:col-span-12 ${textSpan}`}>
          <h2 id="mechanism-title" className="text-h2">
            {device.mechanismTitle}
          </h2>
          <p className="mt-4 text-lead text-field-ink">{device.mechanismSubtitle}</p>
          {description ? <p className="mt-6 max-w-prose text-body text-field-ink/80">{description}</p> : null}
        </MotionReveal>

        {illus ? (
          <figure className="col-span-4 md:col-span-12 lg:col-span-5 lg:col-start-8">
            {illus.mechanismVideo ? (
              <MechanismMotionMedia
                video={illus.mechanismVideo}
                image={illus.mechanismImage}
                alt={illus.mechanismAlt}
                caption={illus.mechanismCaption}
              />
            ) : (
              <>
                <div className="aspect-[4/3] w-full overflow-hidden bg-field">
                  <img
                    src={withBasePath(illus.mechanismImage)}
                    alt={illus.mechanismAlt}
                    width={1152}
                    height={864}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-label text-field-muted">{illus.mechanismCaption}</figcaption>
              </>
            )}
          </figure>
        ) : null}

        {advantages.length > 0 ? advantageList(illus ? 'row' : 'stack') : null}
      </div>
    </section>
  );
}

/** Clinical role: overview prose left; indications and expected timeline right. */
export function OverviewSection({ device, tone, locale = 'en' }: Section) {
  const td = getUi(locale).treatmentDetail;
  const paragraphs = uniqueParagraphs(device.overview, [
    device.headlineSummary,
    device.mechanismDescription,
    device.specialistNote,
  ]);
  const stages = device.timelineStages ?? [];

  return (
    <section className={`${toneClass[tone]} py-section`} aria-labelledby="overview-title">
      <div className="page-grid items-start gap-y-14">
        <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-5">
          <h2 id="overview-title" className="text-h2">
            {td.overviewTitle}
          </h2>
          {paragraphs.map((p) => (
            <p key={p.slice(0, 48)} className="mt-6 max-w-prose text-body text-muted">
              {p}
            </p>
          ))}
        </MotionReveal>

        <div className="col-span-4 md:col-span-12 lg:col-span-6 lg:col-start-7">
          <MotionReveal as="dl" stagger className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {device.targetIndications.map((t) => (
              <div key={t.title}>
                <dt className="font-serif text-h3">{t.title}</dt>
                <dd className="mt-3 text-body text-muted">{t.description}</dd>
              </div>
            ))}
          </MotionReveal>

          {stages.length > 0 ? (
            <div className="mt-24">
              <h3 className="text-h3">{td.timelineTitle}</h3>
              <MotionReveal as="ol" stagger className="mt-6 grid list-none gap-5 sm:grid-cols-2">
                {stages.map((s) => (
                  <li key={s.phase} className={`${raisedClass(tone)} p-6`}>
                    <p className="tabular text-small text-muted">{s.phase}</p>
                    <p className="mt-2 text-body font-medium text-ink">{s.title}</p>
                    <p className="mt-2 text-small text-muted">{s.description}</p>
                  </li>
                ))}
              </MotionReveal>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** Specification table, then the cross-modality comparison when the device has one. */
export function SpecificationSection({ device, tone, locale = 'en' }: Section) {
  const td = getUi(locale).treatmentDetail;
  const cmp = device.comparison;
  const fees = getPricingForTreatmentLocalized(locale, device.slug);

  return (
    <section className={`${toneClass[tone]} py-section`} aria-labelledby="spec-title">
      <div className="page-grid gap-y-10">
        <h2 id="spec-title" className="col-span-4 text-h2 md:col-span-12 lg:col-span-4">
          {td.specTitle}
        </h2>
        <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-8">
          <div className="flex flex-col gap-4 md:hidden">
            {device.depthOrTipSpecs.map((s) => (
              <div key={`${s.label}-${s.spec}`} className={`${raisedClass(tone)} p-5`}>
                <p className="text-body font-medium text-ink">
                  {s.label} · <span className="tabular">{s.spec}</span>
                </p>
                <dl className="mt-3 flex flex-col gap-2 text-small">
                  <div>
                    <dt className="font-medium text-ink">{td.specHeaders.layer}</dt>
                    <dd className="text-muted">{s.targetLayer}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-ink">{td.specHeaders.purpose}</dt>
                    <dd className="text-muted">{s.purpose}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <div className="hidden md:block" role="region" aria-labelledby="spec-title" tabIndex={0}>
            <table data-ui="spec-table" className="w-full table-fixed text-small lg:table-auto">
              <thead>
                <tr className="text-label text-muted">
                  <th scope="col" className="break-words font-medium">{td.specHeaders.tip}</th>
                  <th scope="col" className="break-words font-medium">{td.specHeaders.layer}</th>
                  <th scope="col" className="break-words font-medium">{td.specHeaders.spec}</th>
                  <th scope="col" className="break-words font-medium">{td.specHeaders.purpose}</th>
                </tr>
              </thead>
              <tbody>
                {device.depthOrTipSpecs.map((s) => (
                  <tr key={`${s.label}-${s.spec}`}>
                    <th scope="row" className="break-words font-medium text-ink">
                      {s.label}
                    </th>
                    <td className="break-words">{s.targetLayer}</td>
                    <td className="tabular break-words">{s.spec}</td>
                    <td className="break-words text-muted">{s.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </MotionReveal>

        {cmp ? (
          <>
            <div className="col-span-4 mt-16 md:col-span-12 lg:col-span-9">
              <h2 id="comparison-title" className="text-h3 md:text-h2">
                {cmp.title}
              </h2>
              <p className="mt-5 max-w-prose text-lead text-muted">{cmp.subtitle}</p>
            </div>
            <MotionReveal className="col-span-4 md:col-span-12">
              <div className="flex flex-col gap-4 md:hidden">
                {cmp.rows.map((row) => (
                  <div key={row[0]} className={`${raisedClass(tone)} p-5`}>
                    <p className="text-body font-medium text-ink">{row[0]}</p>
                    <dl className="mt-3 flex flex-col gap-3 text-small">
                      {cmp.headers.slice(1).map((header, i) => (
                        <div key={header}>
                          <dt className="font-medium text-ink">{header}</dt>
                          <dd className="text-muted">{row[i + 1]}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
                {cmp.caption ? <p className="pt-1 text-small text-muted">{cmp.caption}</p> : null}
              </div>
              <div className="hidden md:block" role="region" aria-labelledby="comparison-title" tabIndex={0}>
                <table data-ui="spec-table" className="w-full table-fixed text-small lg:table-auto">
                  {cmp.caption ? (
                    <caption className="caption-bottom pt-4 text-start text-small text-muted">{cmp.caption}</caption>
                  ) : null}
                  <thead>
                    <tr className="text-label text-muted">
                      {cmp.headers.map((h) => (
                        <th key={h} scope="col" className="break-words font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {cmp.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) =>
                          i === 0 ? (
                            <th key={cell} scope="row" className="break-words font-medium text-ink">
                              {cell}
                            </th>
                          ) : (
                            <td key={`${row[0]}-${i}`} className={`break-words ${i === 1 ? 'text-ink' : 'text-muted'}`}>
                              {cell}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </MotionReveal>
            <p className={`${raisedClass(tone)} col-span-4 p-6 text-lead text-ink md:col-span-12 lg:col-span-8`}>
              {cmp.bottomLine}
            </p>
          </>
        ) : null}

        {fees.length > 0 ? (
          <>
            <div className="col-span-4 mt-16 md:col-span-12 lg:col-span-8">
              <h2 id="treatment-fees-title" className="text-h3 md:text-h2">
                {td.feesTitle}
              </h2>
              <p className="mt-4 max-w-prose text-body text-muted">{td.feesLead}</p>
            </div>
            <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-8">
              <div className="flex flex-col gap-4 md:hidden">
                {fees.map((fee) => (
                  <div key={fee.id} className={`${raisedClass(tone)} p-5`}>
                    <p className="text-body font-medium text-ink">{fee.name}</p>
                    <p className="mt-1 text-small text-muted">{fee.unit}</p>
                    <p className="tabular mt-3 text-lead font-medium text-ink">{formatKrw(fee.priceKrw)}</p>
                  </div>
                ))}
              </div>
              <div className="hidden md:block" role="region" aria-labelledby="treatment-fees-title" tabIndex={0}>
                <table data-ui="spec-table" className="w-full text-small">
                  <thead>
                    <tr className="text-label text-muted">
                      <th scope="col" className="font-medium">{td.feeHeaders.option}</th>
                      <th scope="col" className="font-medium">{td.feeHeaders.unit}</th>
                      <th scope="col" className="pe-0 text-end font-medium">{td.feeHeaders.fee}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fees.map((fee) => (
                      <tr key={fee.id}>
                        <th scope="row" className="font-medium text-ink">{fee.name}</th>
                        <td className="text-muted">{fee.unit}</td>
                        <td className="tabular pe-0 text-end font-medium text-ink">{formatKrw(fee.priceKrw)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Link href={localizedPath(locale, '/pricing/')} className="link-quiet mt-6 inline-block text-small font-medium text-ink">
                {td.viewFullFeesLink}
              </Link>
            </MotionReveal>
          </>
        ) : null}
      </div>
    </section>
  );
}

/** Candidacy (who benefits, when BOMÉ defers) above the visit sequence. */
export function CandidacyProtocolSection({ device, tone, locale = 'en' }: Section) {
  const td = getUi(locale).treatmentDetail;
  const c = device.candidacy;
  const columns = c
    ? [
        { id: 'ideal', title: td.idealForTitle, items: c.idealFor },
        { id: 'defer', title: td.deferTitle, items: c.cautionOrDefer },
      ]
    : [];

  return (
    <section className={`${toneClass[tone]} py-section`} aria-labelledby={c ? 'candidacy-title' : 'protocol-title'}>
      <div className="page-grid gap-y-10">
        {c ? (
          <>
            <h2 id="candidacy-title" className="col-span-4 text-h2 md:col-span-12 lg:col-span-8">
              {td.candidacyTitle}
            </h2>
            {columns.map((col) => (
              <MotionReveal key={col.id} className={`${raisedClass(tone)} col-span-4 p-7 md:col-span-6`}>
                <h3 className="text-h3">{col.title}</h3>
                <dl className="mt-8 flex flex-col gap-6">
                  {col.items.map((item) => (
                    <div key={item.title}>
                      <dt className="text-body font-medium text-ink">{item.title}</dt>
                      <dd className="mt-1 text-body text-muted">{item.detail}</dd>
                    </div>
                  ))}
                </dl>
              </MotionReveal>
            ))}
          </>
        ) : null}

        <h2 id="protocol-title" className={`col-span-4 text-h2 md:col-span-12 ${c ? 'mt-20' : ''}`}>
          {td.protocolTitle}
        </h2>
        <MotionReveal as="ol" stagger className="col-span-4 grid list-none gap-x-8 gap-y-10 sm:grid-cols-2 md:col-span-12 lg:grid-cols-4">
          {device.protocolSteps.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[2.75rem_1fr] gap-x-3">
              <span className="tabular font-serif text-h3 leading-none text-muted">{i + 1}</span>
              <div>
                <h3 className="text-lead">{step.title}</h3>
                <p className="mt-2 max-w-prose text-body text-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </MotionReveal>
      </div>
    </section>
  );
}
