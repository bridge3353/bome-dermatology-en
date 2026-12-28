import type { Metadata } from 'next';
import { getAllJournalArticles, getJournalBundle } from '@/lib/journal';
import PageIntro from '@/components/PageIntro';
import JournalIndex, { type JournalCard } from '@/components/journal/JournalIndex';
import SyncPanel from '@/components/journal/SyncPanel';
import ConciergeRow from '@/components/ConciergeRow';

export const metadata: Metadata = {
  title: 'Journal: dermatology columns from Seoul',
  description:
    'Medical columns, device science, skin barrier care and clinic updates from BOMÉ Dermatologic Clinic, translated from Korean and reviewed by our board-certified dermatologists.',
};

export default function JournalPage() {
  const bundle = getJournalBundle();
  const cards: JournalCard[] = [...getAllJournalArticles()]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map((a) => ({
      slug: a.slug,
      title: a.title,
      koreanTitle: a.koreanTitle,
      category: a.category,
      categoryLabel: a.categoryLabel,
      publishedAt: a.publishedAt,
      readTime: a.readTime,
      excerpt: a.excerpt,
      heroImage: a.heroImage,
      heroVideo: a.heroVideo,
      reviewedBy: a.reviewedBy,
    }));

  return (
    <>
      <PageIntro
        title="Journal from the consulting room"
        lead="Columns written by BOMÉ's board-certified dermatologists for Korean patients, brought into English with the original title kept beside each one."
      />
      <section className="pb-section pt-16 md:pt-24" aria-label="Journal entries">
        <div className="page-x mx-auto max-w-page">
          <JournalIndex articles={cards} />
        </div>
      </section>
      <SyncPanel manifest={bundle.manifest} />
      <ConciergeRow />
    </>
  );
}
