import type { LocaleCode } from '@/i18n/locales';
import { getClinicData, getUi } from '@/lib/i18nData';
import { withBasePath } from '@/lib/assetPath';
import MotionReveal from '../MotionReveal';
import LayerExplorer from './LayerExplorer';
import { buildLayerDeviceMap } from './layerDeviceMap';

export default function PhilosophySection({ locale = 'en' }: { locale?: LocaleCode }) {
  const { clinic } = getClinicData(locale);
  const ui = getUi(locale);
  const pillars = clinic.acronymPillars;

  return (
    <section id="philosophy" className="pb-section pt-[clamp(5rem,9vw,9rem)]" aria-labelledby="philosophy-title">
      <div className="page-grid gap-y-14">
        <MotionReveal className="col-span-4 md:col-span-6">
          <h2 id="philosophy-title" className="text-h2">
            {ui.home.philosophy.title}
          </h2>
          <p className="mt-7 max-w-[40ch] text-lead text-muted">{clinic.tagline}</p>
        </MotionReveal>

        <figure className="col-span-3 col-start-2 md:col-span-3 md:col-start-10 md:-mt-4">
          <img
            src={withBasePath('/images/clinic/wall-relief.png')}
            alt={ui.home.philosophy.reliefAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[3/4] w-full object-cover"
          />
          <figcaption className="mt-3 text-label text-muted">{ui.home.philosophy.reliefCaption}</figcaption>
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
export function DepthExplorerSection({ locale = 'en' }: { locale?: LocaleCode }) {
  const ui = getUi(locale);
  const { skinLayers } = getClinicData(locale);
  const plainLayers = skinLayers.map(({ id, label, depth, target, rationale, question }) => ({
    id,
    label,
    depth,
    target,
    rationale,
    question,
  }));

  return (
    <section className="bg-surface py-section" aria-labelledby="explorer-title">
      <div className="page-x mx-auto max-w-page">
        <MotionReveal className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12">
          <h2 id="explorer-title" className="text-h2 md:col-span-7">
            {ui.home.depthExplorer.title}
          </h2>
          <p className="max-w-[40ch] self-end text-body text-muted md:col-span-4 md:col-start-9">
            {ui.home.depthExplorer.intro}
          </p>
        </MotionReveal>
        <LayerExplorer deviceMap={buildLayerDeviceMap(locale)} layers={plainLayers} />
      </div>
    </section>
  );
}
