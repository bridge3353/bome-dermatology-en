import type { LocaleCode } from '@/i18n/locales';
import { formatTemplate } from '@/i18n/types';
import { getUi } from '@/lib/i18nData';
import type { JournalDataBundle } from '@/types/clinic';
import { NAVER_BLOG_URL, NAVER_SYNC_CADENCE, formatDate } from './journalMeta';

/**
 * Plain account of where the journal comes from.
 */
export default function SyncPanel({
  manifest,
  locale = 'en',
}: {
  manifest: JournalDataBundle['manifest'];
  locale?: LocaleCode;
}) {
  const ui = getUi(locale);
  const s = ui.journalPage.syncPanel;

  return (
    <section className="bg-surface py-[clamp(4.5rem,8vw,7rem)]" aria-labelledby="sync-title">
      <div className="page-grid gap-y-10">
        <div className="col-span-4 md:col-span-4">
          <h2 id="sync-title" className="text-h3">
            {s.title}
          </h2>
          <p className="mt-4 max-w-[40ch] text-body text-muted">{s.intro}</p>
          <dl className="mt-8 flex flex-col gap-4 text-small">
            <div>
              <dt className="text-muted">{s.dailyLabel}</dt>
              <dd className="mt-1 text-ink">
                {s.dailyTextBefore}
                <a href={NAVER_BLOG_URL} target="_blank" rel="noopener noreferrer" className="link-quiet">
                  blog.naver.com/bomeskin
                </a>
                {formatTemplate(s.dailyTextAfter, { cadence: NAVER_SYNC_CADENCE })}
              </dd>
            </div>
          </dl>
        </div>

        <div className="col-span-4 md:col-span-7 md:col-start-6">
          <dl className="grid grid-cols-2 gap-6 text-small">
            <div>
              <dt className="text-muted">{s.lastSynced}</dt>
              <dd className="tabular mt-1 font-medium">{formatDate(manifest.lastSyncedAt, locale)}</dd>
            </div>
            <div>
              <dt className="text-muted">{s.pipeline}</dt>
              <dd className="tabular mt-1 font-medium">{manifest.pipelineVersion}</dd>
            </div>
          </dl>

          <table data-ui="spec-table" className="mt-8 w-full text-[15px]">
            <caption className="sr-only">{s.sourcesCaption}</caption>
            <thead>
              <tr className="text-label text-muted">
                <th scope="col" className="font-medium">{s.sourceCol}</th>
                <th scope="col" className="font-medium">{s.typeCol}</th>
                <th scope="col" className="font-medium">{s.statusCol}</th>
              </tr>
            </thead>
            <tbody>
              {manifest.sourcesConfigured.map((src) => (
                <tr key={src.id}>
                  <th scope="row" className="font-medium text-ink">
                    {src.name}
                    <span className="mt-1 block break-all text-label font-normal text-muted">{src.endpoint}</span>
                  </th>
                  <td>{src.type}</td>
                  <td>{src.status}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-8 text-small text-muted">
            {s.runLocally}{' '}
            <code className="rounded-[2px] bg-porcelain px-2 py-1 text-[14px] text-ink">{manifest.syncCommand}</code>
          </p>
        </div>
      </div>
    </section>
  );
}
