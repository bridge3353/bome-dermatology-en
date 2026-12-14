import { TREATMENT_DEVICES } from '@/data/treatments';
import type { LayerDevice } from './LayerExplorer';
import { SKIN_LAYERS, devicesForLayer, type SkinLayerId } from './layers';

/** Server-side: resolve each skin layer to the clinic's real devices, trimmed for the client explorer. */
export function buildLayerDeviceMap(): Record<SkinLayerId, LayerDevice[]> {
  const map = {} as Record<SkinLayerId, LayerDevice[]>;
  for (const layer of SKIN_LAYERS) {
    map[layer.id] = devicesForLayer(layer, TREATMENT_DEVICES).map(({ slug, name, image, shortTagline }) => ({
      slug,
      name,
      image,
      shortTagline,
    }));
  }
  return map;
}
