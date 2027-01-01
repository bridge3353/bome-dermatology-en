import type { LocaleCode } from '@/i18n/locales';
import { getTreatmentDevices } from '@/lib/i18nData';
import type { CatalogueDevice } from './DeviceCatalogue';

/** Trim full device records to what the client-side catalogue needs. */
export function toCatalogueDevices(locale: LocaleCode = 'en'): CatalogueDevice[] {
  return getTreatmentDevices(locale).map((d) => ({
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
