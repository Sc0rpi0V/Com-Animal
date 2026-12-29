import { describe, expect, it } from 'vitest';
import i18next from '../i18n';

const flatten = (obj, prefix = '') =>
  Object.entries(obj).flatMap(([key, value]) =>
    value && typeof value === 'object' ? flatten(value, `${prefix}${key}.`) : [`${prefix}${key}`]
  );

describe('traductions', () => {
  const fr = flatten(i18next.getResourceBundle('fr', 'translation'));
  const en = flatten(i18next.getResourceBundle('en', 'translation'));

  it('chaque clé française existe en anglais', () => {
    expect(fr.filter((key) => !en.includes(key))).toEqual([]);
  });

  it('chaque clé anglaise existe en français', () => {
    expect(en.filter((key) => !fr.includes(key))).toEqual([]);
  });

  it('le français est la langue par défaut', () => {
    expect(i18next.language).toBe('fr');
    expect(i18next.t('basketSummary')).toBe('Récapitulatif de mon panier');
  });
});

describe('clés utilisées dans le code', () => {
  const sources = import.meta.glob(['../**/*.jsx', '!../i18n.jsx', '!../__tests__/**'], { query: '?raw', import: 'default', eager: true });
  const used = new Set(
    Object.values(sources).flatMap((code) => [...code.matchAll(/\bt\(\s*['"]([A-Za-z0-9_]+)['"]/g)].map((m) => m[1]))
  );

  it.each(['fr', 'en'])('toutes existent en %s', (lng) => {
    const missing = [...used].filter((key) => !i18next.exists(key, { lng }));
    expect(missing).toEqual([]);
  });
});
