export const locales = ['en', 'br', 'hi', 'jp', 'de', 'ar', 'pl'] as const;
export const defaultLocale = 'en' as const;

export type Locale = (typeof locales)[number];

/** BCP 47 tags for `lang` and hreflang. Route segments stay short (e.g. `br`), tags must be valid. */
export const localeLanguageTags: Record<Locale, string> = {
  en: 'en',
  br: 'pt-BR',
  hi: 'hi',
  jp: 'ja',
  de: 'de',
  ar: 'ar',
  pl: 'pl',
};

export const rtlLocales = ['ar'] as const;

export const isRTL = (locale: Locale): boolean => {
  return (rtlLocales as readonly string[]).includes(locale);
};

export const getDirection = (locale: Locale): boolean => {
  return isRTL(locale);
};

export type LocaleType =
| 'pt-BR'
| 'en-US'
| 'hi-IN'
| 'ja-JP'
| 'de-DE'
| 'ar-SA'
| 'pl-PL'
| undefined


export type CurrencyType =
| 'BRL'
| 'USD'
| 'INR'
| 'JPY'
| 'EUR'
| 'PLN'
| undefined

