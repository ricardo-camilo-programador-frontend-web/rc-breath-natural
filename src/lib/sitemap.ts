import type { MetadataRoute } from 'next'
import { locales } from '@/config/i18n-config'
import { languageAlternates, localeUrl } from '@/lib/seo'
import { homePlants } from '@/data/homePlants'

/** Public, indexable pages. Checkout, orders and user areas are excluded (see robots). */
const STATIC_PAGES = ['', 'contact', 'plants'] as const
const PLANT_PAGES = homePlants.map((plant) => `plants/${plant.slug}`)
const PAGES: readonly string[] = [...STATIC_PAGES, ...PLANT_PAGES]

export function buildSitemap(baseUrl: string, lastModified = new Date().toISOString()): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) => {
    const languages = languageAlternates(baseUrl, page)
    return locales.map((locale) => ({
      url: localeUrl(baseUrl, locale, page),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: page === '' ? 1 : 0.8,
      alternates: { languages },
    }))
  })
}
