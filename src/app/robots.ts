import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { locales } from '@/config/i18n-config'

const PRIVATE_PAGES = ['user', 'checkout', 'orders', 'order', 'login'] as const

/** Private pages exist with and without the locale prefix (the middleware redirects the bare ones). */
const disallow = PRIVATE_PAGES.flatMap((page) => [`/${page}`, ...locales.map((locale) => `/${locale}/${page}`)])

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
