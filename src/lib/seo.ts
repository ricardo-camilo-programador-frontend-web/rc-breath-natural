import { locales, localeLanguageTags } from '@/config/i18n-config'

const trimTrailingSlashes = (value: string) => value.replace(/\/+$/, '')

/** Absolute URL of a page for one locale, e.g. localeUrl(base, 'br', 'plants') -> `${base}/br/plants`. */
export function localeUrl(baseUrl: string, locale: string, page = ''): string {
  const path = page ? `/${locale}/${page}` : `/${locale}`
  return `${trimTrailingSlashes(baseUrl)}${path}`
}

/** hreflang map for every locale of the same page, keyed by valid BCP 47 tags. */
export function languageAlternates(baseUrl: string, page = ''): Record<string, string> {
  return Object.fromEntries(
    locales.map((locale) => [localeLanguageTags[locale], localeUrl(baseUrl, locale, page)]),
  )
}
