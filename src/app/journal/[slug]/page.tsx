import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllJournalArticles, getJournalBySlug } from '@/lib/journal';
import { TREATMENT_DEVICES } from '@/data/treatments';
import { DOCTOR_PROFILE, DOCTOR_PROFILES } from '@/data/clinic';
import { buildJournalJsonLd } from '@/lib/seo';
import { withBasePath } from '@/lib/assetPath';
import JsonLd from '@/components/JsonLd';
import MotionReveal from '@/components/MotionReveal';
import BookButton from '@/components/BookButton';
import { formatDate, isPortraitCover } from '@/components/journal/journalMeta';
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

  // Match the reviewer by name (e.g. "Dr. Soo-yi Choi, M.D."), falling back to the chief director.
  const reviewerKey = a.reviewedBy.toLowerCase();
  const reviewer =
    DOCTOR_PROFILES.find((d) => {
      const core = d.name.replace(/,.*$/, '').replace(/^Dr\.\s*/, '').toLowerCase();
      return reviewerKey.includes(core) || reviewerKey.includes(core.split(' ').pop() ?? core);
    }) ?? DOCTOR_PROFILE;
  const summary = a.summaryHighlights ?? [];
  const faqs = a.faqs ?? [];
  const portrait = isPortraitCover(a);
  const showJumpLinks = a.sections.length >= 3 && (summary.length > 0 || faqs.length > 0);

  const others = getAllJournalArticles()
    .filter((x) => x.slug !== a.slug)
    .sort((x, y) => (x.category === a.category ? -1 : 0) - (y.category === a.category ? -1 : 0))
    .slice(0, 2);

  return (
    <>
      <JsonLd data={buildJournalJsonLd(a)} />

      <article>
        <header
          className={
            portrait
              ? 'pt-[calc(var(--header-h)+clamp(2.25rem,4.5vw,4rem))] pb-6 md:pb-8'
              : 'pt-[calc(var(--header-h)+clamp(3rem,6vw,6rem))]'
          }
        >
          {portrait ? (
            <div className="page-grid items-start gap-y-10">
              <div className="col-span-4 md:col-span-6 lg:col-span-7">
                <nav aria-label="Breadcrumb" className="text-small text-muted">
                  <Link href="/journal/" className="link-quiet">
                    Journal
                  </Link>
                  <span aria-hidden> / </span>
                  <span>{a.categoryLabel}</span>
                </nav>
                <h1 className="mt-5 text-[clamp(2rem,1.1rem+2.4vw,4.1rem)] leading-[1.03] tracking-[-0.025em]">
                  {a.title}
                </h1>
                <p lang="ko" className="mt-5 text-lead text-muted">
                  {a.koreanTitle}
                </p>
                <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-4 text-small">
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
                <p className="mt-8 max-w-prose text-lead text-ink">{a.excerpt}</p>
              </div>
              <div className="col-span-4 md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9">
                <JournalMedia
                  heroImage={a.heroImage}
                  heroVideo={a.heroVideo}
                  eager
                  className="aspect-[4/5] w-full max-w-[26rem] object-cover md:max-w-none"
                />
              </div>
            </div>
          ) : (
            <>
              <div className="page-grid gap-y-6">
                <nav aria-label="Breadcrumb" className="col-span-4 text-small text-muted md:col-span-8">
                  <Link href="/journal/" className="link-quiet">
                    Journal
                  </Link>
                  <span aria-hidden> / </span>
                  <span>{a.categoryLabel}</span>
                </nav>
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
              <div className="page-grid mt-10 md:mt-14">
                <div className="col-span-4 md:col-span-12">
                  <JournalMedia
                    heroImage={a.heroImage}
                    heroVideo={a.heroVideo}
                    eager
                    className="aspect-[3/2] w-full max-w-[56rem] object-cover"
                  />
                </div>
              </div>
            </>
          )}
        </header>

        <div className={portrait ? 'page-grid gap-y-12 pt-8 pb-section md:pt-12' : 'page-grid gap-y-14 py-section'}>
          <aside className="col-span-4 min-w-0 md:sticky md:top-[calc(var(--header-h)+2rem)] md:col-span-4 md:self-start">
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

          <div className="col-span-4 min-w-0 md:col-span-7 md:col-start-6">
            {!portrait ? <p className="mb-12 text-lead text-ink">{a.excerpt}</p> : null}

            {summary.length > 0 ? (
              <section aria-labelledby="summary-title" className="bg-surface p-7 md:p-9">
                <h2 id="summary-title" className="font-serif text-[1.5rem] leading-tight">
                  30-second clinical summary
                </h2>
                <dl className="mt-6 flex flex-col gap-5">
                  {summary.map((item) => (
                    <div key={item.label} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6">
                      <dt className="text-small font-medium text-ink">{item.label}</dt>
                      <dd className="text-body text-ink/90">{item.text}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}

            {showJumpLinks ? (
              <nav aria-labelledby="questions-title" className={summary.length > 0 || !portrait ? 'mt-10' : ''}>
                <h2 id="questions-title" className="text-small font-medium text-muted">
                  Questions covered
                </h2>
                <ol className="mt-4 flex flex-col gap-1">
                  {a.sections.map((sec, i) => (
                    <li key={sec.heading}>
                      <a href={`#section-${i + 1}`} className="group flex items-baseline gap-5 py-2 text-body text-ink">
                        <span className="tabular w-6 shrink-0 font-serif text-bronze">{i + 1}</span>
                        <span className="group-hover:underline group-hover:underline-offset-4">{sec.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}

            {a.sections.map((sec, i) => {
              const sectionImages = sec.images ?? (sec.image ? [sec.image] : []);
              return (
                <MotionReveal key={sec.heading} as="section" className="mt-12 min-w-0 first:mt-0">
                  <h2 id={`section-${i + 1}`} className="scroll-mt-[calc(var(--header-h)+1.5rem)] text-h3">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p) => (
                    <p key={p.slice(0, 48)} className="mt-5 max-w-prose text-[1.125rem] leading-[1.75] text-ink/90">
                      {p}
                    </p>
                  ))}
                  {sectionImages.length > 0 ? (
                    <div
                      className={
                        sectionImages.length > 1
                          ? 'mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2'
                          : 'mt-7'
                      }
                    >
                      {sectionImages.map((img) => (
                        <figure
                          key={img.src}
                          className={
                            sectionImages.length > 1
                              ? 'w-full min-w-0'
                              : 'w-full min-w-0 max-w-[34rem]'
                          }
                        >
                          <img
                            src={withBasePath(img.src)}
                            alt={img.alt}
                            loading="lazy"
                            decoding="async"
                            className="h-auto w-full"
                          />
                          {img.caption ? (
                            <figcaption className="mt-3 text-label text-muted">{img.caption}</figcaption>
                          ) : null}
                        </figure>
                      ))}
                    </div>
                  ) : null}
                  {sec.comparisonTable ? (
                    <div data-ui="spec-table" className="mt-8 w-full min-w-0 overflow-x-auto">
                      <table className="w-full table-fixed border-collapse text-left text-small sm:min-w-[32rem] sm:table-auto">
                        {sec.comparisonTable.caption ? (
                          <caption className="mb-3 caption-top text-left font-serif text-[1.2rem] text-ink">
                            {sec.comparisonTable.caption}
                          </caption>
                        ) : null}
                        <thead>
                          <tr className="bg-surface">
                            {sec.comparisonTable.headers.map((head) => (
                              <th key={head} scope="col" className="break-words px-2.5 py-3 align-bottom font-medium text-ink sm:px-4">
                                {head}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.comparisonTable.rows.map((row) => (
                            <tr key={row.join('|')} className="even:bg-surface/50">
                              {row.map((cell, ci) =>
                                ci === 0 ? (
                                  <th key={ci} scope="row" className="break-words px-2.5 py-3.5 align-top font-medium text-ink sm:px-4">
                                    {cell}
                                  </th>
                                ) : (
                                  <td key={ci} className="break-words px-2.5 py-3.5 align-top leading-snug text-muted sm:px-4">
                                    {cell}
                                  </td>
                                ),
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </MotionReveal>
              );
            })}

            {faqs.length > 0 ? (
              <section aria-labelledby="faq-title" className="mt-16">
                <h2 id="faq-title" className="text-h3">
                  Frequently asked questions
                </h2>
                <div className="mt-6 flex flex-col gap-2">
                  {faqs.map((f) => (
                    <details key={f.question} className="group bg-surface px-6">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[1.0625rem] font-medium text-ink [&::-webkit-details-marker]:hidden">
                        {f.question}
                        <span aria-hidden className="chevron mt-2 shrink-0 transition-transform duration-300 ease-quiet group-open:rotate-180" />
                      </summary>
                      <p className="max-w-prose pb-6 text-body text-muted">{f.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            <div className="mt-16 flex flex-col items-start gap-4 bg-surface p-6 sm:flex-row sm:items-center sm:gap-6">
              {reviewer.signatureImage ? (
                <img src={withBasePath(reviewer.signatureImage)} alt={`Signature of ${reviewer.name}`} className="h-10 w-auto max-w-[13rem] shrink-0 sm:h-12" loading="lazy" />
              ) : null}
              <p className="min-w-0 text-small text-muted">
                Medically reviewed by {reviewer.name}, {reviewer.credentials}. This column is general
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
                    className={isPortraitCover(o) ? 'aspect-[4/5] w-full object-cover' : 'aspect-[4/3] w-full object-cover'}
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
