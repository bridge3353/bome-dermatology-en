import { TREATMENT_DEVICES } from '@/data/treatments';
import type { TreatmentDevice } from '@/types/clinic';
import type { LayerDevice } from './LayerExplorer';
import { SKIN_LAYERS, devicesForLayer, type SkinLayerId } from './layers';

/** Clinical intent: the anatomical layer each treatment is planned around. */
export const LAYER_SLUGS: Record<SkinLayerId, string[]> = {
  mapping: ['vectra-h2'],
  epidermis: ['bbl-hero', 'tiffany', 'hydrafacial', 'hilowave-id'],
  dermis: ['thermage-flx', 'alltite', 'dermashine-pro', 'ole-wave', 'exion', 're2o', 're2o-fine', 'laetigen-eye', 'emboless-rejuran', 'juvelook'],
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
export function buildLayerDeviceMap(): Record<SkinLayerId, LayerDevice[]> {
  const bySlug = new Map(TREATMENT_DEVICES.map((d) => [d.slug, d]));
  const map = {} as Record<SkinLayerId, LayerDevice[]>;
  for (const layer of SKIN_LAYERS) {
    const mapped = (LAYER_SLUGS[layer.id] ?? []).map((s) => bySlug.get(s)).filter((d): d is TreatmentDevice => Boolean(d));
    // Text matching only fills a layer if its explicit slugs are missing from the data.
    map[layer.id] = (mapped.length > 0 ? mapped : devicesForLayer(layer, TREATMENT_DEVICES)).map(toLayerDevice);
  }
  return map;
}
