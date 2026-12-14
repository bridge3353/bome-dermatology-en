import Link from 'next/link';
import { getAllJournalArticles } from '@/lib/journal';
import { withBasePath } from '@/lib/assetPath';
import MotionReveal from '../MotionReveal';
import { formatDate } from './journalMeta';

/** Latest columns: one lead piece large, two smaller ones set lower and to the right. */
export default function JournalPreview() {
  const articles = [...getAllJournalArticles()]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);
  if (articles.length === 0) return null;
  const [lead, ...rest] = articles;

  return (
    <section className="bg-surface py-section" aria-labelledby="journal-title">
      <div className="page-grid gap-y-14">
        <MotionReveal className="col-span-4 md:col-span-6">
          <h2 id="journal-title" className="text-h2">
            From the Korean consulting room
          </h2>
          <p className="mt-6 max-w-[44ch] text-body text-muted">
            Dr. Kwon&apos;s columns, first written for patients in Korean, translated and reviewed by her before they
            appear here.
          </p>
        </MotionReveal>
        <div className="col-span-4 self-end md:col-span-3 md:col-start-10 md:text-right">
          <Link href="/journal/" className="link-quiet text-body font-medium">
            All journal entries
          </Link>
        </div>

        <MotionReveal as="article" className="col-span-4 md:col-span-7">
          <Link href={`/journal/${lead.slug}/`} className="group block">
            <img
              src={withBasePath(lead.heroImage)}
              alt=""
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover"
            />
            <p className="mt-6 text-label text-muted">
              {lead.categoryLabel} · {formatDate(lead.publishedAt)} · {lead.readTime}
            </p>
            <h3 className="mt-3 max-w-[24ch] text-h3 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
              {lead.title}
            </h3>
            <p lang="ko" className="mt-2 text-small text-muted">
              {lead.koreanTitle}
            </p>
            <p className="mt-4 max-w-prose text-body text-muted">{lead.excerpt}</p>
          </Link>
        </MotionReveal>

        <div className="col-span-4 flex flex-col gap-14 md:col-span-4 md:col-start-9 md:mt-28">
          {rest.map((a) => (
            <MotionReveal key={a.slug} as="article">
              <Link href={`/journal/${a.slug}/`} className="group block">
                <img
                  src={withBasePath(a.heroImage)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <p className="mt-5 text-label text-muted">
                  {a.categoryLabel} · {formatDate(a.publishedAt)}
                </p>
                <h3 className="mt-2 font-serif text-[1.6rem] leading-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                  {a.title}
                </h3>
                <p lang="ko" className="mt-1 text-label text-muted">
                  {a.koreanTitle}
                </p>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
