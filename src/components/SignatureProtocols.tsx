import Link from 'next/link';
import { SIGNATURE_PROTOCOLS } from '@/data/clinic';
import { TREATMENT_DEVICES } from '@/data/treatments';
import MotionReveal from './MotionReveal';

/**
 * The four signature protocols as an editorial list on the plaster field: name large,
 * the reasoning beside it, the devices it combines as plain links.
 */
export default function SignatureProtocols() {
  const nameOf = (slug: string) => TREATMENT_DEVICES.find((d) => d.slug === slug)?.name;

  return (
    <section className="bg-surface py-section" aria-labelledby="protocols-title">
      <div className="page-x mx-auto max-w-page">
        <MotionReveal className="grid gap-6 md:grid-cols-12">
          <h2 id="protocols-title" className="text-h2 md:col-span-7">
            Signature protocols, combined by depth
          </h2>
          <p className="max-w-[42ch] self-end text-body text-muted md:col-span-4 md:col-start-9">
            Devices are rarely enough alone. Each protocol pairs layers that work together, sequenced by a
            board-certified dermatologist in a single visit.
          </p>
        </MotionReveal>

        <div className="mt-16 flex flex-col gap-20 md:mt-24 md:gap-28">
          {SIGNATURE_PROTOCOLS.map((p, i) => (
            <MotionReveal
              key={p.slug}
              as="article"
              className={`grid gap-8 md:grid-cols-12 md:gap-6 ${i % 2 === 1 ? 'md:pl-[8.333%]' : ''}`}
            >
              <header className="md:col-span-5">
                <h3 className="text-[clamp(1.65rem,1.2rem+1.45vw,2.5rem)] leading-[1.06] tracking-[-0.02em]">{p.name}</h3>
                <p className="mt-3 text-body text-muted">{p.subtitle}</p>
                <dl className="mt-7 grid max-w-sm grid-cols-2 gap-4 text-small">
                  <div>
                    <dt className="text-muted">Focus</dt>
                    <dd className="mt-1 font-medium text-ink">{p.focusArea}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Visit</dt>
                    <dd className="tabular mt-1 font-medium text-ink">{p.duration}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-muted">Downtime</dt>
                    <dd className="mt-1 font-medium text-ink">{p.downtime}</dd>
                  </div>
                </dl>
              </header>

              <div className="md:col-span-6 md:col-start-7">
                <p className="text-lead text-ink">{p.summary}</p>
                <p className="mt-5 max-w-prose text-body text-muted">{p.clinicalRationale}</p>

                {p.idealFor.length > 0 ? (
                  <p className="mt-6 max-w-prose text-body text-ink">
                    <span className="text-muted">Considered for </span>
                    {p.idealFor.join(', ')}.
                  </p>
                ) : null}

                <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-body">
                  {p.includedDeviceSlugs.map((slug) => {
                    const name = nameOf(slug);
                    return name ? (
                      <Link key={slug} href={`/treatments/${slug}/`} className="link-quiet font-medium">
                        {name}
                      </Link>
                    ) : null;
                  })}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
