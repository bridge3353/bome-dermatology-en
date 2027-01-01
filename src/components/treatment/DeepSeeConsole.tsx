'use client';

import { useI18n } from '@/i18n/I18nProvider';
import type { TreatmentDevice } from '@/types/clinic';
import DeepSeeViewport from './DeepSeeViewport';
import { SCAN_DEPTH_MM } from './echogram';

type Layer = NonNullable<TreatmentDevice['interactiveLayers']>[number];

const SCALE_TICKS = [0, 1.5, 3, 4.5, SCAN_DEPTH_MM];

type Props = {
  layers: Layer[];
  active: number;
  color: string;
  running: boolean;
  status: string;
};

/** Console readout under the cross-section: the same depth, seen the way DeepSEE shows it. */
export default function DeepSeeConsole({ layers, active, color, running, status }: Props) {
  const { ui } = useI18n();
  const cUi = ui.treatmentDetail.anatomy.console;
  const layer = layers[active];
  const depthMm = layer.depthMm ?? 0;
  const scan = !layer.transducer.startsWith('DS ');
  const readouts = [
    { label: scan ? cUi.imagingRange : cUi.frequency, value: layer.frequencyLabel ?? layer.depthLabel },
    {
      label: scan ? cUi.energy : cUi.sampleEnergy,
      value: scan
        ? cUi.imagingOnly
        : [layer.sampleEnergy, layer.lineLengthMm && `${layer.lineLengthMm} mm`].filter(Boolean).join(' · '),
    },
  ];

  return (
    <div data-ui="deepsee-console" className="bg-ink p-4 text-label text-field-ink sm:p-5">
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-[2px] bg-[#C99A3B] px-2.5 py-1 font-semibold text-[#14110F]">{cUi.badge}</span>
        <span className="tabular text-field-muted">{status}</span>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-3">
        <div className="col-span-2 sm:col-span-1">
          <dt className="text-field-muted">{cUi.transducer}</dt>
          <dd className="mt-0.5 flex items-center gap-2 font-medium">
            <span aria-hidden className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <span key={i} className="block h-2 w-2 rounded-full transition-colors duration-500" style={{ backgroundColor: color }} />
              ))}
            </span>
            {scan ? cUi.diagnosticScan : layer.transducer}
          </dd>
        </div>
        {readouts.map((r) => (
          <div key={r.label}>
            <dt className="text-field-muted">{r.label}</dt>
            <dd className="tabular mt-0.5 font-medium">{r.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 flex gap-3" dir="ltr">
        <div aria-hidden className="tabular relative w-7 shrink-0 text-right text-field-muted">
          {SCALE_TICKS.map((mm) => (
            <span
              key={mm}
              className={`absolute right-0 leading-none transition-colors duration-500 ${mm === 0 ? '' : mm === SCAN_DEPTH_MM ? '-translate-y-full' : '-translate-y-1/2'} ${
                mm === depthMm ? 'font-semibold text-field-ink' : ''
              }`}
              style={{ top: `${(mm / SCAN_DEPTH_MM) * 100}%` }}
            >
              {mm === 0 || mm === SCAN_DEPTH_MM ? mm : mm.toFixed(1)}
            </span>
          ))}
        </div>
        <div className="relative h-44 flex-1">
          <DeepSeeViewport depthMm={depthMm} color={color} scan={scan} running={running} resolution={[720, 176]} />
        </div>
      </div>

      <div className="mt-4 grid">
        {layers.map((l, i) => (
          <p key={l.id} className={`max-w-prose text-field-muted [grid-area:1/1] ${i === active ? '' : 'invisible'}`}>
            {l.deepSeeNote}
          </p>
        ))}
      </div>
    </div>
  );
}
