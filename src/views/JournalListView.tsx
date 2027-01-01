import type { LocaleCode } from '@/i18n/locales';
import { getJournalData, getUi } from '@/lib/i18nData';
import PageIntro from '@/components/PageIntro';
import JournalIndex, { type JournalCard } from '@/components/journal/JournalIndex';
import SyncPanel from '@/components/journal/SyncPanel';
import ConciergeRow from '@/components/ConciergeRow';

export default function JournalListView({ locale }: { locale: LocaleCode }) {
  const ui = getUi(locale);
  const jUi = ui.journalPage;
  const bundle = getJournalData(locale);
  const cards: JournalCard[] = [...bundle.articles]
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
      <PageIntro title={jUi.introTitle} lead={jUi.introLead} />
      <section className="pb-section pt-16 md:pt-24" aria-label={jUi.entriesAria}>
        <div className="page-x mx-auto max-w-page">
          <JournalIndex articles={cards} />
        </div>
      </section>
      <SyncPanel manifest={bundle.manifest} locale={locale} />
      <ConciergeRow locale={locale} />
    </>
  );
}
