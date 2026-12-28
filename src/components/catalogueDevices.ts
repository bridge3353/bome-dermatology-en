import { TREATMENT_DEVICES } from '@/data/treatments';
import type { CatalogueDevice } from './DeviceCatalogue';

/** Trim full device records to what the client-side catalogue needs. */
export function toCatalogueDevices(): CatalogueDevice[] {
  return TREATMENT_DEVICES.map((d) => ({
    slug: d.slug,
    name: d.name,
    koreanName: d.koreanName,
    manufacturer: d.manufacturer,
    category: d.category,
    modality: d.modality,
    ...(d.isNew ? { isNew: true } : {}),
    shortTagline: d.shortTagline,
    image: d.image,
    sessionTime: d.sessionTime,
    downtime: d.downtime,
  }));
}
