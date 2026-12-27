import type { MetadataRoute } from 'next'
import { locales } from '@/config/i18n-config'
import { languageAlternates, localeUrl } from '@/lib/seo'

/** Public, indexable pages. Checkout, orders and user areas are excluded (see robots). */
const PAGES = ['', 'contact', 'plants'] as const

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
