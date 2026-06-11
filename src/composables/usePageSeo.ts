import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { useI18n } from 'vue-i18n'

interface UsePageSeoOptions {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  keywords?: MaybeRefOrGetter<string>
  ogImage?: MaybeRefOrGetter<string>
  robots?: MaybeRefOrGetter<string>
  noindex?: MaybeRefOrGetter<boolean>
}

export const usePageSeo = (options: UsePageSeoOptions) => {
  const { locale, t } = useI18n()
  const route = useRoute()

  const siteUrl = computed(() => t('seo.siteUrl'))
  const siteName = computed(() => t('seo.siteName'))
  const title = computed(() => toValue(options.title) || '')
  const description = computed(() => toValue(options.description) || '')
  const keywords = computed(() => toValue(options.keywords) || '')
  const ogImagePath = computed(() => toValue(options.ogImage) || t('seo.defaultOgImage'))
  const canonicalUrl = computed(() => `${siteUrl.value}${route.path}`)
  const ogImageUrl = computed(() =>
    ogImagePath.value.startsWith('http') ? ogImagePath.value : `${siteUrl.value}${ogImagePath.value}`
  )
  const pageLanguage = computed(() => (locale.value === 'en' ? 'en-US' : 'es-CO'))
  const ogLocale = computed(() => (locale.value === 'en' ? 'en_US' : 'es_CO'))
  const ogLocaleAlternate = computed(() => (locale.value === 'en' ? 'es_CO' : 'en_US'))
  const robotsContent = computed(() => {
    if (toValue(options.noindex)) return 'noindex, follow'
    return toValue(options.robots) || t('seo.robots')
  })

  useSeoMeta({
    title: () => title.value,
    description: () => description.value,
    ogTitle: () => title.value,
    ogDescription: () => description.value,
    ogType: () => t('seo.ogType'),
    ogUrl: () => canonicalUrl.value,
    ogImage: () => ogImageUrl.value,
    ogSiteName: () => siteName.value,
    twitterCard: () => t('seo.twitterCard'),
    twitterTitle: () => title.value,
    twitterDescription: () => description.value,
    twitterImage: () => ogImageUrl.value
  })

  useHead({
    htmlAttrs: {
      lang: () => pageLanguage.value
    },
    link: [
      {
        rel: 'canonical',
        href: () => canonicalUrl.value
      }
    ],
    meta: () => {
      const meta = [
        { name: 'robots', content: robotsContent.value },
        { property: 'og:locale', content: ogLocale.value },
        { property: 'og:locale:alternate', content: ogLocaleAlternate.value }
      ]
      if (keywords.value) {
        meta.push({ name: 'keywords', content: keywords.value })
      }
      return meta
    }
  })

  return {
    canonicalUrl,
    siteName,
    siteUrl,
    ogImageUrl,
    pageLanguage,
    robotsContent
  }
}
