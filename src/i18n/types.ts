import enUi from '@/data/locales/en/ui.json';

export type UiDictionary = typeof enUi;

export interface LocalizedSkinLayerText {
  id: 'mapping' | 'epidermis' | 'dermis' | 'smas' | 'muscle';
  label: string;
  depth: string;
  target: string;
  rationale: string;
  question: string;
}

export function formatTemplate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in vars ? String(vars[key]) : `{${key}}`,
  );
}
