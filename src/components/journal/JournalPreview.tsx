import Link from 'next/link';
import { getAllJournalArticles } from '@/lib/journal';
import MotionReveal from '../MotionReveal';
import { NAVER_BLOG_URL, NAVER_SYNC_CADENCE, formatDate, isPortraitCover } from './journalMeta';
import JournalMedia from './JournalMedia';

/**
 * Latest columns: the newest Doctor's Column leads large, two recent journal pieces sit lower
 * and to the right. Falls back to the newest entry when no Doctor's Column exists yet.
 */
export default function JournalPreview() {
  const sorted = [...getAllJournalArticles()].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  if (sorted.length === 0) return null;
  const lead = sorted.find((a) => a.category === 'doctor-column') ?? sorted[0];
  const rest = sorted.filter((a) => a.slug !== lead.slug).slice(0, 2);
  const leadIsColumn = lead.category === 'doctor-column';

  return (
    <section className="bg-surface py-section" aria-labelledby="journal-title">
      <div className="page-grid gap-y-14">
        <MotionReveal className="col-span-4 md:col-span-6">
          <h2 id="journal-title" className="text-h2">
            From the Korean consulting room
          </h2>
          <p className="mt-6 max-w-[44ch] text-body text-muted">
            Columns by our dermatologists, first written for patients in Korean on the clinic&apos;s{' '}
            <a href={NAVER_BLOG_URL} target="_blank" rel="noopener noreferrer" className="link-quiet text-ink">
              Naver Blog
            </a>
            , then synced into English at <span className="tabular">{NAVER_SYNC_CADENCE}</span> and medically reviewed
            before they appear here.
          </p>
        </MotionReveal>
        <div className="col-span-4 self-end md:col-span-3 md:col-start-10 md:text-right">
          <Link href="/journal/" className="link-quiet text-body font-medium">
            All journal entries
          </Link>
        </div>

        <MotionReveal as="article" className="col-span-4 md:col-span-7">
          <Link href={`/journal/${lead.slug}/`} className="group block">
            <JournalMedia
              heroImage={lead.heroImage}
              heroVideo={lead.heroVideo}
              className={isPortraitCover(lead) ? 'aspect-[4/5] w-full max-w-[28rem] object-cover' : 'aspect-[16/10] w-full object-cover'}
            />
            <p className="mt-6 text-label text-muted">
              {leadIsColumn ? (
                <span className="font-serif italic text-bronze">Featured Doctor&apos;s Column · Naver Blog English Sync · </span>
              ) : (
                `${lead.categoryLabel} · `
              )}
              {formatDate(lead.publishedAt)} · {lead.readTime}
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
                <JournalMedia
                  heroImage={a.heroImage}
                  heroVideo={a.heroVideo}
                  className={isPortraitCover(a) ? 'aspect-[4/5] w-full object-cover' : 'aspect-[4/3] w-full object-cover'}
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
