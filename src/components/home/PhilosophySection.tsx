import { CLINIC_PROFILE } from '@/data/clinic';
import { withBasePath } from '@/lib/assetPath';
import MotionReveal from '../MotionReveal';
import LayerExplorer from './LayerExplorer';
import { buildLayerDeviceMap } from './layerDeviceMap';

export default function PhilosophySection() {
  const pillars = CLINIC_PROFILE.acronymPillars;
  return (
    <section id="philosophy" className="pb-section pt-[clamp(5rem,9vw,9rem)]" aria-labelledby="philosophy-title">
      <div className="page-grid gap-y-14">
        <MotionReveal className="col-span-4 md:col-span-6">
          <h2 id="philosophy-title" className="text-h2">
            Four words that decide every plan
          </h2>
          <p className="mt-7 max-w-[40ch] text-lead text-muted">{CLINIC_PROFILE.tagline}</p>
        </MotionReveal>

        <figure className="col-span-3 col-start-2 md:col-span-3 md:col-start-10 md:-mt-4">
          <img
            src={withBasePath('/images/clinic/wall-relief.png')}
            alt="The sculpted plaster wings that frame BOMÉ's emblem"
            loading="lazy"
            decoding="async"
            className="aspect-[3/4] w-full object-cover"
          />
          <figcaption className="mt-3 text-label text-muted">Plaster relief, reception wall</figcaption>
        </figure>

        <MotionReveal
          stagger
          as="dl"
          className="col-span-4 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:col-span-12 md:grid-cols-4"
        >
          {pillars.map((p, i) => (
            <div key={p.letter} className={i % 2 === 1 ? 'md:mt-20' : ''}>
              <dt className="flex items-baseline gap-4">
                <span aria-hidden className="font-serif text-[clamp(4rem,7vw,6.5rem)] leading-none text-bronze">
                  {p.letter}
                </span>
                <span className="font-serif text-h3">{p.word}</span>
              </dt>
              <dd className="mt-4 max-w-[32ch] text-body text-muted">{p.summary}</dd>
            </div>
          ))}
        </MotionReveal>
      </div>
    </section>
  );
}

/** Interactive depth explorer, rendered after the optics chapter on the home page. */
export function DepthExplorerSection() {
  return (
    <section className="bg-surface py-section" aria-labelledby="explorer-title">
      <div className="page-x mx-auto max-w-page">
        <MotionReveal className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12">
          <h2 id="explorer-title" className="text-h2 md:col-span-7">
            See which depth each device is calibrated for
          </h2>
          <p className="max-w-[40ch] self-end text-body text-muted md:col-span-4 md:col-start-9">
            Choose a layer of the face. The clinical reason and the BOMÉ devices tuned to that depth change with it.
          </p>
        </MotionReveal>
        <LayerExplorer deviceMap={buildLayerDeviceMap()} />
      </div>
    </section>
  );
}
