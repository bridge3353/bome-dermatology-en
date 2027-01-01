import type { LocaleCode } from '@/i18n/locales';
import { getClinicData, getTreatmentDevices } from '@/lib/i18nData';
import type { TreatmentDevice } from '@/types/clinic';
import type { LayerDevice } from './LayerExplorer';
import { devicesForLayer, type SkinLayerId } from './layers';

/** Clinical intent: the anatomical layer each treatment is planned around. */
export const LAYER_SLUGS: Record<SkinLayerId, string[]> = {
  mapping: ['vectra-h2'],
  epidermis: ['bbl-hero', 'tiffany', 'hydrafacial', 'hilowave-id'],
  dermis: [
    'thermage-flx',
    'alltite',
    'dermashine-pro',
    'ole-wave',
    'exion',
    're2o',
    're2o-fine',
    'laetigen-eye',
    'emboless-rejuran',
    'juvelook',
  ],
  smas: ['ultherapy-prime', 'coolsoniq', 'hilowave'],
  muscle: ['emface', 'zimmer-gps3', 'ldm-med', 'astrodom-oxygen'],
};

function toLayerDevice({ slug, name, image, shortTagline, modality, isNew }: TreatmentDevice): LayerDevice {
  return {
    slug,
    name,
    image,
    shortTagline,
    ...(modality && modality !== 'Medical Device' ? { modality } : {}),
    ...(isNew ? { isNew: true } : {}),
  };
}

/** Server-side: resolve each skin layer to the clinic's real treatments, trimmed for the client explorer. */
export function buildLayerDeviceMap(locale: LocaleCode = 'en'): Record<SkinLayerId, LayerDevice[]> {
  const devices = getTreatmentDevices(locale);
  const { skinLayers } = getClinicData(locale);
  const bySlug = new Map(devices.map((d) => [d.slug, d]));
  const map = {} as Record<SkinLayerId, LayerDevice[]>;
  for (const layer of skinLayers) {
    const mapped = (LAYER_SLUGS[layer.id] ?? [])
      .map((s) => bySlug.get(s))
      .filter((d): d is TreatmentDevice => Boolean(d));
    map[layer.id] = (mapped.length > 0 ? mapped : devicesForLayer(layer, devices)).map(toLayerDevice);
  }
  return map;
}
