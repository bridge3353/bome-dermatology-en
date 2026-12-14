import type { JournalDataBundle } from '@/types/clinic';
import { formatDate } from './journalMeta';

/**
 * Plain account of where the journal comes from: the Korean sources the sync pipeline reads,
 * when it last ran, and the command that runs it.
 */
export default function SyncPanel({ manifest }: { manifest: JournalDataBundle['manifest'] }) {
  return (
    <section className="bg-surface py-[clamp(4.5rem,8vw,7rem)]" aria-labelledby="sync-title">
      <div className="page-grid gap-y-10">
        <div className="col-span-4 md:col-span-4">
          <h2 id="sync-title" className="text-h3">
            How Korean columns reach this page
          </h2>
          <p className="mt-4 max-w-[40ch] text-body text-muted">
            Dr. Kwon writes for patients in Korean first. A sync pipeline collects new columns, an English edition is
            prepared, and each one is published only after her medical review.
          </p>
        </div>

        <div className="col-span-4 md:col-span-7 md:col-start-6">
          <dl className="grid grid-cols-2 gap-6 text-small">
            <div>
              <dt className="text-muted">Last synced</dt>
              <dd className="tabular mt-1 font-medium">{formatDate(manifest.lastSyncedAt)}</dd>
            </div>
            <div>
              <dt className="text-muted">Pipeline</dt>
              <dd className="tabular mt-1 font-medium">{manifest.pipelineVersion}</dd>
            </div>
          </dl>

          <table data-ui="spec-table" className="mt-8 w-full text-[15px]">
            <caption className="sr-only">Configured journal sources</caption>
            <thead>
              <tr className="text-label text-muted">
                <th scope="col" className="font-medium">Source</th>
                <th scope="col" className="font-medium">Type</th>
                <th scope="col" className="font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {manifest.sourcesConfigured.map((s) => (
                <tr key={s.id}>
                  <th scope="row" className="font-medium text-ink">
                    {s.name}
                    <span className="mt-1 block break-all text-label font-normal text-muted">{s.endpoint}</span>
                  </th>
                  <td>{s.type}</td>
                  <td>{s.status}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-8 text-small text-muted">
            Run locally with <code className="rounded-[2px] bg-porcelain px-2 py-1 text-[14px] text-ink">{manifest.syncCommand}</code>
          </p>
        </div>
      </div>
    </section>
  );
}
