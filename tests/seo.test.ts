import { describe, expect, it } from 'vitest'
import { locales, localeLanguageTags } from '../src/config/i18n-config'
import { buildSitemap } from '../src/lib/sitemap'
import { languageAlternates, localeUrl } from '../src/lib/seo'
import robots from '../src/app/robots'

describe('localeLanguageTags', () => {
  it('usa tags BCP 47 válidas para todos os locales', () => {
    expect(localeLanguageTags.br).toBe('pt-BR')
    expect(localeLanguageTags.jp).toBe('ja')
    for (const locale of locales) {
      expect(localeLanguageTags[locale]).toMatch(/^[a-z]{2}(-[A-Z]{2})?$/)
    }
  })
})

describe('languageAlternates', () => {
  it('mapeia cada locale para sua tag válida e URL da página', () => {
    const alternates = languageAlternates('https://example.com/', 'plants')
    expect(alternates['pt-BR']).toBe('https://example.com/br/plants')
    expect(alternates.ja).toBe('https://example.com/jp/plants')
    expect(localeUrl('https://example.com', 'en')).toBe('https://example.com/en')
  })
})

describe('sitemap', () => {
  const urls = buildSitemap('https://example.com', '2026-01-01').map((e) => e.url)
  it('contém apenas páginas públicas e nenhuma raiz sem locale', () => {
    expect(urls).not.toContain('https://example.com')
    expect(urls.some((u) => u.includes('/checkout') || u.includes('/orders'))).toBe(false)
    expect(urls).toContain('https://example.com/en/plants')
  })
})

describe('robots', () => {
  const disallow = robots().rules
  const rules = Array.isArray(disallow) ? disallow : [disallow]
  const blocked = rules.flatMap((rule) => (Array.isArray(rule.disallow) ? rule.disallow : [rule.disallow]))
  it('bloqueia áreas privadas com e sem prefixo de locale', () => {
    expect(blocked).toContain('/en/checkout')
    expect(blocked).toContain('/en/user')
    expect(blocked).toContain('/checkout')
  })
})
