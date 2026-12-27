import { SITE_URL } from '@/lib/site'
import { localeUrl } from '@/lib/seo'
import { defaultLocale } from '@/config/i18n-config'

export const dynamic = 'force-static'

export function GET() {
  const body = [
    '# Breath Natural',
    '',
    '> Loja de plantas de interior, suculentas e decoração verde, com guias de cuidado e envio.',
    '',
    '## Páginas principais',
    `- [Início](${localeUrl(SITE_URL, defaultLocale)}): plantas de interior e decoração verde em destaque`,
    `- [Catálogo de plantas](${localeUrl(SITE_URL, defaultLocale, 'plants')}): plantas com nome científico, família e gênero`,
    `- [Contato](${localeUrl(SITE_URL, defaultLocale, 'contact')}): dúvidas e informações`,
    '',
    '## Mapa do site',
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    '',
  ].join('\n')

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
