import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllJournalArticles, getJournalBySlug } from '@/lib/journal';
import { TREATMENT_DEVICES } from '@/data/treatments';
import { DOCTOR_PROFILE } from '@/data/clinic';
import { buildJournalJsonLd } from '@/lib/seo';
import { withBasePath } from '@/lib/assetPath';
import JsonLd from '@/components/JsonLd';
import MotionReveal from '@/components/MotionReveal';
import BookButton from '@/components/BookButton';
import { formatDate } from '@/components/journal/journalMeta';
import JournalMedia from '@/components/journal/JournalMedia';

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllJournalArticles().map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const a = getJournalBySlug(params.slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    openGraph: { type: 'article', images: [{ url: withBasePath(a.heroImage) }], publishedTime: a.publishedAt },
  };
}

export default function JournalArticlePage({ params }: Params) {
  const a = getJournalBySlug(params.slug);
  if (!a) notFound();

  const related = a.relatedTreatmentSlugs
    .map((s) => TREATMENT_DEVICES.find((d) => d.slug === s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const others = getAllJournalArticles()
    .filter((x) => x.slug !== a.slug)
    .sort((x, y) => (x.category === a.category ? -1 : 0) - (y.category === a.category ? -1 : 0))
    .slice(0, 2);

  return (
    <>
      <JsonLd data={buildJournalJsonLd(a)} />

      <article>
        <header className="pt-[calc(var(--header-h)+clamp(3rem,6vw,6rem))]">
          <div className="page-grid gap-y-6">
            <p className="col-span-4 text-small text-muted md:col-span-8">
              <Link href="/journal/" className="link-quiet">
                Journal
              </Link>
              <span aria-hidden> / </span>
              {a.categoryLabel}
            </p>
            <h1 className="col-span-4 text-[clamp(2.3rem,1.5rem+3.2vw,4.4rem)] leading-[1.02] tracking-[-0.025em] md:col-span-9">
              {a.title}
            </h1>
            <p lang="ko" className="col-span-4 text-lead text-muted md:col-span-8">
              {a.koreanTitle}
            </p>
            <dl className="col-span-4 mt-4 flex flex-wrap gap-x-10 gap-y-4 text-small md:col-span-12">
              <div>
                <dt className="text-muted">Reviewed by</dt>
                <dd className="mt-1 font-medium">{a.reviewedBy}</dd>
              </div>
              <div>
                <dt className="text-muted">Written by</dt>
                <dd className="mt-1 font-medium">{a.author}</dd>
              </div>
              <div>
                <dt className="text-muted">Published</dt>
                <dd className="tabular mt-1 font-medium">{formatDate(a.publishedAt)}</dd>
              </div>
              <div>
                <dt className="text-muted">Reading time</dt>
                <dd className="tabular mt-1 font-medium">{a.readTime}</dd>
              </div>
            </dl>
          </div>
          <div className="mt-12 md:mt-16 md:pl-[8.333vw]">
            <JournalMedia
              heroImage={a.heroImage}
              heroVideo={a.heroVideo}
              eager
              className="aspect-[3/2] w-full object-cover md:aspect-[16/10]"
            />
          </div>
        </header>

        <div className="page-grid gap-y-14 py-section">
          <aside className="col-span-4 md:sticky md:top-[calc(var(--header-h)+2rem)] md:col-span-4 md:self-start">
            {a.keyTakeaways.length > 0 ? (
              <div className="bg-surface p-7">
                <h2 className="text-[1.25rem] font-medium">In short</h2>
                <ul className="mt-5 flex flex-col gap-4 text-body text-ink">
                  {a.keyTakeaways.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className="mt-8 text-small text-muted">
              <p>
                Original column:{' '}
                {a.sourceUrl ? (
                  <a href={a.sourceUrl} target="_blank" rel="noopener noreferrer" className="link-quiet text-ink">
                    {a.sourceLabel}
                  </a>
                ) : (
                  a.sourceLabel
                )}
              </p>
              <p className="tabular mt-1">Synced {formatDate(a.syncedAt)}</p>
            </div>
          </aside>

          <div className="col-span-4 md:col-span-7 md:col-start-6">
            <p className="text-lead text-ink">{a.excerpt}</p>
            {a.sections.map((s) => (
              <MotionReveal key={s.heading} as="section" className="mt-14">
                <h2 className="text-h3">{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 48)} className="mt-5 max-w-prose text-[1.125rem] leading-[1.75] text-ink/90">
                    {p}
                  </p>
                ))}
              </MotionReveal>
            ))}

            <div className="mt-16 flex items-center gap-6 bg-porcelain p-6">
              <img src={withBasePath(DOCTOR_PROFILE.signatureImage)} alt={`Signature of ${DOCTOR_PROFILE.name}`} className="h-12 w-auto" loading="lazy" />
              <p className="text-small text-muted">
                Medically reviewed by {DOCTOR_PROFILE.name}, {DOCTOR_PROFILE.credentials}. This column is general
                information and does not replace an in-person diagnosis.
              </p>
            </div>

            {a.tags.length > 0 ? (
              <p className="mt-8 text-small text-muted">Topics: {a.tags.join(', ')}</p>
            ) : null}
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <section className="bg-surface py-section" aria-labelledby="related-title">
          <div className="page-x mx-auto max-w-page">
            <div className="grid gap-6 md:grid-cols-12">
              <h2 id="related-title" className="text-h2 md:col-span-6">
                Treatments discussed here
              </h2>
              <div className="self-end md:col-span-4 md:col-start-9">
                <BookButton treatmentSlug={related[0].slug} />
              </div>
            </div>
            <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 md:gap-x-8">
              {related.map((d) => (
                <li key={d.slug}>
                  <Link href={`/treatments/${d.slug}/`} className="group block">
                    <div className="studio-stage">
                      <img src={withBasePath(d.image)} alt={`${d.name} by ${d.manufacturer}`} loading="lazy" className="group-hover:scale-[1.035]" />
                    </div>
                    <h3 className="mt-4 font-serif text-[1.5rem] leading-tight group-hover:underline">{d.name}</h3>
                    <p className="mt-1 text-label text-muted">{d.shortTagline}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {others.length > 0 ? (
        <section className="py-section" aria-labelledby="more-title">
          <div className="page-grid gap-y-12">
            <h2 id="more-title" className="col-span-4 text-h2 md:col-span-4">
              Keep reading
            </h2>
            {others.map((o, i) => (
              <article key={o.slug} className={`col-span-4 ${i === 0 ? 'md:col-span-4 md:col-start-5' : 'md:col-span-3 md:col-start-10 md:mt-24'}`}>
                <Link href={`/journal/${o.slug}/`} className="group block">
                  <JournalMedia
                    heroImage={o.heroImage}
                    heroVideo={o.heroVideo}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <p className="mt-5 text-label text-muted">{o.categoryLabel}</p>
                  <h3 className="mt-2 font-serif text-[1.55rem] leading-tight group-hover:underline">{o.title}</h3>
                  <p lang="ko" className="mt-1 text-label text-muted">
                    {o.koreanTitle}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
