import { describe, expect, it } from 'vitest'

import { TRANSLATIONS } from './catalog'

function leafPaths(value: unknown, prefix = ''): string[] {
  if (typeof value === 'string' || typeof value === 'function') {
    return [prefix]
  }

  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return []
  }

  return Object.entries(value).flatMap(([key, child]) => leafPaths(child, prefix ? `${prefix}.${key}` : key))
}

describe('desktop i18n catalog coverage', () => {
  it('keeps the resolved Spanish catalog structurally complete against English', () => {
    const englishPaths = leafPaths(TRANSLATIONS.en).sort()
    expect(leafPaths(TRANSLATIONS.es).sort()).toEqual(englishPaths)
  })

  it('ships Spanish as an independent catalog with translated core surfaces', () => {
    expect(TRANSLATIONS.es).not.toBe(TRANSLATIONS.en)
    expect(TRANSLATIONS.es.common.save).toBe('Guardar')
    expect(TRANSLATIONS.es.language.label).toBe('Idioma')
    expect(TRANSLATIONS.es.settings.appearance.title).toBe('Apariencia')
  })
})
