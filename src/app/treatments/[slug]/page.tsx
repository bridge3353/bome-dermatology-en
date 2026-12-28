import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DOCTOR_PROFILES } from '@/data/clinic';
import { TREATMENT_DEVICES, getAllTreatmentSlugs, getTreatmentBySlug } from '@/data/treatments';
import { buildProcedureJsonLd } from '@/lib/seo';
import { withBasePath } from '@/lib/assetPath';
import JsonLd from '@/components/JsonLd';
import MotionReveal from '@/components/MotionReveal';
import BookButton from '@/components/BookButton';
import FaqList from '@/components/FaqList';
import DeviceSwitcher from '@/components/treatment/DeviceSwitcher';
import ConciergeRow from '@/components/ConciergeRow';

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTreatmentSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const device = getTreatmentBySlug(params.slug);
  if (!device) return {};
  return {
    title: `${device.name}: ${device.shortTagline}`,
    description: device.headlineSummary,
    openGraph: { images: [{ url: withBasePath(device.image) }] },
  };
}

export default function TreatmentDetailPage({ params }: Params) {
  const device = getTreatmentBySlug(params.slug);
  if (!device) notFound();

  const pairedDevices = device.synergySlugs
    .map((s) => TREATMENT_DEVICES.find((d) => d.slug === s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const facts = [
    { label: 'Session', value: device.sessionTime },
    { label: 'Downtime', value: device.downtime },
    { label: 'Comfort', value: device.anesthesia },
    { label: 'Recommended cycle', value: device.recommendedCycle },
  ];

  return (
    <>
      <JsonLd data={buildProcedureJsonLd(device)} />
      <div aria-hidden className="h-[var(--header-h)]" />
      <DeviceSwitcher items={TREATMENT_DEVICES.map(({ slug, name }) => ({ slug, name }))} current={device.slug} />

      {/* Stage: text left, the device on porcelain right. */}
      <section className="pb-section pt-12 md:pt-20">
        <div className="page-grid items-start gap-y-12">
          <div className="col-span-4 md:col-span-6 md:pt-10">
            <p className="text-small text-muted">
              <Link href="/treatments/" className="link-quiet">
                Treatments
              </Link>
              <span aria-hidden> / </span>
              {device.category}
              {device.modality && device.modality !== 'Medical Device' ? <span> · {device.modality}</span> : null}
              {device.isNew ? <span className="font-serif italic text-bronze"> · Newly Introduced</span> : null}
            </p>
            <h1 className="mt-6 text-h1">{device.name}</h1>
            <p className="mt-3 text-body text-muted">
              {device.manufacturer} <span lang="ko">· {device.koreanName}</span>
            </p>
            <p className="mt-8 max-w-[38ch] text-lead text-ink">{device.headlineSummary}</p>

            <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-8 gap-y-6">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-label text-muted">{f.label}</dt>
                  <dd className="tabular mt-1 text-[1.0625rem] font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <BookButton treatmentSlug={device.slug}>Ask about {device.name}</BookButton>
              {device.badgeText ? <p className="text-small font-medium text-bronze">{device.badgeText}</p> : null}
            </div>
          </div>

          <figure className="col-span-4 md:col-span-5 md:col-start-8">
            <div className="studio-stage">
              <img src={withBasePath(device.image)} alt={`${device.name} by ${device.manufacturer}`} loading="eager" />
            </div>
            <figcaption className="mt-3 text-label text-muted">{device.shortTagline}</figcaption>
          </figure>
        </div>
      </section>

      {/* Overview and indications */}
      <section className="bg-surface py-section" aria-labelledby="overview-title">
        <div className="page-grid gap-y-14">
          <MotionReveal className="col-span-4 md:col-span-5">
            <h2 id="overview-title" className="text-h2">
              What it treats
            </h2>
            {device.overview.map((p) => (
              <p key={p.slice(0, 40)} className="mt-6 max-w-prose text-body text-muted">
                {p}
              </p>
            ))}
          </MotionReveal>
          <MotionReveal as="dl" stagger className="col-span-4 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:col-span-6 md:col-start-7">
            {device.targetIndications.map((t) => (
              <div key={t.title}>
                <dt className="font-serif text-h3">{t.title}</dt>
                <dd className="mt-3 text-body text-muted">{t.description}</dd>
              </div>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* Mechanism and specification table */}
      <section className="py-section" aria-labelledby="mechanism-title">
        <div className="page-grid gap-y-12">
          <MotionReveal className="col-span-4 md:col-span-5">
            <h2 id="mechanism-title" className="text-h2">
              {device.mechanismTitle}
            </h2>
            <p className="mt-4 text-lead text-ink">{device.mechanismSubtitle}</p>
            <p className="mt-6 max-w-prose text-body text-muted">{device.mechanismDescription}</p>
          </MotionReveal>
          <MotionReveal className="col-span-4 overflow-x-auto md:col-span-7 md:col-start-6 md:pt-4">
            <table data-ui="spec-table" className="w-full min-w-[34rem] text-[15px]">
              <caption className="mb-4 text-left text-small font-medium text-ink">Depth and tip specification</caption>
              <thead>
                <tr className="text-label text-muted">
                  <th scope="col" className="font-medium">Tip or mode</th>
                  <th scope="col" className="font-medium">Target layer</th>
                  <th scope="col" className="font-medium">Specification</th>
                  <th scope="col" className="font-medium">Purpose</th>
                </tr>
              </thead>
              <tbody>
                {device.depthOrTipSpecs.map((s) => (
                  <tr key={`${s.label}-${s.spec}`}>
                    <th scope="row" className="font-medium text-ink">
                      {s.label}
                    </th>
                    <td>{s.targetLayer}</td>
                    <td className="tabular">{s.spec}</td>
                    <td className="text-muted">{s.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </MotionReveal>

          {device.advantages.length > 0 ? (
            <MotionReveal as="dl" stagger className="col-span-4 mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:col-span-12 md:grid-cols-3">
              {device.advantages.map((a, i) => (
                <div key={a.title} className={i % 3 === 1 ? 'md:mt-12' : ''}>
                  <dt className="text-[1.125rem] font-medium">{a.title}</dt>
                  <dd className="mt-2 max-w-[38ch] text-body text-muted">{a.description}</dd>
                </div>
              ))}
            </MotionReveal>
          ) : null}
        </div>
      </section>

      {/* Protocol: a genuine ordered sequence, so it is a real ordered list. */}
      <section className="bg-field py-section text-field-ink" aria-labelledby="protocol-title">
        <div className="page-grid gap-y-14">
          <MotionReveal className="col-span-4 md:col-span-4">
            <h2 id="protocol-title" className="text-h2">
              The visit, in order
            </h2>
          </MotionReveal>
          <MotionReveal as="ol" stagger className="col-span-4 flex list-none flex-col gap-10 md:col-span-7 md:col-start-6">
            {device.protocolSteps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-x-4 md:grid-cols-[4.5rem_1fr]">
                <span className="tabular font-serif text-[2.2rem] leading-none text-field-muted">{i + 1}</span>
                <div>
                  <h3 className="text-[1.25rem] font-medium leading-snug">{step.title}</h3>
                  <p className="mt-2 max-w-prose text-body text-field-ink/80">{step.description}</p>
                </div>
              </li>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* Specialist note */}
      <section className="py-section" aria-labelledby="note-title">
        <div className="page-grid items-center gap-y-10">
          <div className="col-span-4 grid grid-cols-2 gap-4 md:col-span-4">
            {DOCTOR_PROFILES.map((doc) => (
              <figure key={doc.name}>
                <img src={withBasePath(doc.portraitImage)} alt={`Portrait of ${doc.name}`} width={945} height={896} loading="lazy" className="w-full" />
                <figcaption className="mt-3 text-label leading-snug text-muted">{doc.name}</figcaption>
              </figure>
            ))}
          </div>
          <MotionReveal className="col-span-4 md:col-span-7 md:col-start-6">
            <h2 id="note-title" className="text-h3">
              A note from our {DOCTOR_PROFILES.length === 2 ? 'two' : ''} board-certified dermatologists
            </h2>
            <blockquote className="mt-6 font-serif text-[clamp(1.5rem,1.2rem+1.1vw,2.2rem)] leading-[1.25] text-ink">
              {device.specialistNote}
            </blockquote>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              {DOCTOR_PROFILES.map((doc) =>
                doc.signatureImage ? (
                  <img key={doc.name} src={withBasePath(doc.signatureImage)} alt={`Signature of ${doc.name}`} className="h-11 w-auto" loading="lazy" />
                ) : null,
              )}
              <p className="text-small text-muted">
                {DOCTOR_PROFILES.map((doc) => doc.name).join(' & ')}, {DOCTOR_PROFILES[0].credentials}s
              </p>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Post-care and FAQ */}
      <section className="bg-surface py-section" aria-labelledby="aftercare-title">
        <div className="page-grid gap-y-16">
          <MotionReveal className="col-span-4 md:col-span-5">
            <h2 id="aftercare-title" className="text-h2">
              Aftercare
            </h2>
            <dl className="mt-10 flex flex-col gap-8">
              {device.postCare.map((p) => (
                <div key={p.title}>
                  <dt className="text-[1.125rem] font-medium">{p.title}</dt>
                  <dd className="mt-2 max-w-prose text-body text-muted">{p.guidance}</dd>
                </div>
              ))}
            </dl>
          </MotionReveal>
          <div className="col-span-4 md:col-span-6 md:col-start-7">
            <h2 className="text-h2">Questions</h2>
            <FaqList faqs={device.faqs} className="mt-8" />
          </div>
        </div>
      </section>

      {/* Complementary paired devices */}
      {pairedDevices.length > 0 ? (
        <section className="py-section" aria-labelledby="paired-title">
          <div className="page-x mx-auto max-w-page">
            <h2 id="paired-title" className="max-w-[20ch] text-h2">
              Often paired with {device.name}
            </h2>
            <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 md:gap-x-8">
              {pairedDevices.map((s, i) => (
                <li key={s.slug} className={i % 2 === 1 ? 'md:mt-16' : ''}>
                  <Link href={`/treatments/${s.slug}/`} className="group block">
                    <div className="studio-stage">
                      <img src={withBasePath(s.image)} alt={`${s.name} by ${s.manufacturer}`} loading="lazy" className="group-hover:scale-[1.035]" />
                    </div>
                    <h3 className="mt-4 font-serif text-[1.5rem] leading-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                      {s.name}
                    </h3>
                    <p className="mt-1 text-label text-muted">{s.category}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <ConciergeRow />
    </>
  );
}
